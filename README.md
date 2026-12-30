<p align="center">
  <img alt="TrainCraft" src="assets/logo.svg" width="100%">
</p>

<p align="center">
  <strong>No tender required.</strong><br>
  Help build an independent, open-source rail app for Great Britain.
</p>

<p align="center">
  <a href="https://thetraincraft.com">Website</a> ·
  <a href="https://demo.thetraincraft.com">Try the demo</a> ·
  <a href="CONTRIBUTE.md">Get involved</a> ·
  <a href="https://github.com/BenGWeeks/traincraft/issues/new/choose">Share a journey</a> ·
  <a href="docs/brief.md">Original tender</a> ·
  <a href="docs/data.md">Rail data</a> ·
  <a href="docs/TECHNICAL_SOLUTION_DOCUMENT.pdf">Technical guide (PDF)</a> ·
  <a href="AGENTS.md">Agent guide</a>
</p>

[![CI](https://github.com/BenGWeeks/traincraft/actions/workflows/ci.yml/badge.svg)](https://github.com/BenGWeeks/traincraft/actions/workflows/ci.yml)
[![Code licence MIT](https://img.shields.io/badge/code-MIT-9DFF0A)](LICENSE)

## Our goals

- **Run your own TrainCraft.** Anyone should be able to clone the code and host an independent rail app. The demo runs without our servers, accounts or API keys. Live retail needs separate permissions.
- **Keep journeys private.** Keep searches on the device. Avoid tracking passengers or building customer profiles. A retailer needs a record of what it sold to issue tickets and handle refunds. Keep that record separate from optional sign-in. Where a ticket requires personal details, our aim is for the passenger to give them directly to the authorised retailer.
- **Build without government contracts or funding.** Passengers, railway staff, developers and their agents can build this together.
- **Pay in Bitcoin.** We want an alternative to government-issued fiat money whose supply can be expanded. Our planned launch checkout accepts Bitcoin only, peer to peer over Lightning. Rail partners may still require settlement in pounds.

## Bring one journey you know well

Can you take the next train if you miss a connection at York? Can you reserve a bike space all the way to Edinburgh? What happens if you pay for the last seat and the booking fails?

We’re bringing passengers, railway staff, accessibility advocates, designers and developers together to build our own solution without relying on government commissioning or funding. **Start by [describing a journey that was harder than it should have been](https://github.com/BenGWeeks/traincraft/issues/new?template=feature.md).** A clear example can become a design, a test or a fix. No coding experience required.

## Where we are

The [interactive demo](https://demo.thetraincraft.com) lets you compare sample trains between Cambridge, Stevenage and London King’s Cross, then simulate a Lightning payment and ticket issuance. It needs no account, personal details or wallet. The [React Native starter](app/App.tsx) searches 2,610 station entries locally and opens National Rail’s live departures in a browser. The [checkout simulation](shared/checkout.ts) demonstrates why payment and ticket issuance need separate confirmations.

We have no authority to issue tickets. A retail partner must agree to [Lightning payments](docs/data.md#why-lightning-at-launch), settlement and refunds before live sales. Never send funds to test TrainCraft.

[Try the sample departure API](docs/data.md#sample-departure-boards) without an account. It covers 1–7 January 2027 with fictional station boards for every hour. [Browse the native app features](https://github.com/BenGWeeks/traincraft/issues?q=is%3Aissue+label%3Anative).

## What we can build together

| First milestone | A useful contribution |
| --- | --- |
| Trustworthy departures | Help connect [Darwin](https://www.nationalrail.co.uk/developers/darwin-data-feeds/). Show how to distinguish a cancelled train from a missing update. |
| Fares people understand | Bring two tickets for the same journey with different restrictions. Explain when each is valid using a public source. |
| Accessible journeys | Test station selection with a screen reader. Sketch how a passenger can follow an assistance request through a change of train. |
| Ticket sales | Help evaluate accredited retail partners, including whether they will support a Lightning-only checkout. |
| Payments and aftercare | [Simulate a Lightning payment](https://github.com/BenGWeeks/traincraft/issues/33). Test late settlement, duplicate notifications, a failed booking after payment and recovery without a second charge. |

**[Pick a ready issue](https://github.com/BenGWeeks/traincraft/issues?q=is%3Aopen+is%3Aissue+label%3Aready+no%3Aassignee)** · [Feature backlog](docs/backlog.md) · [Trainline comparison](docs/trainline.md) · [Work with an agent](CONTRIBUTE.md#work-on-one-issue)

## Why this started

[A conversation about the Great British Railways website and apps](https://x.com/BenGWeeks/status/2138274517902389476) prompted a question. How much of a national rail experience can we build in public?

DFTO's [tender](https://www.find-tender.service.gov.uk/Notice/120045-2026) covers up to ten years of development and operations. Its £804 million maximum includes VAT. Development is expected to account for under 5% of the eventual value. [Explore the original notices and passenger requirements](docs/brief.md).

TrainCraft is independent of Great British Railways, National Rail and Trainline.

## Run locally

Use Node.js 24 and Bun 1.4.4. No cloud account or payment keys are needed.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev       # Next.js on http://localhost:3000
bun run dev:demo  # interactive demo instead of the holding page
bun run mobile    # Expo development server in another terminal
```

| Directory | Purpose |
| --- | --- |
| [web/](web/) | React 19, Next.js App Router, Tailwind CSS 4 and a static Azure export |
| [app/](app/) | Expo and React Native for iOS and Android |
| [shared/](shared/) | Common TypeScript, station data and a payment simulation |
| [tests/](tests/) | Vitest checks for the shared code |
| [docs/](docs/) | Procurement evidence, licensing and integration research |
| [infra/](infra/) | Azure Static Web Apps deployment helper |

## Licences and credits

Code is [MIT licensed](LICENSE). The [station database](shared/data/stations.json) from davwheat, Trainline EU and [upstream contributors](docs/data.md#station-database-provenance) is separately licensed under [ODbL 1.0](shared/data/ODbL.txt). The [Cabinet Office records](docs/sources/) contain public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). The [GitHub mark](web/public/github.svg) comes from [Octicons](web/public/octicons-license.txt).
