# TrainCraft feature backlog

[Pick a ready issue](https://github.com/BenGWeeks/traincraft/issues?q=is%3Aopen+is%3Aissue+label%3Aready+no%3Aassignee) · [First contributions](https://github.com/BenGWeeks/traincraft/issues?q=is%3Aopen+label%3A%22good+first+issue%22) · [Contribution guide](../CONTRIBUTE.md#work-on-one-issue)

**Suggested first journey** — Cambridge to London King’s Cross. Find both stations, compare a direct train with a connection and explain whether each fare lets you take a later train. Use clearly marked sample data. The [web journey](https://github.com/BenGWeeks/traincraft/issues/22) brings the pieces together.

Choose one issue. Check its current labels, comments and dependencies on GitHub. The issue defines what to build and how to test it. The lists below map work to its source.

## Web and native work

The website and native app share sample journey planning, fares and departure boards. Both stop at review. Payment simulations are developer tests only. The app also opens National Rail boards.

| Experience | Browser and shared work | iOS and Android |
| --- | --- | --- |
| Departure boards | [Sample API #34](https://github.com/BenGWeeks/traincraft/issues/34) · [Shared status #3](https://github.com/BenGWeeks/traincraft/issues/3) | [Native board #35](https://github.com/BenGWeeks/traincraft/issues/35) · [Destination filter #2](https://github.com/BenGWeeks/traincraft/issues/2) |
| Journey and fares | [Web search #22](https://github.com/BenGWeeks/traincraft/issues/22) | [Native comparison #36](https://github.com/BenGWeeks/traincraft/issues/36) |
| Simulated payment | [Lightning #33](https://github.com/BenGWeeks/traincraft/issues/33) | [Native checkout #37](https://github.com/BenGWeeks/traincraft/issues/37) |
| Optional external signer | [Browser #38](https://github.com/BenGWeeks/traincraft/issues/38) | [iOS and Android #39](https://github.com/BenGWeeks/traincraft/issues/39) |
| Share your ride | [Nostr, X and browser sharing #40](https://github.com/BenGWeeks/traincraft/issues/40) | [Native share sheet #40](https://github.com/BenGWeeks/traincraft/issues/40) |

Allow passengers to plan and check out as guests. Offer a signer only when someone asks to connect a Nostr identity. Share a journey only after an explicit preview and confirmation. Keep precise locations, times and ticket data out of public drafts by default.

## Public GBR tender

The [December notice](sources/120045-2026.md#phasing) describes a managed service. These issues cover small parts of the passenger experience. A working example is only a step towards operating that service.

| Passenger need | Issues |
| --- | --- |
| Plan and compare | [Station search #1](https://github.com/BenGWeeks/traincraft/issues/1) · [Journey inputs #4](https://github.com/BenGWeeks/traincraft/issues/4) · [Connections #5](https://github.com/BenGWeeks/traincraft/issues/5) · [Web search #22](https://github.com/BenGWeeks/traincraft/issues/22) |
| Understand fares | [Restrictions #6](https://github.com/BenGWeeks/traincraft/issues/6) · [Railcards and concessions #7](https://github.com/BenGWeeks/traincraft/issues/7) · [Total cost #21](https://github.com/BenGWeeks/traincraft/issues/21) |
| Follow a service | [Mobile destination filter #2](https://github.com/BenGWeeks/traincraft/issues/2) · [Late or cancelled #3](https://github.com/BenGWeeks/traincraft/issues/3) · [Disruption #8](https://github.com/BenGWeeks/traincraft/issues/8) · [Licensed live feed #14](https://github.com/BenGWeeks/traincraft/issues/14) |
| Arrange help and reservations | [Seats and cycles #9](https://github.com/BenGWeeks/traincraft/issues/9) · [Passenger Assist #10](https://github.com/BenGWeeks/traincraft/issues/10) |
| Buy and collect | [Simulated checkout #11](https://github.com/BenGWeeks/traincraft/issues/11) · [Paper, barcode and smartcard #12](https://github.com/BenGWeeks/traincraft/issues/12) · [Account and guest retrieval #20](https://github.com/BenGWeeks/traincraft/issues/20) |
| Get help after purchase | [Changes, refunds and Delay Repay #13](https://github.com/BenGWeeks/traincraft/issues/13) |
| Keep the service running | [Outage handling #19](https://github.com/BenGWeeks/traincraft/issues/19) |

## Bitcoin over Lightning

[Build the Lightning payment step #33](https://github.com/BenGWeeks/traincraft/issues/33) between [fare review #21](https://github.com/BenGWeeks/traincraft/issues/21) and [order status #11](https://github.com/BenGWeeks/traincraft/issues/11). Bitcoin over Lightning is TrainCraft’s only planned payment method at launch. A passenger can pay the retailer peer to peer without a card processor. [Why we chose this and what it costs](data.md#why-lightning-at-launch).

Use offline examples only. Show the fare in pounds, the amount in satoshis and when the quote expires. A payment confirmation alone never means a ticket has been issued.

## Additional passenger needs

The [Trainline review](trainline.md) suggests [split tickets #15](https://github.com/BenGWeeks/traincraft/issues/15), [season comparisons #16](https://github.com/BenGWeeks/traincraft/issues/16) and [Advance ticket alerts #17](https://github.com/BenGWeeks/traincraft/issues/17). Our [enquiry routing proposal #18](https://github.com/BenGWeeks/traincraft/issues/18) covers general help. The notice specifies post-sale support and leaves ownership of general enquiries, staffing and response times unclear.

## Decisions before live service

- **Retail and settlement.** Establish the [licensed data and accredited retail route](data.md), ticket issuance, sterling settlement and refunds before accepting Lightning payments. Agree who handles failed bookings and passenger complaints.
- **Operations.** Decide how to monitor availability, manage incidents, protect customer accounts and run integrations across the website, iOS and Android. Test accessibility on all three.
- **Limits of the comparison.** The buyer describes an integration platform and a phased rollout across 14 operators. TrainCraft is independent. We have no mandate to replace operator websites. Any best-price promise would need a defined comparison set and evidence.
