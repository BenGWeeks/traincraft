import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { validate } from "./pr-lint.mjs";

const template = readFileSync(
  new URL("../PULL_REQUEST_TEMPLATE.md", import.meta.url),
  "utf8",
);
const image =
  "https://github.com/user-attachments/assets/76543210-1234-4321-abcd-1234567890ab";
const summary = "Show the station code next to each matching station name.";
const local = "On a phone, I typed Cambridge and saw CBG in the results.";
const checks = "Passed `bun run check`.";
const screenshot = `![Phone search](${image})`;
const reason = "N/A — only the station lookup changed.";
const body = template
  .replace("## Summary", "## Summary\n" + summary)
  .replace("Fixes #", "Fixes #1")
  .replace("- [ ]", "- [x]")
  .replace(
    "## Local validation by the contributor",
    "## Local validation by the contributor\n" + local,
  )
  .replace("## Automated checks", "## Automated checks\n" + checks)
  .replace("## Screenshots", "## Screenshots\n" + screenshot);
const pr = {
  title: "feat(app): show station codes",
  user: { type: "User", login: "passenger" },
  body,
};
const files = [{ filename: "app/App.tsx" }];
const isIssue = (number) => number === 1;
const errors = (text, changes = files) =>
  validate({ ...pr, body: text }, changes, isIssue);

test("completed GitHub template accepts pasted Markdown and HTML images", () => {
  assert.deepEqual(errors(body.replaceAll("\n", "\r\n")), []);
  assert.deepEqual(
    errors(
      body.replace(
        screenshot,
        `<img width="800" alt="Results" src="${image}" />`,
      ),
    ),
    [],
  );
  assert.deepEqual(
    errors(
      body.replace(
        image,
        "https://raw.githubusercontent.com/owner/repo/sha/demo.png",
      ),
    ),
    [],
  );
});

test("template hints and a checkbox alone never count as answers", () => {
  assert.equal(errors(template).length, 6);
  assert.equal(errors(null).length, 6);
  for (const part of [summary, local, checks, "[x]", "Fixes #1", screenshot]) {
    assert.equal(errors(body.replace(part, "")).length, 1, part);
  }
  assert.match(
    validate({ ...pr, title: "a change" }, files, isIssue)[0],
    /title/,
  );
});

test("verify local issue numbers, including partial contributions", () => {
  for (const verb of ["Refs", "Resolves", "Closes"])
    assert.deepEqual(errors(body.replace("Fixes", verb)), []);
  for (const ref of [
    "Fixes #23",
    "Refs #0",
    "Fixes other/repo#1",
    "Fixes #1abc",
    "<!-- Fixes #1 -->",
    "> Fixes #1",
    "```\nFixes #1\n```",
  ]) {
    assert.match(errors(body.replace("Fixes #1", ref))[0], /issue/i, ref);
  }
});

test("a title change, a renamed file or a non-visual excuse cannot skip UI evidence", () => {
  const noImage = {
    ...pr,
    title: "docs: explain the change",
    body: body.replace(screenshot, reason),
  };
  for (const filename of [
    "web/app/page.tsx",
    "web/components/a.tsx",
    "web/app/style.css",
    "web/public/mark.svg",
    "app/App.tsx",
    "app/assets/icon.png",
  ]) {
    for (const file of [
      { filename },
      { filename: "docs/file", previous_filename: filename },
    ])
      assert.match(
        validate(noImage, [file], isIssue)[0],
        /screenshot/i,
        filename,
      );
  }
});

test("reject placeholders, code and plain links in place of a screenshot", () => {
  for (const fake of [
    "![demo](url)",
    "![x](http://example.org/x.png)",
    "<img>",
    image,
    `<!-- ${screenshot} -->`,
    `\`${screenshot}\``,
    `~~~\n${screenshot}\n~~~`,
    `> ${screenshot}`,
  ])
    assert.match(
      errors(body.replace(screenshot, fake))[0],
      /screenshot/i,
      fake,
    );
});

test("a non-visual change needs a reason if it has no screenshot", () => {
  const shared = [{ filename: "shared/stations.ts" }];
  assert.deepEqual(errors(body.replace(screenshot, reason), shared), []);
  assert.match(errors(body.replace(screenshot, "N/A"), shared)[0], /reason/);
});

test("only the real Dependabot author gets the automation exception", () => {
  const dep = {
    title: "deps: update packages",
    body: "",
    user: { type: "Bot", login: "dependabot[bot]" },
  };
  assert.deepEqual(validate(dep, [], isIssue), []);
  for (const user of [
    { type: "User", login: "dependabot[bot]" },
    { type: "Bot", login: "other[bot]" },
  ])
    assert.ok(validate({ ...dep, user }, [], isIssue).length);
});
