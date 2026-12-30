# TrainCraft documentation

[Feature backlog](backlog.md) · [Trainline comparison](trainline.md) · [What the tender asks for](brief.md) · [Rail data and ticket sales](data.md)

## Technical solution

[Read the illustrated technical guide (PDF)](TECHNICAL_SOLUTION_DOCUMENT.pdf) · [AsciiDoc source](TECHNICAL_SOLUTION_DOCUMENT.adoc) · [Interactive demo](https://demo.thetraincraft.com)

| Topic | Chapters |
| --- | --- |
| Architecture | [Solution design](SOLUTION_DESIGN.adoc) · [Data model](DATA_MODEL.adoc) · [Security and privacy](SECURITY.adoc) |
| Build and run | [Installation](INSTALLATION.adoc) · [Testing](TESTING.adoc) · [Deployment](DEPLOYMENT.adoc) |
| Help | [FAQs](FAQS.adoc) · [Glossary](TERMS.adoc) · [Troubleshooting](TROUBLESHOOTING.adoc) |

Run `docs/generate-docs.sh` from the repository root with Asciidoctor PDF 2.3.24 installed. The script uses the checked-in theme, screenshots and illustrations. If you edit the retail diagram, refresh it with `dot -Tpng -Gdpi=190 docs/images/retail.dot -o docs/images/retail.png` before building. Commit the updated PDF alongside the source.

## Great British Railways Online Retail

Start with the [amended scope](sources/120045-2026.md#core-scope-of-delivery) and [Phase 1 passenger features](sources/120045-2026.md#phasing). DfT Operator Limited published these procurement notices on Find a Tender. The public records cover a proposed contract. They contain no signed award.

| Published | Read on GitHub | Find a Tender | Original Cabinet Office data |
| --- | --- | --- | --- |
| 1 December 2025 | [Preliminary market engagement](sources/078591-2025.md) | [UK2 078591-2025](https://www.find-tender.service.gov.uk/Notice/078591-2025) | [UK2 JSON](sources/ocds-h6vhtk-05ec30.json) |
| 4 December 2026 | [Original tender](sources/115137-2026.md) | [UK4 115137-2026](https://www.find-tender.service.gov.uk/Notice/115137-2026) | [UK4 JSON, first release](sources/ocds-h6vhtk-07cb40.json) |
| 17 December 2026 | [Amended tender](sources/120045-2026.md) | [UK4 120045-2026](https://www.find-tender.service.gov.uk/Notice/120045-2026) | [UK4 JSON, second release](sources/ocds-h6vhtk-07cb40.json) |

The Markdown copies reproduce the public descriptions and engagement or procedure text. The unmodified JSON packages preserve every published field in each release. The full supplier pack and earlier Memorandum of Information require confidentiality agreements and are excluded.

Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Retrieved 30 December 2026.
