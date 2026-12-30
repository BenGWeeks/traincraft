import test from "node:test";
import assert from "node:assert/strict";
import { decide } from "./claim.mjs";
const hr = 3600000;
const ready = { state: "open", assignees: [], labels: [{ name: "ready" }] };
const user = { login: "alice", type: "User" };
const active = {
  ...ready,
  labels: [{ name: "in progress" }],
  assignees: [user],
  repository_url: "repo",
};
const events = [
  { event: "assigned", assignee: user, created_at: new Date(0).toISOString() },
];
const cmd = (body, login = "alice") => ({ body, user: { ...user, login } });
test("claim only ready work, refuse unrelated comments and PRs", () => {
  assert.deepEqual(decide(ready, [], cmd("/claim")), {
    owner: "alice",
    claim: true,
  });
  for (const issue of [
    { ...ready, state: "closed" },
    { ...ready, pull_request: {} },
    { ...ready, labels: [{ name: "blocked" }] },
  ])
    assert.equal(decide(issue, [], cmd("/claim")), undefined);
  assert.equal(decide(ready, [], cmd("/claim @bob")), undefined);
});
test("only the owner can release, and 48 hours permits takeover", () => {
  assert.equal(decide(active, events, cmd("/release", "bob"), 0), undefined);
  assert.equal(decide(active, events, cmd("/release"), 0).claim, false);
  assert.equal(
    decide(active, events, cmd("/claim", "bob"), 48 * hr - 1),
    undefined,
  );
  assert.equal(
    decide(active, events, cmd("/claim", "bob"), 48 * hr).owner,
    "bob",
  );
  assert.equal(decide(active, events, undefined, 48 * hr).claim, false);
});
test("progress and an open PR protect work", () => {
  const update = {
    event: "commented",
    user,
    body: "/renew tests added",
    created_at: new Date(40 * hr).toISOString(),
  };
  assert.equal(
    decide(active, [...events, update], undefined, 50 * hr),
    undefined,
  );
  assert.equal(
    decide(
      active,
      [...events, { ...update, body: "/renew" }],
      undefined,
      50 * hr,
    ).claim,
    false,
  );
  const pr = {
    event: "cross-referenced",
    source: {
      issue: { user, pull_request: {}, state: "open", repository_url: "repo" },
    },
  };
  assert.equal(decide(active, [...events, pr], undefined, 90 * hr), undefined);
  pr.source.issue.state = "closed";
  assert.equal(
    decide(active, [...events, pr], undefined, 90 * hr).claim,
    false,
  );
});
