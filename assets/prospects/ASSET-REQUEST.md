# Image assets requested

Generated 2026/12/10, 18:14:17 — research is complete for 15 prospects.

Drop images into the folders below, then run the build phase. **Folder names must match exactly** —
they are how imagery is matched to a prospect.

**Include `logo.png` (or `.svg`) — the business's real logo.** A supplied logo always wins over
anything scraped from their site, and it is the single thing that stops a mock-up looking generic.
Auto-detection is unreliable: it once picked a decorative rainbow stripe because the filename looked
plausible. Transparent PNG or SVG preferred; it is copied verbatim, never re-encoded.

Then four images: one `hero-*` (used full-bleed behind the headline, so leave some quiet space)
plus three supporting shots for the gallery. PNG or JPG; these are resized and re-encoded
automatically, so supply the largest you have.

| Folder | Business | Sector | Suggested filenames | Logo | Images |
|---|---|---|---|---|---|
| `a-bassa-and-sons/` | A.Bassa & Sons | generic | `logo.png`<br>`hero-<main-subject>.png`<br>`<detail-1>.png`<br>`<detail-2>.png`<br>`<detail-3>.png` | — | — |
| `habibi-hubbly/` | Habibi Hubbly | generic | `logo.png`<br>`hero-<main-subject>.png`<br>`<detail-1>.png`<br>`<detail-2>.png`<br>`<detail-3>.png` | — | — |
| `namisile-cleaning/` | Namisile Cleaning | trades | `logo.png`<br>`hero-<work-in-progress>.png`<br>`<finished-job>.png`<br>`<team-or-van>.png`<br>`<detail-shot>.png` | — | — |
| `bayside-hotels/` | Bayside Hotels | hospitality | `logo.png`<br>`hero-<signature-dish>.png`<br>`<dish-detail>.png`<br>`<second-dish>.png`<br>`<room-or-table-detail>.png` | — | — |
| `bike-and-bean-on-point/` | Bike & Bean On Point | hospitality | `logo.png`<br>`hero-<signature-dish>.png`<br>`<dish-detail>.png`<br>`<second-dish>.png`<br>`<room-or-table-detail>.png` | — | — |
| `kunene-travel-and-tours/` | Kunene Travel & Tours | hospitality | `logo.png`<br>`hero-<signature-dish>.png`<br>`<dish-detail>.png`<br>`<second-dish>.png`<br>`<room-or-table-detail>.png` | — | — |
| `african-wild-travel/` | African Wild Travel | generic | `logo.png`<br>`hero-<main-subject>.png`<br>`<detail-1>.png`<br>`<detail-2>.png`<br>`<detail-3>.png` | — | — |
| `zulu-safaris/` | Zulu Safaris | retail | `logo.png`<br>`hero-<storefront-or-range>.png`<br>`<product-detail>.png`<br>`<in-store>.png`<br>`<detail-shot>.png` | — | — |
| `isle-of-capri-cruises/` | Isle of Capri Cruises | trades | `logo.png`<br>`hero-<work-in-progress>.png`<br>`<finished-job>.png`<br>`<team-or-van>.png`<br>`<detail-shot>.png` | — | — |
| `saito-sewing-machines/` | Saito Sewing Machines | hospitality | `logo.png`<br>`hero-<signature-dish>.png`<br>`<dish-detail>.png`<br>`<second-dish>.png`<br>`<room-or-table-detail>.png` | — | — |
| `lamphivi-con/` | Lamphivi Con | trades | `logo.png`<br>`hero-<work-in-progress>.png`<br>`<finished-job>.png`<br>`<team-or-van>.png`<br>`<detail-shot>.png` | — | — |
| `diakonia-council-of-churches/` | Diakonia Council of Churches | generic | `logo.png`<br>`hero-<main-subject>.png`<br>`<detail-1>.png`<br>`<detail-2>.png`<br>`<detail-3>.png` | — | — |
| `refugee-social-services/` | Refugee Social Services | retail | `logo.png`<br>`hero-<storefront-or-range>.png`<br>`<product-detail>.png`<br>`<in-store>.png`<br>`<detail-shot>.png` | — | — |
| `project-empower/` | Project Empower | health | `logo.png`<br>`hero-<practice-or-care>.png`<br>`<treatment-detail>.png`<br>`<team-or-room>.png`<br>`<reception-detail>.png` | — | — |
| `cardinal-properties/` | Cardinal Properties | generic | `logo.png`<br>`hero-<main-subject>.png`<br>`<detail-1>.png`<br>`<detail-2>.png`<br>`<detail-3>.png` | — | — |

## When the images are in place

```bash
node src/cli.js finish C:/Users/user/AppData/Local/Temp/claude/s/376445483112/scratchpad/research2b.csv
```

This reuses the cached crawl, so nothing is re-fetched and no score changes.

## A note on provenance

If these are concept or stock images rather than the client's own photographs, record that in
`manifest.json` — the disclosure line that appears in every mock-up and audit PDF is driven from it,
and it must not be removed before a document goes to a prospect.
