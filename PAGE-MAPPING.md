# PAGE-MAPPING.md — source pages → new site

Root (en-US) paths shown. Every page also has a locale-prefixed path (`/en-gb/…`, `/ar-ae/…` etc.) that is built only when that locale is approved (see ARCHITECTURE.md §4).

| # | Source URL | New page | Page id | Template | Conversion goal |
|---|---|---|---|---|---|
| 1 | `/index.html` | `/` | `home` | Story (8 scenes) | Book a Discovery Call |
| 2 | `/capabilities.html` | `/capabilities/` | `capabilities` | Hub | Pick a track → call |
| 3 | `/capabilities/creative.html` | `/capabilities/creative/` | `cap-creative` | Landing | Call / pilot |
| 4 | `/capabilities/digital.html` | `/capabilities/digital/` | `cap-digital` | Landing | Call / pilot |
| 5 | `/capabilities/strategy.html` | `/capabilities/strategy/` | `cap-strategy` | Landing | Call / pilot |
| 6 | `/capabilities/interactive.html` | `/capabilities/interactive/` | `cap-interactive` | Landing | Scoping call |
| 7 | `/capabilities/automation.html` | `/capabilities/automation/` | `cap-automation` | Landing | Scoping call |
| 8 | `/capabilities/remau.html` | `/capabilities/remau/` | `cap-remau` | Landing | Scoping call |
| 9 | `/solutions.html` | `/solutions/` | `solutions` | Hub | Pick outcome → call |
| 10 | `/solutions/internal-communications.html` | `/solutions/internal-communications/` | `sol-internal` | Landing | Call |
| 11 | `/solutions/external-communications.html` | `/solutions/external-communications/` | `sol-external` | Landing | Call |
| 12 | `/solutions/growth-marketing.html` | `/solutions/growth-and-marketing/` | `sol-growth` | Landing | Call |
| 13 | `/solutions/business-operations.html` | `/solutions/business-operations/` | `sol-operations` | Landing | Scoping call |
| 14 | `/industries.html` | `/industries/` | `industries` | Hub | Pick sector → call |
| 15 | `/industries/real-estate.html` | `/industries/real-estate/` | `ind-real-estate` | Landing | Call |
| 16 | `/industries/professional.html` | `/industries/professional-services/` | `ind-professional` | Landing | Call |
| 17 | `/industries/retail.html` | `/industries/retail-ecommerce/` | `ind-retail` | Landing | Call |
| 18 | `/industries/technology.html` | `/industries/technology-startups/` | `ind-technology` | Landing | Call |
| 19 | `/gc3.html` | `/gc3/` | `gc3` | Commercial | Call |
| 20 | `/how-it-works.html` | `/how-it-works/` | `how` | Commercial | Call |
| 21 | `/pricing.html` | `/pricing/` | `pricing` | Commercial | Pilot / call |
| 21a | `/pricing.html#pilot` | `/pricing/pilot-sprint/` | `pilot` | Commercial | Start pilot |
| 21b | `/pricing.html#calculator` | `/pricing/credit-calculator/` | `calculator` | Tool | Estimate → call |
| 21c | `/solutions.html#scoping` ("Scoping a pod") | `/pricing/custom-pod/` | `custom-pod` | Commercial + form | Custom pod enquiry |
| 21d | `/pricing.html#terms` | `/pricing/#terms` (kept as section) | — | — | — |
| 22 | `/why-quantocos.html` | `/why-quantocos/` | `why` | Commercial | Call |
| 23 | `/company.html` | `/company/` | `about` | Corporate | Call |
| 23a | `/company.html#structure` | `/company/structure/` | `structure` | Corporate | Contact |
| 23b | `/company.html#guilds` + FAQ/terms quality facts | `/trust/` | `trust` | Corporate | Call |
| 23c | Terms (AI, data, IP, NDA, DPA) + privacy (security) + FAQ legal | `/trust/security/` | `security` | Corporate | Request contract pack |
| 24 | `/resources.html` | `/resources/` | `resources` | Library | Brief → call |
| 25 | `/insights.html` | `/insights/` | `insights` | Article list | Call |
| 26 | `/faq.html` | `/faq/` | `faq` | FAQ | Call |
| 27 | `/contact.html` | `/contact/` | `contact` | Form | Send brief |
| 28 | `/talk-to-an-expert.html` | `/book-a-discovery-call/` | `book` | Form | Request session |
| 29 | `/privacy.html` | `/legal/privacy/` | `privacy` | Legal (verbatim) | — |
| 30 | `/terms.html` | `/legal/terms/` | `terms` | Legal (verbatim) | — |
| — | (none) | `/404.html` | `404` | Utility | Return to nav |

## Redirects to configure at the host (when this replaces the live site)

```
/index.html                         → /
/capabilities.html                  → /capabilities/
/capabilities/{track}.html          → /capabilities/{track}/
/solutions.html                     → /solutions/
/solutions/growth-marketing.html    → /solutions/growth-and-marketing/
/solutions/{other}.html             → /solutions/{other}/
/industries.html                    → /industries/
/industries/professional.html       → /industries/professional-services/
/industries/retail.html             → /industries/retail-ecommerce/
/industries/technology.html         → /industries/technology-startups/
/industries/real-estate.html        → /industries/real-estate/
/gc3.html → /gc3/   /how-it-works.html → /how-it-works/   /pricing.html → /pricing/
/why-quantocos.html → /why-quantocos/   /company.html → /company/
/resources.html → /resources/   /insights.html → /insights/   /faq.html → /faq/
/contact.html → /contact/   /talk-to-an-expert.html → /book-a-discovery-call/
/privacy.html → /legal/privacy/   /terms.html → /legal/terms/
# Retired paths listed only in llms.txt
/products.html → /pricing/   /compare.html → /why-quantocos/
/contracts.html → /legal/terms/   /onboarding.html → /how-it-works/
```

A machine-readable copy lives in `src/data/redirects.ts` and is emitted to `dist/_redirects` (Netlify/Cloudflare format) at build time. Nothing is deployed.

## Internal relationships kept from the source
- Each capability page → "Back to all six tracks" + "Next: Plans and pricing".
- Each solution page → "Back to all solutions" + "Next: Plans and pricing".
- Industry pages → their source "Next" target (Real estate → REMAU; Professional → External comms; Retail → Growth & marketing; Technology → Interactive).
- Every landing page ends with the source's own closing CTA copy.
