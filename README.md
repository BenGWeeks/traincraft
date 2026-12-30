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
  <a href="https://demo.thetraincraft.com/traincraft-demo.apk">Android APK</a> ·
  <a href="CONTRIBUTE.md">Get involved</a> ·
  <a href="https://github.com/BenGWeeks/traincraft/issues/new/choose">Share a journey</a> ·
  <a href="docs/brief.md">Original tender</a> ·
  <a href="docs/data.md">Rail data</a> ·
  <a href="docs/TECHNICAL_SOLUTION_DOCUMENT.pdf">Technical guide (PDF)</a> ·
  <a href="AGENTS.md">Agent guide</a>
</p>

[![CI](https://github.com/BenGWeeks/traincraft/actions/workflows/ci.yml/badge.svg)](https://github.com/BenGWeeks/traincraft/actions/workflows/ci.yml)
[![Code licence MIT](https://img.shields.io/badge/code-MIT-9DFF0A)](LICENSE)

<p align="center">
  <a href="https://demo.thetraincraft.com"><img src="docs/images/demo/journey-planner.png" width="100%" alt="Try the TrainCraft web demo. The journey planner shows two adults travelling from Cambridge to London King’s Cross on 1 January 2027."></a>
</p>

## Our goals

- **Open source.** Anyone can see how TrainCraft works, check how it compares fares and [help improve it](CONTRIBUTE.md). Passengers, railway staff and developers build it together.
- **Privacy-first.** Your searches stay on your device. We won’t build a central database of passenger profiles that could be exposed in a breach. Retailers still need a record of each sale to issue tickets and handle refunds.
- **Decentralised.** Anyone can [run their own TrainCraft](docs/INSTALLATION.adoc) without relying on our servers or asking us for an account. Each host can choose its own data and retail partners.
- **Independent.** We’re building TrainCraft without government contracts or taxpayer funding.
- **Sound money.** We’re building an alternative to government-funded software, paid for with an alternative to government-issued money.

## Bring one journey you know well

Can you take the next train if you miss a connection at York? Can you reserve a bike space all the way to Edinburgh? What happens if you pay for the last seat and the booking fails?

**Start by [describing a journey that was harder than it should have been](https://github.com/BenGWeeks/traincraft/issues/new?template=feature.md).** A clear example can become a design, a test or a fix. No coding experience required.

## Where we are

The [web demo](https://demo.thetraincraft.com) and [React Native app](app/App.tsx) let guests plan a single or return between six sample stations for 1–7 January 2027. Choose direct trains or compare connections, add children and a demo Railcard, check fare conditions and select a seat preference. Both stop at review. No account, wallet, reservation or payment is involved.

**[Try the sample journey](https://demo.thetraincraft.com)** with two adults from Cambridge to London King’s Cross on 1 January. Pick the 09:32 connection and Flexible. The review should show £43.00 and a fictional equivalent of 43,000 sats. Select **Change trains** to compare alternatives.

<p align="center">
  <a href="docs/images/demo/compare-fares.png"><img src="docs/images/demo/compare-fares.png" width="40%" alt="Mobile web demo in dark mode. The 09:32 train includes a 12-minute change at Stevenage. Advance costs £28 and Flexible costs £43 for two adults."></a>
  <a href="docs/images/demo/trip-review.png"><img src="docs/images/demo/trip-review.png" width="39.2%" alt="Mobile web demo in light mode. The trip review shows the £43 Flexible total, an example Lightning conversion and a notice that payments are disabled."></a>
</p>

The native app also searches 2,610 station entries locally and opens National Rail’s live departures in a browser on request. The [checkout simulation](shared/checkout.ts) runs in developer tests only.

We plan to accept [Bitcoin over Lightning](docs/data.md#why-lightning-at-launch) as the only payment method at launch. We have no authority to issue tickets. A retail partner must agree to the payment method, sterling settlement and refunds before live sales. Never send funds to test TrainCraft.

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
