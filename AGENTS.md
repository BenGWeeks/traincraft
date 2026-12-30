# TrainCraft contributor instructions

TrainCraft is a community effort to build an independent, open-source rail app for Great Britain without relying on government funding. Start with [README.md](README.md) and [CONTRIBUTE.md](CONTRIBUTE.md). Make changes small enough for someone new to the project to understand and review.

## Design goals

Follow the [project goals](README.md#our-goals). Keep each clone independently runnable without TrainCraft accounts or central infrastructure. Protect guest access. Keep names, journey histories and identity keys out of application logs and analytics. Where a fare needs passenger details, design for direct handoff to an authorised retailer. Keep Bitcoin over Lightning as the only planned launch checkout method. Assume no government contract or funding.

**Identity and sharing.** Make guest access the default. Require an external signer for any Nostr authentication or posting on web, iOS and Android. Never ask for, import, scan, store, log or transmit a passenger’s nsec, raw private key or seed phrase. No key-entry fallback. Preserve the guest journey after cancellation. Present an editable preview and require explicit consent before sharing.

**Storage.** Cache public rail data in a database or relay only as the feed licence permits. Keep searches local. For optional sign-in, the only passenger identifier needed is the Nostr public key (`npub`). Verify a fresh signed challenge. Keep private orders separate from that key and from public relays. Store necessary sale facts under an opaque order ID and require separate proof for retrieval. Treat linkable records as sensitive.

## Choose one feature

When asked to contribute without a specific task, read [the backlog](docs/backlog.md) and list [ready, unassigned issues](https://github.com/BenGWeeks/traincraft/issues?q=is%3Aissue+is%3Aopen+label%3Aready+no%3Aassignee). With GitHub CLI, run `gh issue list --label ready --search "no:assignee"` and `gh issue view NUMBER --comments`. Check for linked pull requests and skip claimed or blocked work.

With permission, comment `/claim` from the contributor’s account and confirm the assignment. [Renew or release](CONTRIBUTE.md#claims-last-48-hours) within 48 hours. Follow the selected issue’s scope and acceptance criteria. Use a branch and synthetic fixtures. Report tests and gaps to the contributor. Get their permission before posting, claiming work or opening a pull request. Follow the [three issue templates](CONTRIBUTE.md#open-an-issue) for new work.

Start issue titles with exactly one prefix matching the type label, `[FEATURE]`, `[BUG]` or `[ENHANCEMENT]`. Use the T-Minus-15 screen or capability name for features, such as `[FEATURE] Journey Planner (Web)`. Use `[FEATURE] Enabler: Sample Departure Board API` for a shared technical capability. Keep user stories and acceptance criteria out of titles. Pull requests use the [separate PR convention](CONTRIBUTE.md#send-a-change).

## Before opening a pull request

Run the affected experience locally. Give the contributor the local URL or simulator instructions, the steps to try and the expected result. Leave the build running for their review. Ask them to check the changed behaviour and wait for their explicit confirmation before opening a PR, including a draft. If the change has no UI, show the relevant local command, output or rendered document for review.

Use the [PR template](.github/PULL_REQUEST_TEMPLATE.md). Link the real TrainCraft issue with `Fixes #123` or `Refs #123` for partial work. Record exactly what the contributor confirmed and which checks you ran separately. Never mark the human check complete based on automated tests, a screenshot alone or your own review. Attach a screenshot of the local web or native UI using synthetic data. For non-visual changes, explain why in the Screenshots section. Follow [local validation](CONTRIBUTE.md#validate-locally).

Submit changes to `main` through a pull request. Resolve failed checks. Leave any decision to override a failure to a repository administrator.

## Project map

- `web/` contains the public holding page. React 19, Next.js 15 App Router, TypeScript and Tailwind CSS 4. The demo uses `bun run dev:demo`. Keep both Azure Static Web Apps exports static and journey inputs in browser memory. Do not build a central customer database or track passengers. Update `web/public/llms.txt` when public capabilities change.
- `app/` is the Expo React Native project for iOS and Android. Use accessible native controls, support text scaling and label external links.
- `shared/` contains platform-independent TypeScript. Keep secrets, browser globals and native imports out of it. Preserve station attribution and the separate database licence.
- `tests/` holds shared unit tests. Browser checks are in `web/tests/`.
- `docs/brief.md` distinguishes public GBR procurement material from TrainCraft proposals. `docs/data.md` covers the data and retail options. Keep the dated Cabinet Office records in `docs/sources/` unchanged.

## Checks from the root

Use Node 24 and Bun 1.4.4. Install with `bun install --frozen-lockfile --ignore-scripts`. Keep one Bun lockfile. Use `bun run dev` for the web and `bun run mobile` for the app.

- Run `bun run test` for the station and checkout examples.
- Run `node --test .github/scripts/*.test.mjs` for issue claims and PR validation.
- Run `bun run check` before submitting code. It checks formatting, lint, strict types, shared coverage and the static web build.
- Run `bunx playwright install chromium` once. Run `bun run e2e` against the fresh export for desktop and mobile. Run `bun run build:demo && bun run e2e:demo` for the interactive example.
- Run `bun run bundle` for app or shared changes. This exports JavaScript bundles. Say explicitly whether a device was tested.
- CI deploys the tested static export only from main. Pull requests must work without secrets. Never put keys or customer data into logs, screenshots or test fixtures.

## Product boundaries

Lead with passengers and open collaboration. Use British English. Keep Bitcoin over Lightning as the intended initial payment method, secondary to the passenger experience. No production retail or payment service exists. Never represent a simulated payment as an issued ticket. Ask before creating financial obligations or contacting suppliers.

Use public, licensed rail sources and preserve attribution. Refer to the £804m figure as the estimated maximum including VAT for the entire potential managed service over up to ten years. Keep proposed launch features distinct from working features. TrainCraft has no government mandate or affiliation with GBR, National Rail or Trainline.
