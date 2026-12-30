import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const titlePattern =
  /^(feat|fix|docs|chore|ci|test|build|perf|style|refactor|deps)(\([\w./-]+\))?!?: \S/;
const signOff =
  /^- \[[xX]\] I personally tried this change locally and confirmed it works as intended\.$/m;

// Only check the contributor's answers. Ignore instructions and quoted examples.
function sections(body) {
  const result = new Map();
  let heading, fence;
  for (const line of body
    .replace(/<!--[\s\S]*?(?:-->|$)/g, "")
    .split(/\r?\n/)) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/)?.[1];
    if (fence) {
      if (marker?.startsWith(fence)) fence = undefined;
    } else if (marker) {
      fence = marker;
    } else if (/^#{1,2}\s/.test(line)) {
      heading = line
        .replace(/^#+\s+/, "")
        .trim()
        .toLowerCase();
      result.set(heading, []);
    } else if (heading && !/^\s*>/.test(line)) {
      result.get(heading).push(line);
    }
  }
  return (name) => (result.get(name) ?? []).join("\n").trim();
}

function isUI(path) {
  return (
    /^(web|app)\/.*\.(tsx|jsx|css|scss|html|png|jpe?g|webp|gif|svg|ico|avif)$/i.test(
      path,
    ) ||
    /^(web\/(app|components)|app\/(screens|components))\/.*\.js$/i.test(path)
  );
}

function hasImage(text) {
  // Check syntax locally. Never request a URL supplied in a PR.
  const images =
    /(?<!\\)!\[[^\]\n]*\]\((https:\/\/[^\s)]+)\)|<img\b[^<>]*?\ssrc\s*=\s*["'](https:\/\/[^"'\s]+)["'][^<>]*>/gi;
  for (const [, markdown, html] of text
    .replace(/`[^`\n]*`/g, "")
    .matchAll(images)) {
    const url = URL.parse(markdown || html);
    if (!url || url.username || url.password) continue;
    if (/\.(png|jpe?g|gif|webp|avif)$/i.test(url.pathname)) return true;
    if (
      url.hostname === "github.com" &&
      /^\/user-attachments\/assets\/[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(
        url.pathname,
      )
    )
      return true;
  }
  return false;
}

export function validate(pr, files, isIssue) {
  const errors = [];
  if (!titlePattern.test(pr.title))
    errors.push('Use a title such as "feat(app): show station codes".');
  if (pr.user.type === "Bot" && pr.user.login === "dependabot[bot]")
    return errors;

  const section = sections(pr.body ?? "");
  if (section("summary").replace(/\s+/g, " ").length < 40)
    errors.push("Explain the change in at least 40 characters under Summary.");

  const issue = section("related issue").match(
    /^(?:fixes|closes|resolves|refs) #([1-9]\d{0,9})$/im,
  );
  if (!issue)
    errors.push(
      "Under Related issue, put Fixes #123 or Refs #123 on its own line with the actual issue number.",
    );
  else if (!isIssue(Number(issue[1])))
    errors.push(
      `Cannot verify #${issue[1]} as an issue in this repository. Check the number and avoid PR references.`,
    );

  const local = section("local validation by the contributor");
  if (!signOff.test(local))
    errors.push(
      "The human contributor must try the change locally and tick the confirmation box.",
    );
  if (local.replace(/^[-*] \[.\].*$/gm, "").trim().length < 20)
    errors.push(
      "Describe the local steps and observed result in at least 20 characters separately from the checkbox.",
    );
  if (!section("automated checks"))
    errors.push(
      "List automated check results or explain skipped checks under Automated checks.",
    );

  const screenshots = section("screenshots");
  if (!hasImage(screenshots)) {
    if (
      files.some(
        ({ filename, previous_filename }) =>
          isUI(filename) || isUI(previous_filename),
      )
    )
      errors.push(
        "Attach a screenshot of the changed web or native UI under Screenshots. Use synthetic data.",
      );
    else if (!/^N\/A\s*[-–—:]\s*\S.{9,}/i.test(screenshots))
      errors.push(
        "Under Screenshots attach an image or use N/A — followed by a reason of at least 10 characters.",
      );
  }
  return errors;
}

function api(path, query) {
  return JSON.parse(
    execFileSync(
      "gh",
      ["api", "repos/" + process.env.GITHUB_REPOSITORY + path, "--jq", query],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    ),
  );
}

function isIssue(number) {
  try {
    const issue = api(
      "/issues/" + number,
      "{number,repository_url,pull_request}",
    );
    return (
      issue.number === number &&
      !issue.pull_request &&
      issue.repository_url ===
        process.env.GITHUB_API_URL + "/repos/" + process.env.GITHUB_REPOSITORY
    );
  } catch {
    return false;
  }
}

function run() {
  const { pull_request: pr } = JSON.parse(
    readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"),
  );
  const files = [];
  for (let page = 1; page <= 30; page++) {
    const batch = api(
      `/pulls/${pr.number}/files?per_page=100&page=${page}`,
      "map({filename,previous_filename})",
    );
    files.push(...batch);
    if (batch.length < 100 || files.length === pr.changed_files) break;
  }
  if (files.length !== pr.changed_files)
    throw Error(
      "Cannot verify the full list of changed files. Retry on the latest revision or split the PR.",
    );
  const errors = validate(pr, files, isIssue);
  for (const error of errors) console.error("::error::" + error);
  if (errors.length) process.exitCode = 1;
  else console.log("PR evidence check passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  run();
