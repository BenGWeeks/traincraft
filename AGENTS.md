# TrainCraft contributor instructions

TrainCraft is a community effort to build an independent, open-source rail app for Great Britain without relying on government funding. Start with [README.md](README.md) and [CONTRIBUTE.md](CONTRIBUTE.md). Make changes small enough for someone new to the project to understand and review.

## Choose one feature

When asked to contribute without a specific task, read [the backlog](docs/backlog.md) and list [ready, unassigned issues](https://github.com/BenGWeeks/traincraft/issues?q=is%3Aissue+is%3Aopen+label%3Aready+no%3Aassignee). With GitHub CLI, run `gh issue list --label ready --search "no:assignee"` and `gh issue view NUMBER --comments`. Check for linked pull requests and skip claimed or blocked work.

Follow the selected issue’s scope and acceptance criteria. Use a branch and synthetic fixtures. Report tests and gaps to the contributor. Get their permission before posting, claiming work or opening a pull request. Follow the [three issue templates](CONTRIBUTE.md#open-an-issue) for new work.

## Project map

- `web/` contains the public holding page. React 19, Next.js 15 App Router, TypeScript and Tailwind CSS 4. Keep the Azure Static Web Apps export static. Update `web/public/llms.txt` when public capabilities change.
- `app/` is the Expo React Native project for iOS and Android. Use accessible native controls, support text scaling and label external links.
- `shared/` contains platform-independent TypeScript. Keep secrets, browser globals and native imports out of it. Preserve station attribution and the separate database licence.
- `tests/` holds shared unit tests. Browser checks are in `web/tests/`.
- `docs/brief.md` distinguishes public GBR procurement material from TrainCraft proposals. `docs/data.md` covers the data and retail options. Keep the dated Cabinet Office records in `docs/sources/` unchanged.

## Checks from the root

Use Node 24 and Bun 1.4.4. Install with `bun install --frozen-lockfile --ignore-scripts`. Keep one Bun lockfile. Use `bun run dev` for the web and `bun run mobile` for the app.

- Run `bun run test` for the station and checkout examples.
- Run `bun run check` before submitting code. It checks formatting, lint, strict types, shared coverage and the static web build.
- Run `bunx playwright install chromium` once. Run `bun run e2e` against the fresh export for desktop and mobile.
- Run `bun run bundle` for app or shared changes. This exports JavaScript bundles. Say explicitly whether a device was tested.
- CI deploys the tested static export only from main. Pull requests must work without secrets. Never put keys or customer data into logs, screenshots or test fixtures.

## Product boundaries

Lead with passengers and open collaboration. Use British English. Keep Bitcoin over Lightning as the intended initial payment method, secondary to the passenger experience. No production retail or payment service exists. Never represent a simulated payment as an issued ticket. Ask before creating financial obligations or contacting suppliers.

Use public, licensed rail sources and preserve attribution. Refer to the £804m figure as the estimated maximum including VAT for the entire potential managed service over up to ten years. Keep proposed launch features distinct from working features. TrainCraft has no government mandate or affiliation with GBR, National Rail or Trainline.
