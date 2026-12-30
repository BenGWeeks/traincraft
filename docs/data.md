# Where Trainline gets its data and what TrainCraft can use

Great Britain • 30 December 2026

Trainline combines multiple sources. We can build an independent, open-source interface and use industry data directly. Commercial rights to sell tickets are a separate decision.

| Need | Evidence | TrainCraft approach |
| --- | --- | --- |
| Station names and three-letter codes | [davwheat's directory](https://github.com/davwheat/uk-railway-stations) includes GB stations and CRS codes. | The prototype bundles a [downloadable name and code index](../shared/data/stations.json). No network requests as you type. |
| Planned services | [Trainline's journey planner](https://www.thetrainline.com/journey-planner) identifies National Rail as its GB timetable source. [RDG timetable data](https://www.raildeliverygroup.com/our-services/essential-services/rail-data/timetable-data.html) describes the schedules available to developers. | For independent planning, obtain timetables and build a routing index. Account for service calendars, exceptions, station transfers and minimum interchange times. |
| Live running | [National Rail names Trainline as a Darwin user](https://www.nationalrail.co.uk/developers/darwin-data-feeds/). Darwin combines operator information and Network Rail locations. | Start with the public JSON Live Departure Board for platform, timing, delay and cancellation information. Prefer this to integrating each train company individually. |
| Pricing and validity | Train operators supply [fares, timetable and routeing information through RDG](https://www.raildeliverygroup.com/our-services/essential-services/real-time-train-journey-information.html). [Weekly fares](https://raildata.org.uk/dataProduct/P-03ed70e9-cc9d-45f3-949b-45adffc70791/overview) and [route validity](https://www.raildeliverygroup.com/our-services/essential-services/rail-data/routeing-guide-data.html) are distinct inputs. | An advertised fare does not prove availability on a train. Validate time, route, operator and discount restrictions and obtain bookable inventory before quoting a guaranteed price. |
| Inventory and sales | [Trainline describes its carrier partnerships](https://www.trainlinegroup.com/what-we-do/business-model/) and [selling on UK operators' behalf](https://www.trainlinegroup.com/what-we-do/). These sources do not disclose every production feed. | Compare a retailer handoff, a contracted provider and independent retail. Never use private website endpoints as a public API. |

## Sample departure boards

[Open the catalogue](https://demo.thetraincraft.com/api/20220120/GetDepartureBoard/index.json) or [try Cambridge at 09:00](https://demo.thetraincraft.com/api/20220120/GetDepartureBoard/CBG.json). No registration or key is needed. These are synthetic examples based on the [public Darwin LDBWS specification](https://realtime.nationalrail.co.uk/LDBWS/docs/documentation.html). Never use them for travel. No paid or live data is included.

```sh
curl -fsS https://demo.thetraincraft.com/api/20220120/GetDepartureBoard/SVG/2027-01-07/16.json
```

- Choose CBG, KGX, SVG, PBO, YRK or LDS, then a date from 2027-01-01 through 2027-01-07 and an hour from 00 through 23 GMT. The path ends in `/{crs}/{YYYY-MM-DD}/{HH}.json`. Each station also has a `/{crs}.json` shortcut for 1 January at 09:00.
- Each response carries `synthetic: true`. Some overnight boards have no departures. On the Cambridge shortcut, compare an on-time service, a delay, a cancellation and an unknown prediction. Missing platforms and predictions carry no implied cancellation.
- This static API models selected fields on a station board. It has no query filters, connections, fares, booking inventory or live feed. The fare planner runs its own separate scenario. Dates and station codes in direct API requests can appear in a host’s access logs.
- For an offline copy run `bun run build:demo` and serve `web/out-demo` locally. Both the UI and the export use [the same generator](../shared/sample-board.ts). The UI calculates results on-device. Opening the JSON link is optional.

## Is Darwin open?

**Yes, the data feeds are open for registration.** Access is authenticated and subject to licence terms. National Rail provides the [public JSON interface documentation](https://realtime.nationalrail.co.uk/LDBWS/docs/documentation.html). Public access to the data says nothing about access to Darwin's source code.

1. Register at the [Rail Data Marketplace](https://raildata.org.uk/), choose the public Live Departure Board JSON product and check its current licence, rate limits and charges. National Rail lists free XML push and specific SOAP allowances on its [Darwin page](https://www.nationalrail.co.uk/developers/darwin-data-feeds/). Do not apply the SOAP quota to JSON.
2. Subscribe under the amended NRE Open Government Licence. Follow attribution, branding and freshness requirements. Keep credentials on the server and outside Git.
3. Test a board for CBG filtered to KGX. Show when data was generated and distinguish delayed, cancelled, unknown and unavailable services. Keep the external board as a fallback when the feed fails.

## Can an app connect directly?

| Task | Preferred approach for each independent host |
| --- | --- |
| Station search and demo boards | Bundle the public directory and synthetic generator. No account or central service is required. |
| Live information | Use direct access only where the provider permits client access with no embedded shared secret. For authenticated Darwin feeds, consider a scheduled fetcher with credentials held by each host. Publish only permitted, attributed snapshots within the licence's freshness and caching limits. Minimise host logs and keep passenger searches out of the fetcher. |
| Sales and aftercare | Start with a handoff to an authorised retailer. For integrated checkout, agree secure inventory, payment reconciliation, fulfilment and refund handling with that provider. Confirm Lightning support separately. |

A static app can answer many questions locally. It cannot hide a shared API credential or guarantee that a booking was issued.

## Selling tickets

- **Current prototype.** Open National Rail's public passenger pages with a chosen route. No partner relationship, sales commission, payment collection or ticket issuing is assumed.
- **Partner route.** [Trainline Partner Solutions Global API](https://tps.thetrainline.com/our-products/global-api/) offers inventory, booking, changes and refunds. [Affiliate and white-label programmes](https://www.thetrainline.com/about-us/partnerships) are separate options. Confirm onboarding, permitted uses, merchant of record, support responsibilities, costs and accreditation coverage before building checkout.
- **Independent route.** Review [RDG third-party licences](https://www.raildeliverygroup.com/our-services/retail-commercial/how-to-become-a-retailer/third-party-licences.html) and [accredited ticket issuing systems](https://www.raildeliverygroup.com/our-services/fares-and-ticketing/rdg-accreditation.html). Agree the scope of accreditation for the chosen system and channels, including reservations, fulfilment, refunds and settlement.
- **Important constraint.** [National Rail's Online Journey Planner licence guidance](https://www.nationalrail.co.uk/developers/online-journey-planner-data-feeds/) prohibits using its RTJP web service alongside website ticket retailing. Opening the public passenger page is a different operation. For integrated sales, obtain a planner licensed for that use or build one from appropriately licensed inputs.

## Station database provenance

The [published index](../shared/data/stations.json) contains the stationName and crsCode columns from [davwheat/uk-railway-stations at c7e9e73](https://github.com/davwheat/uk-railway-stations/blob/c7e9e736aeb443fc0102ea2c3732102e4b570fe6/stations.csv), keyed by CRS. Credit also goes to [Trainline EU and its sources](https://github.com/trainline-eu/stations#licence) including OpenStreetMap contributors, SNCF OpenData, GeoNames, Digitraffic.fi, OpenTransportData.swiss and admin.ch. This derivative database is available under [ODbL 1.0](../shared/data/ODbL.txt). Its presence in the directory does not guarantee a station has a current service.

## How a ticket sale would work

[Trainline describes its agency model](https://www.thetrainline.com/terms/information-about-services-and-search-ranking). The passenger books through Trainline, which acts on behalf of the operator and earns commission. The accredited system [submits sales for industry settlement](https://www.raildeliverygroup.com/our-services/fares-and-ticketing/rdg-accreditation/accreditation-guidance.html). A journey spanning several operators does not require a second retail purchase from each one.

**Our preferred first investigation** is one accredited provider that can handle inventory, fulfilment and aftersales for the products it covers. That could mean zero direct integrations with individual train companies. Establish which party is the authorised retailer, who collects the money, whether the agreement allows a Lightning-only checkout and how to fund refunds and settle in GBP. No such agreement is in place.

For an independent retailer, consult the September 2026 Third Party Investor Licence template linked on [RDG's licence page](https://www.raildeliverygroup.com/our-services/retail-commercial/how-to-become-a-retailer/third-party-licences.html).

- **Website payment provisions, paragraphs 17.1 and 18.1** leave the payment options to the agent and also require a recognised secure method. The template gives no explicit approval for Lightning. Before building a live checkout, confirm whether a retailer will accept Lightning only, how long the fare can be held and who covers a late payment or failed issue.
- **Schedule 1** lists 23 operators under one agency arrangement. RDG says the list can change. Confirm current membership, product exclusions and retail channels. The 14 sites being consolidated by GBR are a different count.
- **Settlement of Revenues, paragraphs 13.2–13.8 and 13.12**, describes interim collections normally totalling 70% of a historical settlement amount, split across the scheduled interim payments. Rail Settlement Plan reconciles cleared sales less accepted refunds and the agent's fee, plus applicable service and fulfilment charges. Prior interim payments reduce the balance. RSP collects the amounts due by Direct Debit from the retailer's UK sterling bank account. Use the signed agreement for actual dates and amounts.
- **[Security before a pilot](https://www.raildeliverygroup.com/our-services/retail-commercial/how-to-become-a-retailer/settlement-and-bonding.html)** includes a mandate and a bond, guarantee or equivalent security. RDG says security typically represents six to eight weeks of sales.

Passenger payment and industry settlement are separate. The public terms do not establish that a Bitcoin-only checkout would be accepted. The [offline simulation](../shared/checkout.ts) has no real invoice, exchange rate or authority to issue tickets. Payment confirmation starts the fulfilment step. Late settlement or fulfilment failure leads to refund review.

## Why Lightning at launch

TrainCraft plans to accept Bitcoin only, over the [Lightning Network](https://lightning.network/). Passengers could pay the retailer peer to peer from their wallets. That lets us launch without a card processor, a card merchant account or a form that collects card details. This is our design choice, separate from the GBR tender.

Online card processing can cost roughly **1–3% plus a fixed fee** per payment. These published examples illustrate the range. Actual rates vary by card and merchant agreement.

| Published UK online rate | Percentage and fixed fee | Cost on a £50 fare |
| --- | --- | --- |
| [Stripe, standard UK card](https://stripe.com/gb/pricing) | 1.5% + 20p | 95p |
| [Square, UK card](https://squareup.com/gb/en/pricing) | 1.4% + 25p | 95p |
| [Square, non-UK card](https://squareup.com/gb/en/pricing) | 2.5% + 25p | £1.50 |

Lightning avoids the card processing fee. We still need to account for routing fees, receiving liquidity, infrastructure, conversion to sterling and refunds before estimating savings. Rail settlement remains separate. The [checkout feature](https://github.com/BenGWeeks/traincraft/issues/33) uses simulated payments only.
