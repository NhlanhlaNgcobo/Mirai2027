---
name: prospect-audit-proposal
description: Find businesses in an industry + location whose websites underperform, audit each one technically and from a visitor's standpoint, build an HTML mock-up in their own brand, score conversion out of 100, and produce a PDF audit plus a Word proposal priced off the MiraiStack model. Use whenever the user names an industry and a location ("find 10 plumbers in Cape Town"), supplies a prospect list or a single URL to audit, or asks for a website audit, revamp mock-up, conversion score, or client proposal.
---

# Prospect → Audit → Proposal

Eight stages. Stages 2–8 are a deterministic Node pipeline; **stage 1 and the written
judgement are yours.** Do not attempt to script stage 1, and do not let the pipeline's
defaults stand in for copy that should be written.

## STOP FOR IMAGE ASSETS — standing rule

**Run in two phases. Never build deliverables before asking for imagery.**

```bash
node src/cli.js research prospects.csv     # phase 1 — then STOP
#   ... report findings, say you are ready for image assets, WAIT ...
node src/cli.js finish   prospects.csv     # phase 2 — after the user confirms
```

`research` crawls, scores, screenshots and caches to `.research.json`, creates
the `assets/prospects/<slug>/` folders, and writes `ASSET-REQUEST.md` naming the
shots wanted per prospect. `finish` reuses that cache — **1 second instead of
81** — so imagery arriving costs nothing.

This exists because the first Umhlanga run built all eleven prospects, then the
imagery arrived, forcing a full rebuild of every mock-up, PDF and DOCX. Report
the research findings to the user, say plainly that you are ready for image
assets, and wait for confirmation before running `finish`.

`build` does both phases at once — only when imagery is already in place.
`audit <url>` scores without writing files.

Produces, in `output/<slug>/`: `audit.json`, `.research.json`, `screenshots/`,
`images/`, `mockup.html`, `audit-report.html`, `<slug>-website-audit.pdf`,
`<slug>-website-proposal.docx`.

## Built for conversion — standing rule

Every mock-up and proposal is optimised for conversion and performance by
default. The whole pitch is that their current site does not convert; a mock-up
that is merely prettier argues against us.

Already enforced in `mockup.js` — do not remove:

- CTA in the sticky header and above the fold; **sticky Call / WhatsApp / Book
  bar on mobile** at every scroll position
- three-field form, no invasive fields; click-to-call, WhatsApp and directions
  as first-class actions
- `data-goal` on every conversion action (`cta_click`, `call_click`,
  `whatsapp_click`, `form_submit`) so the GA4 goals the proposal sells are
  visibly wired
- `LocalBusiness` / `Restaurant` JSON-LD with `acceptsReservations`
- hero preloaded with `fetchpriority="high"`, gallery lazy-loaded, meta
  description and Open Graph tags present
- skip link, visible focus rings, `prefers-reduced-motion` honoured
- **whole page under ~1 MB** (currently ~540 KB) — we bill these prospects to
  fix page weight

In `proposal.js`, the **"What the change is worth"** table states today-vs-after
for the conversion path, mobile access, findability and measurement. It quotes
**no invented traffic or revenue figures** — these prospects have no analytics,
so any number would be fabricated and would undermine everything around it.
Benchmarks are named as benchmarks.

---

## Hero treatment — never overlay type on a photograph

The hero is an **editorial split**, not a photo with a scrim over it. One rule
governs the right column: it holds **either the photograph or the enquiry form,
never a photograph with type on top**.

- **Photo available → `.hero-media`.** The image occupies its own column at full
  fidelity and bleeds to the viewport edge. Copy sits on the kit's paper
  (`background` token) at left. **No overlay of any kind.**
- **No photo → `.hero.panel`.** The form takes the right column against a flat
  ground tinted from the firm's own colour, `darken(mix(accent, ink, .45), .55)`
  — aubergine for a purple brand, oxblood for red, olive for gold.

**Why:** the previous treatment washed a 95%-opacity scrim across a full-bleed
photograph. For a restaurant that inverts the whole argument — the food *is* the
product and it was being buried to make room for type — and it produced an
identical silhouette for all 21 prospects. Deriving the panel ground by darkening
the ink token had the same flattening effect: every firm got `#131313`.

