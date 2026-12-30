<p align="center"><img alt="TrainCraft" src="assets/logo.svg" width="100%"></p>

# Contribute to TrainCraft

Start with a journey you know. If someone else can reproduce the problem or test your suggestion, you have already helped.

## Five ways to join in

- **Passengers** — [describe a difficult journey](https://github.com/BenGWeeks/traincraft/issues/new?template=journey.md). Give the stations, approximate time and the decision you struggled to make. Remove names, booking references and ticket images.
- **Railway staff and fares experts** — add a public rule or counterexample to an [existing issue](https://github.com/BenGWeeks/traincraft/issues). Explain what a passenger could actually do at the station.
- **Designers and accessibility testers** — sketch one screen, rewrite one confusing message or report where keyboard or screen reader navigation breaks.
- **Developers** — add a station search test, improve the mobile experience or propose a small adapter for a licensed rail feed. Include a synthetic example so others can run it offline.
- **Lightning developers and retailers** — explore the [settlement questions](docs/data.md#how-a-ticket-sale-would-work). Help us agree how to recover when a payment arrives after a reservation expires.

## A good first report

> Cambridge to London King’s Cross, weekday morning. I saw two fares for the same departure. Before buying, I needed to know if I could take the following train. Could each fare explain this next to its price?

That is enough to start. No need to design the entire solution. Search for a similar report and add your example there if you find one.

## Send a change

1. Fork the project, clone your fork and create a branch for one change. For large changes, [open a proposal](https://github.com/BenGWeeks/traincraft/issues/new?template=proposal.md) so others can join in early.
2. Use Node.js 24 and Bun 1.4.4. Run the commands below from the repository root.
3. Add a focused test or explain how someone can verify the change. Screenshots help with visual changes. Include keyboard and small-screen checks where relevant.
4. Open a pull request against `main`. Use a title like `feat(app): find stations by code`, `fix: handle late payments` or `docs: explain cycle reservations`. Write at least 40 characters covering the change and your checks. Link an issue with `Fixes #123` when appropriate.
5. Invite feedback. A first-time contributor is as welcome to test a change as its author.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev                     # web development
bun run mobile                  # Expo, in another terminal
bun run test                    # fast shared tests
bun run format                  # apply formatting
bun run check                   # formatting, lint, types, coverage and web export
bunx playwright install chromium
bun run e2e                     # desktop and mobile browsers against web/out
bun run bundle                  # export both native JS bundles
```

## Keep the project safe to join

Use public, licensed sources and give credit. Never upload private tender packs, production keys, seed phrases, live invoices, passenger records or usable tickets. Keep payment work simulated. Report security problems privately to the maintainer rather than publishing sensitive details in an issue.

Challenge ideas respectfully. Give people enough information to understand a fare, reproduce a bug or review a change. Credit the people who supplied the examples as well as the people who wrote the code.
