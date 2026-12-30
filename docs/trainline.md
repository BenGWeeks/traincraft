# Trainline comparison for Great Britain

Reviewed 30 December 2026 using Trainline’s public website and help pages. We did not place a booking. This comparison covers domestic rail. Coaches, international travel and business accounts are outside the first milestone.

TrainCraft has an [interactive web demo](https://demo.thetraincraft.com) with six sample stations, fictional fares and a pre-payment review, [station search in the app](../app/App.tsx), a link to National Rail departures and an [offline checkout simulation](../shared/checkout.ts). The last column describes proposed work. Pick [one open feature](https://github.com/BenGWeeks/traincraft/issues?q=is%3Aissue%20is%3Aopen%20label%3Afeature) and test the passenger outcome.

## Website

| Passenger goal | What Trainline offers | What to test in TrainCraft |
| --- | --- | --- |
| Plan a trip | [Search](https://www.thetrainline.com/) by city or station, single, return or open return, passengers and Railcards. | Choose two stations by keyboard or screen reader. Preserve the passenger mix when changing dates. |
| Compare options | [Journey Planner](https://www.thetrainline.com/journey-planner) shows times, changes, class, prices and ticket conditions. | Compare a direct train with a cheaper connection. Show whether each fare allows a later train. |
| Find a cheaper combination | [Split tickets](https://www.thetrainline.com/trains/great-britain/split-tickets) can cover one train with several tickets. | Compare the total with a through fare. Reject a split where the service must stop but passes through. |
| Commute regularly | [Season tickets](https://www.thetrainline.com/season-tickets) include flexible options. | Compare daily fares with season products for the passenger’s actual travel days. |
| Book when sales open | [Ticket Alert](https://www.thetrainline.com/ticketalert) emails passengers when a single journey goes on sale. | Distinguish “sales haven’t opened” from “sold out”. Test a single notification and unsubscribe. |
| Check the service | [Live boards](https://www.thetrainline.com/live) offer arrivals and departures with an optional second station. | Show scheduled and expected times, cancellations and the age of the last update. |
| Review and buy | [Seat reservations](https://support.thetrainline.com/hc/en-gb/articles/5170461620383-Can-I-reserve-a-seat) depend on the train and ticket. [Fees](https://support.thetrainline.com/hc/en-gb/articles/5186714306591-Fees) can affect the total. | Separate preferences from confirmed seats. Show the full cost and delivery options before payment. |
| Collect a ticket | [Ticket delivery](https://support.thetrainline.com/hc/en-gb/articles/5178631890719-What-are-digital-tickets) varies by route and includes digital tickets and station collection. | Give collection instructions or retrieve an issued ticket. Handle payment success followed by failed issuance. |
| Change plans | [Manage a booking](https://support.thetrainline.com/hc/en-gb/articles/5118073689247-Refunding-a-UK-Train-Ticket) through an account or confirmation email. | Show change and refund eligibility, fees and status separately for each part of a split booking. |
| Claim after a delay | [Compensation](https://support.thetrainline.com/hc/en-gb/articles/5170397531807-My-UK-train-was-delayed-Can-I-claim-compensation) goes through the train company. | Direct a delayed passenger to the relevant operator. Give someone who abandoned a cancelled journey the refund route. |

## App differences

Trainline’s [emailed PDF etickets](https://www.thetrainline.com/information/digital-tickets) work outside its app. Its Mobile Tickets require activation inside the app. The [app](https://www.thetrainline.com/information/apps) also supports offline access to downloaded tickets, tracking stops and disruption alerts. For TrainCraft, test an offline journey and explain any app requirement before purchase.

## Delivery limits

Use synthetic journeys and clearly labelled examples until [data licences and retail agreements](data.md) cover the relevant service. TrainCraft plans to accept Bitcoin over Lightning initially. No live sales, reservations or refunds are enabled. Split tickets, season comparisons and release alerts are proposals from this review. See the [public GBR requirements](brief.md) for the separate procurement scope.