## Avoid the generated-page tells

The `frontend-design` skill lists the traits that make a page read as machine-made.
Four were present and have been removed. **Do not reintroduce them:**

| Tell | Instead |
|---|---|
| Tracked-out ALL-CAPS eyebrow above every heading | Sentence case, no tracking, a 2px brand rule at left |
| Meta strings joined with middle dots (`A · B · C`) | Ordinary sentence punctuation |
| `→` appended to link and button text | The link text alone |
| Gradient washes as decoration; tinted near-black for black | Flat grounds derived from the brand |

`scratchpad/sloptest.js` audits every mock-up for these. Current state: **0 tells
across 21 mock-ups, 21 distinct accents, 21 distinct grounds, 11 heading fonts.**

Numbered markers (01/02/03) are kept **only** in the process section, because that
content genuinely is a sequence.

## Brand fidelity — standing rule

A revamp mock-up must look like **that business**, improved. Not a template with
their name typed in. `src/lib/brand.js` enforces this:

- **The logo is downloaded, never hotlinked.** Referencing it on the prospect's
  own server breaks when the file is emailed, opened offline, or the host blocks
  hotlinking — and it can never load for a prospect whose hosting is suspended.
- **A `logo.*` in the asset folder always wins.** Auto-detection cannot be made
  reliable: it once chose a decorative rainbow stripe named
  `Steak-and-Ale-Original.png`. Ask for the real logo with the imagery.
- **Accent colour is ranked by corroboration, not source order.** A hue found in
  the button background *and* the link colour *and* the page styles beats a
  single averaged bucket from a logo. Steak & Ale's true green `#76ae26`
  appeared in six signals while its logo averaged to a murky `#646103`.
- **Framework defaults are blocklisted** — `#0c71c3` (Divi), `#116dff` (Wix),
  `#0000ee` (browser default link), Bootstrap and Elementor palettes. These
  outranked real brands before the filter existed.
- **A mono or multi-colour logo yields no accent, deliberately.** A white
  wordmark on a dark header carries no colour *by design*; averaging a rainbow
  produces mud.
- **Never invent a stock blue.** Where no brand colour exists the page goes
  monochrome on the brand's own darkest neutral. Injecting an accent is exactly
  what makes a mock-up look machine-generated.

## Design research before the mock-up — standing rule

Before designing, research the sector: find roughly the **top 10 websites in
that industry** and study their UI/UX — what sits above the fold, how the
primary action is handled, typography, imagery, text density. Then research the
business itself through its **social media** (Facebook, Instagram, LinkedIn) for
brand assets, real photography, tone and personality; the social presence is
often richer and more current than the site being audited.

Feed the result into `content.design` in the content pack, which drives real
differentiation rather than one template everywhere:

```json
"design": {
  "heroStyle": "photo | split | plain",
  "fontHeading": "'Fraunces',Georgia,serif",
  "fontBody": "'Inter',system-ui,sans-serif",
  "googleFonts": "https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&display=swap",
  "radius": "4px",
  "headingWeight": 700,
  "headingTracking": "-.01em"
}
```

A law firm and a steakhouse should not share a hero treatment, a typeface or a
corner radius. Industry convention gives credibility; the business's own brand
gives personality — a mock-up needs both.

## Stage 1 — Discovery (yours)

The user gives an industry and a location. Produce a reviewable `prospects.csv`,
then **show the 10 and get approval before auditing.** Auditing is ~45s each;
auditing the wrong ten wastes the run and the user's goodwill.

**How to search.** Run several query shapes, because each surfaces a different tier
of business:

- `"<industry> <city>"` and `"<industry> near <suburb>"`
- `"<industry> <city>" site:co.za`
- directory sources — Yellow Pages SA, Brabys, Snupit, Google Business listings
- `"<industry> <city>" -site:facebook.com -site:linkedin.com` to surface owned domains

**Qualify before adding a row.** A good prospect has a website that is *weak but
real*. Prefer:

