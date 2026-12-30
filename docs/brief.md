# TrainCraft and the Great British Railways tender

Research snapshot • 30 December 2026 • Great Britain

[Ben's post](https://x.com/BenGWeeks/status/2138274517902389476) quotes [a claim about the cost of developing a website and app](https://x.com/PolitlcsUK/status/2137972858865496439). The procurement behind it is **Great British Railways Online Retail Procurement**. DfT Operator Limited (DFTO) is seeking a supplier to deliver, host and maintain the service. The published records show an open tender. There is no signed award in this record.

## Original material

| Publication | Official notice | What to read |
| --- | --- | --- |
| 1 Dec 2025 | [078591-2025 · UK2 market engagement](https://www.find-tender.service.gov.uk/Notice/078591-2025) | The early proposal and supplier consultation. See *Emerging Scope* and *Project Objectives*. [Cabinet Office data](https://www.find-tender.service.gov.uk/api/1.0/ocdsRecordPackages/ocds-h6vhtk-05ec30) · [local snapshot](sources/ocds-h6vhtk-05ec30.json) |
| 4 Dec 2026 | [115137-2026 · original UK4 tender](https://www.find-tender.service.gov.uk/Notice/115137-2026) | The functional and commercial baseline. See *Core Scope of Delivery*, *Phasing*, *Project Objectives* and *Contract value (Estimated)*. [Public mirror](https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=DEC685182) |
| 17 Dec 2026 | [120045-2026 · amended UK4](https://www.find-tender.service.gov.uk/Notice/120045-2026) | Updated deadlines, estimated award and contract dates, and Delta links. The functional description is unchanged. [Buyer notice](https://dfto.delta-esourcing.com/tenders/UK-UK-London:-Tickets./3QKJ5A2PQ3) · [Cabinet Office data for both versions](https://www.find-tender.service.gov.uk/api/1.0/ocdsRecordPackages/ocds-h6vhtk-07cb40) · [local snapshot](sources/ocds-h6vhtk-07cb40.json) |

[Read all three notices on GitHub](README.md#great-british-railways-online-retail). The two JSON files are unmodified Cabinet Office Open Contracting Data Standard record packages. Each original is in `records[0].releases`. Use the release ID to distinguish versions. Read the original UK4 wording locally with Node.js from the repository root.

```sh
node -p "require('./docs/sources/ocds-h6vhtk-07cb40.json').records[0].releases[0].tender.description"
```

DFTO restricts the full procurement pack to suppliers that sign a confidentiality agreement with it. The amended notice directs suppliers to the [Delta message centre](https://dfto.delta-esourcing.com/respond/3QKJ5A2PQ3) for a populated agreement via DocuSign. The earlier Memorandum of Information also required an NDA. Neither restricted document is in this repository.

## What the money covers

The amended notice estimates at most **£670m excluding VAT or £804m including VAT** over the entire potential service term, including extensions and optional work. DFTO expects development to be **under 5%** of the resulting value and operations to make up the balance. At the published maximum, exactly 5% would be £33.5m net or £40.2m gross. Neither figure is an awarded development budget.

The initial five years are estimated to start on 8 October 2027. Options of three years, one year and one year could extend the service through 7 October 2037. The amended tender gives noon GMT on **1 February 2027** for enquiries and requests to participate. This is a shortlisting stage. The stated award weights are 50% quality, 30% price and 20% social value.

## What passengers should be able to do

DFTO describes a common service on the web and in native iOS and Android apps. The public notice gives a non-exhaustive Phase 1 list. The examples in the last column are proposed TrainCraft checks, separate from the buyer's wording.

| Capability | Evidence in the UK4 notice | Example acceptance check for TrainCraft |
| --- | --- | --- |
| Plan and compare | Phase 1 · journey planning, transparent pricing, comparison and best-fare guidance | Show the total fare and restrictions side by side. Explain when a cheaper ticket ties the passenger to a specific train. |
| Apply discounts | Objectives · Railcards, concessions and inclusive support from launch | Let a passenger select a Railcard before comparing eligible offers. Explain excluded offers. |
| Buy and collect | Phase 1 · purchase, paper, barcode and ITSO smartcard fulfilment | Show only available delivery methods and retrieve the ticket or collection instructions after purchase. |
| Reserve and request help | Phase 1 · seats, cycle spaces and Passenger Assist | Show a separate status for each reservation or assistance request, including when unavailable. |
| Travel with live information | Phase 1 · live running, disruptions and advice on upcoming travel. Objectives · personalisation | Show planned and expected times, cancellations and the age of the update. Warn when the feed becomes stale. |
| Manage a journey | Core retail engine · customer accounts and fulfilment. Phase 1 · post-sale support | Retrieve the original order and show change or refund eligibility before committing. Route delay compensation separately through Delay Repay. |
| Use all three channels | Passenger-facing channels · speed, simplicity and accessibility | Verify station selection, booking and ticket retrieval with keyboards and screen readers. |

The objectives mention best-price guarantees and future AI/ML integration points. The published text does not specify a guarantee formula, split ticketing, an AI assistant, a payment provider or a particular accessibility conformance level. Tap-in and tap-out are described in wider programme context. Avoid presenting these as specified launch features.

## What the supplier must operate

1. **Passenger channels.** An e-commerce website plus native iOS and Android apps. The public scope gives no separate feature list per device.
2. **Integration.** A scalable cloud API gateway and integration control plane linking those clients to retail systems. Other GBR projects and shared services, including CRM and Delay Repay, should be able to use it.
3. **Retail.** A Rail Delivery Group accredited Ticket Issuing System, product and fare logic, accounts, fulfilment and reliable high-volume transactions across the network.

**Phase 2** gradually integrates capabilities across publicly owned operators after launch. The intended end state replaces 14 operators' sites and apps. DFTO envisages further development as passenger needs change. The 2025 consultation mentioned up to twelve months for integration and called out a payment gateway and CRM platform. The UK4 drops that specific integration duration and treats CRM as an example integration. Use the later scope for planning.

[The Office of Rail and Road](https://www.orr.gov.uk/rail/rail-reform/gbr-retail-code-practice) explains how independent retailers would continue selling tickets. TrainCraft can pursue the independent retail path without assuming it will operate GBR or inherit its contracts. See [data and retail options](data.md).

Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Source: DfT Operator Limited via Cabinet Office Find a Tender, retrieved 30 December 2026.
