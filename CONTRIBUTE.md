<p align="center"><img alt="TrainCraft" src="assets/logo.svg" width="100%"></p>

# Contribute to TrainCraft

## Work on one issue

1. [Pick a ready, unassigned issue](https://github.com/BenGWeeks/traincraft/issues?q=is%3Aissue+is%3Aopen+label%3Aready+no%3Aassignee) from the [backlog](docs/backlog.md). Check comments and linked pull requests for work in progress. Skip anything labelled `blocked`.
2. Post `/claim` on its own. Wait for GitHub to assign you and apply `in progress`. An agent can do this through your GitHub account with your permission. Use one issue per branch.
3. Test the acceptance criteria. Use `Fixes #123` for a complete fix or `Refs #123` for partial work. Replace 123 with your TrainCraft issue number.

### Claims last 48 hours

- Renew with a new comment such as `/renew Fare tests pass, checking the phone layout`. The 48 hours restart from that comment.
- Reference the issue from your open pull request in this repository. Your claim stays active during review.
- Post `/release` to return the issue to `ready`. Leave a brief handover if useful.
- After 48 hours without renewal or an open pull request from the assignee, another contributor can post `/claim`. An hourly check also returns expired claims to `ready`. Check the assignee before starting.

**Prompt for your coding agent**

> Read AGENTS.md and issue #123, including the comments. Implement only that issue on a branch. Use synthetic data, test the acceptance criteria and run the change locally and give me the steps to verify it. Wait for my confirmation before opening a PR.

## Open an issue

[Search first](https://github.com/BenGWeeks/traincraft/issues). Use **Feature** for a new capability, **Bug** for something that fails today and **Enhancement** to improve an existing capability.

Keep the title prefix that GitHub fills in. If you use a CLI or an agent, include the same prefix and type label. Maintainers add `ready` when work can start or `blocked` with a reason.

| Template and label | Example title | Standard layout |
| --- | --- | --- |
| [Feature](https://github.com/BenGWeeks/traincraft/issues/new?template=feature.md) · `feature` | `[FEATURE] Journey Planner (Web)` | Passenger need → Scope → Acceptance criteria |
| [Bug](https://github.com/BenGWeeks/traincraft/issues/new?template=bug.md) · `bug` | `[BUG] Swapping stations clears the return date` | Environment → Steps to reproduce → Expected result → Actual result |
| [Enhancement](https://github.com/BenGWeeks/traincraft/issues/new?template=enhancement.md) · `enhancement` | `[ENHANCEMENT] Filter mobile departures by destination` | Current behaviour → Proposed improvement → Acceptance criteria |

Follow [T-Minus-15](https://github.com/T-Minus-15/book/blob/main/appendices/feature-metadata.adoc) for feature titles. Name the screen or capability in a few words. Add a platform when it distinguishes two issues. For shared technical work, use `[FEATURE] Enabler: Sample Departure Board API`. Put the passenger need, benefit and a concrete example in the body. Leave out private details.

## Five ways to join in

- **Passengers** — [describe a difficult journey](https://github.com/BenGWeeks/traincraft/issues/new?template=feature.md). Give the stations, approximate time and the decision you struggled to make. Remove names, booking references and ticket images.
- **Railway staff and fares experts** — add a public rule or counterexample to an [existing issue](https://github.com/BenGWeeks/traincraft/issues). Explain what a passenger could actually do at the station.
- **Designers and accessibility testers** — sketch one screen, rewrite one confusing message or report where keyboard or screen reader navigation breaks.
- **Developers** — add a station search test, improve the mobile experience or propose a small adapter for a licensed rail feed. Include a synthetic example so others can run it offline.
- **Lightning developers and retailers** — explore the [settlement questions](docs/data.md#how-a-ticket-sale-would-work). Help us agree how to recover when a payment arrives after a reservation expires.

## A good first report

> Cambridge to London King’s Cross, weekday morning. I saw two fares for the same departure. Before buying, I needed to know if I could take the following train. Could each fare explain this next to its price?

That is enough to start. No need to design the entire solution. Search for a similar report and add your example there if you find one.

## Validate locally

Before opening a PR, the contributor running the agent must try the change locally and confirm the expected outcome. The agent should start the appropriate build, provide the address and steps and wait for that check.

| Change | What the contributor should check |
| --- | --- |
| Website or demo | Run `bun run dev` or `bun run dev:demo`. Open the local URL, try the changed flow and check a narrow layout. |
| Native app | Run `bun run mobile` and try the flow on a device or simulator. Name the platforms you tested. |
| API or shared code | Run a local example against the changed code. Check an expected result and one failure case. |
| Documentation | Open the rendered page or PDF and verify the content and links. |

Describe your result in the PR template. Keep automated results separate and list any platforms or scenarios you did not test.

## Send a change

1. Fork the project, clone your fork and create a branch for one change. Agree the scope of large changes on the issue first.
2. Use Node.js 24 and Bun 1.4.4. Run the commands below from the repository root.
3. Add a focused test or explain how someone can verify the change. Include keyboard and small-screen checks where relevant.
4. After [local validation](#validate-locally), open a pull request against `main`. Use a title like `feat(app): find stations by code`, `fix: handle late payments` or `docs: explain cycle reservations`.

Keep the headings in the [pull request template](.github/PULL_REQUEST_TEMPLATE.md). The **PR evidence** check runs when you open, edit or update the PR.

| Section | What to include |
| --- | --- |
| Summary | Explain what changed and why in at least 40 characters. |
| Related issue | Put `Fixes #123` or `Refs #123` on its own line. CI verifies the number belongs to an issue in this repository. |
| Local validation by the contributor | Tick the box after trying the change yourself. Describe the environment, steps and result in at least 20 characters. Identify any gaps. |
| Automated checks | List commands and results. Explain skipped checks. |
| Screenshots | Paste a screenshot of the local web or native UI with synthetic data. GitHub image uploads and HTTPS image links in Markdown or HTML work. For non-visual changes, write `N/A —` and a reason of at least 10 characters. |

CI checks UI file paths, including renames. A web or native component, stylesheet or image change needs a screenshot regardless of the PR title. Reviewers check that the image shows the change and the test steps make sense. Dependabot updates skip the contributor evidence fields.

Merges into `main` require **PR evidence**, **Secret scan** and **Test web and bundle mobile**. Only a repository administrator can override a failed check through a pull request. Deployment follows the merge.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev                     # web development
bun run dev:demo                # interactive web demo instead of the holding page
bun run build:demo && bun run e2e:demo
bun run mobile                  # Expo, in another terminal
bun run test                    # fast shared tests
node --test .github/scripts/*.test.mjs  # issue claims and pull request checks
bun run format                  # apply formatting
bun run check                   # formatting, lint, types, coverage and web export
bunx playwright install chromium
bun run e2e                     # desktop and mobile browsers against web/out
bun run bundle                  # export both native JS bundles
```

## Keep the project safe to join

Use public, licensed sources and give credit. Never upload private tender packs, production keys, seed phrases, live invoices, passenger records or usable tickets. Keep payment work simulated. Report security problems privately to the maintainer rather than publishing sensitive details in an issue.

Challenge ideas respectfully. Give people enough information to understand a fare, reproduce a bug or review a change. Credit the people who supplied the examples as well as the people who wrote the code.