- a live site that looks dated, template-built, or single-page
- no visible phone/email, or an obviously broken enquiry path
- a Facebook page ranking above their own website
- 5–50 staff — big enough to afford it, small enough to decide quickly

Skip: no website at all (different pitch entirely), an obviously recent professional
rebuild, national chains, and anything already on a MiraiStack-built site.

**LinkedIn.** Resolve the company page URL by search and read what is publicly
indexed — headcount, sectors served, awards, recent posts. **Never scrape LinkedIn**;
it blocks automated traffic and it is against their terms. The value is the *gap*:
credentials on LinkedIn that are missing from the website is the single strongest
line in the proposal ("All of this is on your LinkedIn, none of it is on your site").

**Name the decision-maker.** Research is not finished until you know **who to
send the proposal to** — a person, their role, and the best route to them. A
proposal addressed to `info@` reaches a shared inbox nobody owns; in a small
business the owner or founding partner signs personally. Sources: the site's
About/Team page, the LinkedIn company page and its people, director listings,
public WHOIS, and the social accounts. Prefer owner / founder / managing partner
/ practice manager over a marketing address. If nobody can be identified, say so
explicitly — that prospect needs a phone call before a document.

`business.contactName` and `contactRole` flow into the proposal's "Prepared for"
line, so a named contact changes the deliverable, not just the call list.

Write `prospects.csv` with columns:
`name,website,location,sector,phone,email,linkedin,contact_name,contact_role,contact_route,notes,content`

Then: `node src/cli.js batch prospects.csv`. It prints a worst-score-first summary —
that ranking is your call list, because the worst site is the easiest sale.

---

## Stages 2–6 — Automated

| Stage | What it does |
|---|---|
| 2 | Raw fetch + Playwright render. Verifies form endpoints, measures real transfer sizes, detects JS-injected analytics. |
| 3 | Desktop + mobile screenshots, fold and full page. Dismisses cookie banners; scrolls to trigger reveal animations first. |
| 4 | HTML mock-up using their extracted logo, colours and detected services. |
| 5 | Health score /100 + issues ranked by severity, then points lost, then effort. |
| 6 | Conversion score /100 across six weighted categories. |

**The scoring rubric** (`src/lib/scoring.js`) is one rule table driving all three
outputs. Categories: Contact & conversion path 25 · Clarity & value proposition 20 ·
Proof & credibility 15 · Findability 15 · Speed & mobile 15 · Measurement 10.

Every rule returns `evidence` — a verifiable string from the crawl. **If you cannot
show it, do not claim it.** When adding a rule, add its `OK_LABELS` and `FIX_LABELS`
entries too, or the "doing right" list and the recommendations will read as mangled
negations.

---

## The content pack — where you add value

Without `--content`, output is accurate but generic. With it, it reads like the
Montso proposal. Copy `templates/content.example.json` and fill in:

- `headline` / `subhead` — name the **outcome and the buyer**, never a slogan.
  The engine flags vague taglines as a defect; do not commit the same error in the fix.
- `services[]` — real names with a plain-language outcome line each
- `narrative.visitorExperience[]` — what you *saw* in the screenshots. Open them.
- `narrative.summary[]` — lead with the damage, in plain language
- `faqs[]` — the objections that stop people enquiring (cost, timeline, process)

**Never invent proof.** `proofPoints`, `testimonial`, `award` and `caseStudies` go in
only when the client has confirmed them or they are publicly verifiable. A fabricated
statistic in a document that goes to a prospect is unrecoverable.

Read the screenshots before writing the narrative. The most persuasive lines in an
audit come from looking, not from the crawl — "Mobile, first screen: only the logo
is visible" is an argument no metric makes.

---

## Stage 7 — Audit PDF

`src/lib/report.js` → print-ready A4 HTML → Playwright PDF. Sections: Summary ·
The current site · Issues found · Proposed redesign · What changes · What you are
missing out on · Scope & timeline · Next steps. Edit the HTML template, not the PDF.

## Stage 8 — Word proposal

`src/lib/proposal.js`, priced by `src/lib/pricing.js` from
`config/miraistack-pricing.json`.

