import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function decide(issue, events, comment, now = Date.now()) {
  const labels = issue.labels.map((l) => l.name);
  if (
    issue.state !== "open" ||
    issue.pull_request ||
    labels.includes("blocked")
  )
    return;
  const user = comment?.user.login;
  const command = comment?.body.trim();
  if (
    comment &&
    (comment.user.type !== "User" || !["/claim", "/release"].includes(command))
  )
    return;
  if (
    !issue.assignees.length &&
    labels.includes("ready") &&
    !labels.includes("in progress")
  ) {
    if (command === "/claim") return { owner: user, claim: true };
    return;
  }
  if (!labels.includes("in progress") || issue.assignees.length !== 1) return;
  const owner = issue.assignees[0].login;
  if (command === "/release")
    return owner === user ? { owner, claim: false } : undefined;
  const assigned = events
    .filter((e) => e.event === "assigned" && e.assignee?.login === owner)
    .at(-1);
  if (!assigned) return;
  let since = Date.parse(assigned.created_at);
  for (const e of events) {
    if (
      e.event === "commented" &&
      e.user?.login === owner &&
      /^\/renew\s+\S/.test(e.body?.trim())
    )
      since = Math.max(since, Date.parse(e.created_at));
    const pr = e.source?.issue;
    if (
      e.event === "cross-referenced" &&
      pr?.pull_request &&
      pr.state === "open" &&
      pr.user?.login === owner &&
      pr.repository_url === issue.repository_url
    )
      return;
  }
  if (now - since >= 48 * 3600000)
    return command === "/claim"
      ? { owner: user, claim: true }
      : { owner, claim: false };
}

function run() {
  const n = Number(process.env.ISSUE_NUMBER);
  if (!Number.isSafeInteger(n) || n < 1) throw Error("Invalid issue number");
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  const path = "repos/" + process.env.GITHUB_REPOSITORY + "/issues/" + n;
  function api(suffix = "", body) {
    const args = body ? ["--method", "PATCH", "--input", "-"] : [];
    return JSON.parse(
      execFileSync("gh", ["api", path + suffix, ...args], {
        input: JSON.stringify(body),
        encoding: "utf8",
        maxBuffer: 16 * 1024 * 1024,
      }),
    );
  }
  const issue = api();
  const events = [];
  if (issue.assignees.length) {
    for (let page = 1; ; page++) {
      const batch = api("/timeline?per_page=100&page=" + page);
      events.push(...batch);
      if (batch.length < 100) break;
    }
  }
  const action = decide(issue, events, event.comment);
  if (!action) return;
  const labels = issue.labels
    .map((l) => l.name)
    .filter((l) => !["ready", "in progress"].includes(l));
  const changed = api("", {
    assignees: action.claim ? [action.owner] : [],
    labels: [...labels, action.claim ? "in progress" : "ready"],
  });
  if (
    action.claim &&
    !changed.assignees.some((a) => a.login === action.owner)
  ) {
    if (!changed.assignees.length) api("", { labels: [...labels, "ready"] });
    throw Error("GitHub could not assign this contributor");
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  run();