The pipeline computes **both** quotes every time: the nearest MiraiStack package plus
itemised add-ons, and the scope the audit actually justifies (priced off MiraiStack's
own add-on rates so the two stay consistent). If the custom scope exceeds the package
by ≥35% **and** ≥R1,200, the proposal escalates to a two-column comparison.

**Expect escalation to be the common case.** An audit-led revamp — 8–10 pages, copy,
SEO, analytics, five weeks — is real agency work; MiraiStack's packages top out at
R2,499 and are scoped for a straightforward build. The comparison is the honest
resolution: package as entry point, full scope as what the findings justify, with the
R8,000–R25,000 agency benchmark from the pricing PDF making the larger number
reasonable. Tune the trigger via `ESCALATE_RATIO` / `ESCALATE_ABS` in `pricing.js`.

If the user updates their pricing, edit `config/miraistack-pricing.json` — never
hardcode a figure in `proposal.js`.

---

## Authoring a design kit when none is supplied

`assets/prospects/<slug>/design-kit.json` normally comes from the user. When it
does not, author one — `assets/prospects/_generate-durban-kits.js` is a worked
example for ten professional-services firms. Rules:

- **Derive the palette from the firm's own extracted brand colour**, never
  invent one. Darken for contrast only; preserve the hue. Every primary must
  clear 4.5:1 against white, and the kit records the measured ratio.
- **Never fabricate a logo or photography for a real business.** Where no logo
  exists the mock-up falls back to a text wordmark and the kit says so
  (`approval_status: missing_request_from_owner`). A generated photograph
  presented as a firm's premises misrepresents them.
- **Set `assets.images: []` to get a typographic `panel` hero** — a solid brand
  band with no imagery. For professional services this is the stronger design
  anyway, and it removes any need to invent premises photography.
- **Populate `do_not_publish_without_verification`** — fees, admissions,
  registrations, B-BBEE levels, reviews, years-in-practice. The adapter strips
  anything matching before it reaches a page.

## A resolving URL is not a website

Three checks exist because the best prospects break naive crawling. Each one
produces a stronger sales opening than any conversion metric:

- **`detectPlaceholder`** (scoring.js) catches empty webroots (`Index of /`),
  suspended hosting, unclaimed platform domains, parked domains and
  coming-soon pages. When it fires, the conversion score is forced to **0** and
  the grade becomes "No website published" — otherwise an Apache directory
  listing scores 13/20 for clarity because it has a three-word `<h1>`.
- **`certInfo` + the `ssl-valid` rule** (crawl.js) inspect the certificate
  without validating it, so an expired or mismatched cert is a critical finding
  with the expiry date and issuer as evidence instead of a crash. TLS failures
  fall back to an unverified fetch so the rest of the audit still runs.
- **The bare-domain check** (crawl.js `domainIssue`) catches an apex domain that
  redirects to an error stub while the real site sits elsewhere. It re-points
  the audit at the real site and reports the misconfiguration as critical. Without
  it the audit describes the error page and wrongly concludes the business has no
  website — a claim you must never put in front of a prospect.

- **`detectCompromise`** (scoring.js) catches a hijacked or re-registered
  domain. One Durban attorney's domain returned 232 pages of Indonesian
  gambling spam and scored 55/100 — it would have received a proposal about
  improving its conversion rate. Score is forced to zero and the finding is
  framed as security, not marketing. Pull that prospect for a phone call.
- **`isPlaceholderPhone`** (scoring.js) catches template demo numbers. One firm
  publishes `tel:8 800 123 45 67`, the stock number shipped with its WordPress
  theme, so every click-to-call on their site reaches nothing. It is reported as
  a critical finding AND stripped from `business.phone`, so it can never render
  in a mock-up as though it were the client's. `finish` re-applies the filter to
  cached data, because a cache written before the filter existed still carries
  the bad value.

**Always sanity-check a 0/100 or a "no website" verdict against the live URL in a
browser before sending anything.**

## Sector shapes the output

`sectorOf()` in pricing.js classifies hospitality / health / trades / legal /
retail from the business sector, name and page copy. It drives three things:

- `SECTOR_PAGES` — a restaurant gets Menu, Book a table, Gallery, Find us, not
  "Work / Case studies"
- `sectorOpportunities()` in report.js — menu-as-PDF, no online booking, missing
  opening hours, delivery links
- `VOCAB` in mockup.js — nav labels, hero card fields and form copy. A restaurant
  mock-up says "Book a table / Date & time / Number of guests", never
  "Request a callback / What do you need?"

Add a sector by extending all three. Getting the nouns wrong is the fastest way
to make a mock-up look machine-generated.

## Prospect imagery

Drop images in `assets/prospects/<slug>/`, where `<slug>` matches the output
folder name. Convention: one `hero-*.png` plus supporting images. `src/lib/assets.js`
discovers them automatically — no flag needed. `--no-images` skips them.

- **They are optimised, not copied.** Source files are ~2.5 MB PNGs; `stage()`
  resizes and re-encodes to JPEG into `output/<slug>/images/`, taking a 10.2 MB
  set down to ~516 KB. This is not fussiness: handing a client a 10 MB mock-up
  while the audit beside it criticises their page weight would be noticed, and
  they would be right.
- **Alt text comes from `manifest.json`.** The `Scene:` clause of each
  generation prompt becomes the alt attribute — appropriate, since missing alt
  text is one of the defects we charge to fix.
- **Disclosure is mandatory and automatic.** These are concept images, not
  photographs of the client's food or premises. `assets.DISCLOSURE` appears
  under the hero, under the gallery, and in a callout on the audit PDF's
  redesign page. **Never remove it.** Letting a prospect believe we photographed
  their restaurant is a misrepresentation in a document that goes to a business,
  and it collapses the moment they look closely at a dish they do not serve.

The hero image switches the mock-up to a dark scrim treatment with light type
(`.hero.shot`). Hero colours run through `--hero-ink` / `--hero-body` /
`--hero-muted` / `--hero-line` so the same markup works with or without a photo
— set a colour directly and the image hero will render dark text on a dark
photograph.

## Content packs can supply brand

When there is nothing to extract — a parked domain has no logo and no colours —
set `brand: { colors: [{hex, weight}], logoUrl, wordmark }` in the content pack.
Without it the mock-up defaults to a generic blue. See
`content/little-havana.json` for a worked example of a greenfield build.

## Gotchas that cost time

- **Windows encoding.** Do not round-trip source files through PowerShell
  `Get-Content | Set-Content` — PS 5.1 reads as ANSI and writes UTF-8, double-encoding
  every non-ASCII character. Use the Edit/Write tools, or Node.
- **`innerText` hides content.** Sites that fade content in on scroll expose only
  ~180 of 1,000 words to `innerText`. The crawler scrolls the page and reads
  `textContent`; the visible/total gap is itself a reportable finding.
- **Service names hide in `h5`.** Template themes mark services as `h5` or as
  accordion triggers, not `h2`. `detectServices` checks panel titles and h2–h5.
- **Logo detection.** Reject anything under `/clients/`, `/partners/` — a naive
  `[class*="logo"]` match grabs a customer's logo off the carousel and brands the
  mock-up with it. Falls back to a text wordmark.
- **Page weight.** Dedupe responses by URL; a ranged background video otherwise
  sums to hundreds of MB. Media is counted separately from page weight.
- **Screenshots must never kill a prospect.** A full-page capture of a very
  heavy site times out; `shoot()` in shots.js degrades fullPage → clipped →
  viewport → fall back to the fold image, and never throws.
- **Restart the batch after editing any library.** Node loads modules once at
  process start, so a running `batch` keeps using the old code and silently
  produces documents from the previous logic.
- **Qualifier scores can differ from the batch.** `_qualify.js` and a full
  `build` share the rubric, so a gap means the crawl differed — usually the
  bare-domain redirect sending one of them to a stub. Trust the build.

## Verifying a change

`montsosolutions.com` is the calibration target — its known defects (`assets/contact.php`
→ 404, `taxid` field, `user-scalable=no`, 920 KB `plugins.js`, single page, no analytics)
are all real and all detected. After changing the crawler or rubric:

```bash
node src/lib/_probe.js montsosolutions.com
```

and confirm those still surface with correct evidence strings.
