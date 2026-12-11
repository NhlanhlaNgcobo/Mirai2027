'use strict';
/**
 * Authors a design-kit.json for each Durban Central professional-services
 * prospect, in the same schema the supplied restaurant kits use so that
 * src/lib/designkit.js consumes them unchanged.
 *
 * Grounding:
 *   - Colour tokens are derived from EACH FIRM'S OWN extracted brand colour
 *     (from the cached crawl), not invented. Where the extracted colour is too
 *     light or too dark to act as a button, it is adjusted for contrast only —
 *     the hue is preserved.
 *   - Typography, IA and conversion strategy come from Sept 2026 sector
 *     research: phone converts better than forms in legal/advisory work, a free
 *     first consultation removes the barrier, practice-area pages act as
 *     landing pages, and credentials plus named practitioners are the trust
 *     signals this sector runs on.
 *   - heroStyle is `panel`, not `photo`: no photography of these firms exists,
 *     and fabricating a boardroom shot for a real business is not acceptable.
 *   - do_not_publish_without_verification is populated for every firm. Fees,
 *     admissions, accreditations and B-BBEE levels must be confirmed by the
 *     owner before any of it goes on a page.
 */

const fs = require('fs');
const path = require('path');

const OUT = __dirname;
const ROOT = path.join(__dirname, '..', '..');

// ---------------------------------------------------------------- colour utils
const hex2rgb = h => { const n = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(n.slice(i, i + 2), 16)); };
const rgb2hex = ([r, g, b]) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const relLum = ([r, g, b]) => { const c = [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const contrast = (a, b) => { const [x, y] = [relLum(hex2rgb(a)), relLum(hex2rgb(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, t) => rgb2hex(hex2rgb(a).map((v, i) => v + (hex2rgb(b)[i] - v) * t));
const darken = (h, t) => mix(h, '#000000', t);

/** Darken a brand hue until white text on it clears 4.5:1. Hue is preserved. */
function toButton(hex) {
  let c = hex;
  for (let i = 0; i < 16 && contrast(c, '#FFFFFF') < 4.5; i++) c = darken(c, 0.08);
  return c.toUpperCase();
}

const FONTS = {
  // Serif authority + clean sans body: the "modern product, century-old
  // institution" formula the sector research describes.
  authority: {
    heading: { family: 'Spectral', fallback: 'Georgia, serif', weights: [500, 600], status: 'proposed' },
    body: { family: 'Inter', fallback: 'Arial, sans-serif', weights: [400, 600], status: 'proposed' },
    radius: 4,
  },
  // Technical / measured — quantity surveying, marine, cost consulting.
  technical: {
    heading: { family: 'IBM Plex Sans', fallback: 'Helvetica, Arial, sans-serif', weights: [600, 700], status: 'proposed' },
    body: { family: 'Inter', fallback: 'Arial, sans-serif', weights: [400, 600], status: 'proposed' },
    radius: 6,
  },
  // Approachable advisory — accounting and business consulting.
  advisory: {
    heading: { family: 'Source Serif 4', fallback: 'Georgia, serif', weights: [500, 600], status: 'proposed' },
    body: { family: 'Inter', fallback: 'Arial, sans-serif', weights: [400, 600], status: 'proposed' },
    radius: 8,
  },
};

const PROSPECTS = [
  {
    slug: 'sbds-construction-cost-consultants', name: 'SBDS Construction Cost Consultants',
    industry: 'Quantity surveying & construction cost consulting', location: 'Durban, KwaZulu-Natal',
    brandHex: '#6DC7BB', type: FONTS.technical,
    hero: 'Construction cost, controlled.', support: 'Independent quantity surveying and cost management for projects across KwaZulu-Natal.',
    cta2: 'See our services',
    nav: ['Services', 'Projects', 'Our people', 'Contact'],
    services: ['Cost planning & estimating', 'Bills of quantities', 'Contract administration', 'Final accounts'],
    signature: 'Project cost-stage tracker',
    findings: ['Lowest score in the pool at 42/100.', 'No analytics, no clickable phone and no published email address.'],
    ownerInputs: ['Named principals and their professional registrations (SACQSP)', 'Reference projects that may be published', 'Current office address and direct phone'],
  },
  {
    slug: 'goodway-and-buck-attorneys', name: 'Goodway & Buck Attorneys',
    industry: 'Attorneys — immigration, Road Accident Fund and family law', location: 'Durban, KwaZulu-Natal',
    brandHex: '#CC0000', type: FONTS.authority,
    hero: 'Immigration, RAF and family law in Durban.', support: 'Refugee documentation, permanent residence, Road Accident Fund claims and family matters.',
    cta2: 'Call the office',
    nav: ['Practice areas', 'Our people', 'Fees & how we work', 'Contact'],
    services: ['Refugee & asylum documentation', 'Permanent residence permits', 'Road Accident Fund claims', 'Family law & divorce'],
    signature: 'Matter-type triage panel',
    findings: ['No clickable phone number despite a phone-led practice.', 'No analytics installed; 3.6 MB page weight.', 'No logo asset could be located on the site.'],
    ownerInputs: ['Confirmed direct phone numbers for each office', 'Whether the first consultation is free', 'Practitioner admission dates and Law Society registration'],
    noLogo: true,
  },
  {
    slug: 'mtshali-and-sishi-inc', name: 'Mtshali & Sishi Inc.',
    industry: 'Attorneys — litigation, family law and conveyancing', location: 'Durban Central, KwaZulu-Natal',
    brandHex: '#6C136D', type: FONTS.authority,
    hero: 'Attorneys in the heart of Durban.', support: 'Civil litigation, family law, deceased estates and conveyancing from Anton Lembede Street.',
    cta2: 'Our practice areas',
    nav: ['Practice areas', 'Our people', 'Fees & how we work', 'Contact'],
    services: ['Civil litigation', 'Family law', 'Deceased estates & trusts', 'Conveyancing', 'Employment & labour law'],
    signature: 'Practice-area triage with fee expectation',
    findings: ['Enquiry form does not deliver — the single highest-value fix.', 'Only 3 pages, so nothing ranks for individual practice areas.', 'No analytics installed.'],
    ownerInputs: ['Confirmed direct phone and email for enquiries', 'Whether the first consultation is free or charged', 'Admission dates and any notarial/conveyancing appointments'],
    verified: ['100% black women-owned firm established 2022 (published on their own About page).',
      'Directors Makaziwe Mtshali and Lungisile Thulile Sishi, both LLB (UKZN) and admitted attorneys of the High Court.'],
  },
  {
    slug: 'ncm-quantity-surveyors', name: 'NCM Quantity Surveyors',
    industry: 'Quantity surveying & project management', location: 'Durban Central, KwaZulu-Natal',
    brandHex: '#2A3757', type: FONTS.technical,
    hero: 'Quantity surveying and project management, Durban.', support: 'A multi-disciplinary built-environment practice working from Corporate Place, Dorothy Nyembe Street.',
    cta2: 'See our services',
    nav: ['Services', 'Projects', 'Our people', 'Contact'],
    services: ['Quantity surveying', 'Project management', 'Cost control', 'Feasibility studies'],
    signature: 'Discipline selector',
    findings: ['Enquiry form does not deliver.', 'No clickable phone number.', 'No analytics installed; 2.4 MB page weight.'],
    ownerInputs: ['Named principals and SACQSP / SACPCMP registrations', 'Projects that may be published as references', 'Direct phone for new enquiries'],
  },
  {
    slug: 'sinolwazi-accountants', name: 'Sinolwazi Accountants',
    industry: 'Accounting, tax & business consulting', location: 'Durban Central, KwaZulu-Natal',
    brandHex: '#BEC604', type: FONTS.advisory,
    hero: 'Accounting and tax for Durban businesses.', support: 'Bookkeeping, statutory returns and business consulting from the Durban CBD since 2008.',
    cta2: 'See our services',
    nav: ['Services', 'Our people', 'Fees & how we work', 'Contact'],
    services: ['Monthly bookkeeping', 'Tax returns & SARS', 'Payroll', 'Annual financial statements', 'Business consulting'],
    signature: 'Service bundle by business size',
    findings: ['Enquiry form does not deliver, despite analytics being installed.', 'Headline does not say what the firm does.', 'Lightest site in the pool at 405 KB — a good foundation to build on.'],
    ownerInputs: ['Confirmed pricing model or fee ranges', 'SAIPA / SAICA registration details', 'Direct email for new enquiries'],
    verified: ['Established 2008, based in the Durban CBD (published on their own site).',
      'Siphiwe Thembokwakhe Nkwanyana listed as Managing Director in third-party business directories — confirm before printing.'],
  },
  {
    slug: 'mhs-consulting', name: 'MHS Consulting',
    industry: 'Quantity surveying, project management & insurance consulting', location: 'Durban, KwaZulu-Natal',
    brandHex: '#8C161D', type: FONTS.technical,
    hero: 'Cost, programme and claims — one consultancy.', support: 'Quantity surveying, project management and construction insurance consulting across KwaZulu-Natal.',
    cta2: 'See our services',
    nav: ['Services', 'Sectors', 'Our people', 'Contact'],
    services: ['Quantity surveying', 'Project management', 'Insurance & claims consulting', 'Dispute support'],
    signature: 'Service-to-sector matrix',
    findings: ['CRITICAL: the bare domain serves a certificate that does not cover it — visitors typing the address without "www" get a full-screen security warning.',
      'Enquiry form does not deliver.', '16 pages but 2.8 MB page weight.'],
    ownerInputs: ['Who controls the DNS and hosting, so the certificate fault can be fixed', 'Named principals and professional registrations', 'Direct phone for new enquiries'],
  },
  {
    slug: 'srs-quantity-surveyors', name: 'SRS Quantity Surveyors',
    industry: 'Quantity surveying & cost management', location: 'Durban, KwaZulu-Natal',
    brandHex: '#FF4500', type: FONTS.technical,
    hero: 'Construction cost management in KwaZulu-Natal.', support: 'Bills of quantities, cost planning and contract administration for commercial and public projects.',
    cta2: 'See our services',
    nav: ['Services', 'Projects', 'Our people', 'Contact'],
    services: ['Bills of quantities', 'Cost planning', 'Contract administration', 'Valuations'],
    signature: 'Project type selector',
    findings: ['No clickable phone number.', 'No analytics installed.', '6.6 MB page weight — second heaviest in the pool.'],
    ownerInputs: ['Named principals and SACQSP registrations', 'Projects that may be published', 'Confirmation of the "14+ years" claim currently on the site'],
  },
  {
    slug: 'p-and-i-associates', name: 'P&I Associates',
    industry: 'Marine consultants & P&I correspondents', location: 'Durban Central, KwaZulu-Natal',
    brandHex: '#C00000', type: FONTS.authority,
    hero: 'Marine claims and P&I correspondence, Durban.', support: 'Correspondents and marine consultants at 333 Anton Lembede Street, serving vessels calling at South African ports.',
    cta2: 'Our services',
    nav: ['Services', 'Ports covered', 'Our people', 'Contact'],
    services: ['P&I correspondence', 'Casualty attendance', 'Cargo claims', 'Crew matters', 'Survey coordination'],
    signature: 'Port coverage map with 24-hour contact',
    findings: ['No enquiry form of any kind on the site.', 'No analytics installed.', 'A 24-hour emergency contact is essential in this niche and is not prominent.'],
    ownerInputs: ['The 24-hour emergency number and who answers it', 'Named consultants and their marine qualifications', 'Ports and correspondent appointments that may be listed'],
  },
  {
    slug: 'mws-chartered-accountants', name: 'MWS Chartered Accountants',
    industry: 'Chartered accountants — accounting & tax', location: 'Durban, KwaZulu-Natal',
    brandHex: '#C9A84C', type: FONTS.advisory,
    hero: 'Chartered accountants for South African business.', support: 'Accounting, tax and statutory compliance — professional, reliable and reachable.',
    cta2: 'See our services',
    nav: ['Services', 'Our people', 'Fees & how we work', 'Contact'],
    services: ['Accounting & bookkeeping', 'Tax compliance', 'Audit & assurance', 'Payroll', 'Advisory'],
    signature: 'Compliance calendar',
    findings: ['Enquiry form does not deliver.', 'No analytics installed; only 5 pages.',
      'No street address is published anywhere — for a chartered accountancy this is a significant trust gap.',
      'No logo asset could be located on the site.'],
    ownerInputs: ['A physical street address that may be published', 'SAICA registration and practice number', 'Named directors and their designations'],
    noLogo: true,
  },
  {
    slug: 'cng-attorneys', name: 'CNG Attorneys',
    industry: 'Attorneys — full service', location: 'La Lucia Ridge, Durban',
    brandHex: '#E3A931', type: FONTS.authority,
    hero: 'A full-service law firm in Durban.', support: 'Commercial, litigation and family matters, from La Lucia Ridge and Ballito.',
    cta2: 'Practice areas',
    nav: ['Practice areas', 'Our people', 'Fees & how we work', 'Contact'],
    services: ['Commercial law', 'Litigation', 'Family law', 'Conveyancing'],
    signature: 'Office selector',
    findings: ['No clickable phone number.', 'No enquiry form on the page.', 'Analytics installed but no goals configured.',
      'NOTE: La Lucia Ridge, not Durban Central — included only for the wider metro.'],
    ownerInputs: ['Confirmed direct numbers for La Lucia Ridge and Ballito', 'Whether the first consultation is free', 'Practitioner admissions and B-BBEE certification currency'],
  },
];

const today = new Date().toISOString().slice(0, 10);

for (const p of PROSPECTS) {
  const primary = toButton(p.brandHex);
  const text = '#1E1E1E';
  const kit = {
    schema_version: '1.0.0',
    artifact_type: 'professional_services_ui_ux_design_reference',
    created_at: today,
    locale: 'en-ZA',
    currency: 'ZAR',
    timezone: 'Africa/Johannesburg',
    next_agent_instructions: {
      purpose: 'Use this JSON to design a website mockup. It is not a website implementation.',
      authored_by: 'MiraiStack audit engine — derived from the live-site crawl plus Sept 2026 professional-services UX research.',
      must_preserve: [
        'The firm\'s own brand hue (tokens are contrast-adjusted, never re-hued)',
        'Separation of verified facts from draft positioning copy',
        'Absence of any fabricated credential, fee, accreditation or review',
      ],
      do_not_infer: [
        'Admission dates, professional registrations or B-BBEE levels',
        'Fee structures or whether a consultation is free',
        'Named practitioners not published on the firm\'s own site',
      ],
      mockup_mode: 'No real enquiries, appointments or marketing signups are submitted.',
    },
    business: {
      prospect_name: p.name,
      folder: p.slug,
      industry: p.industry,
      location: p.location,
      positioning_proposal: p.support,
      facts: (p.verified || []).map(statement => ({ statement, status: 'published_observation' })),
    },
    evidence_and_unknowns: {
      audit: { path: `../../../output/${p.slug}/audit.json`, observed_issues: p.findings },
      owner_inputs_required: p.ownerInputs,
      do_not_publish_without_verification: [
        'Fees, hourly rates and whether the first consultation is free',
        'Professional registrations, admission dates and practice numbers',
        'B-BBEE level and ownership claims',
        'Client names, testimonials, reviews and case outcomes',
        'Years-in-practice and project counts',
      ],
      generated_copy_status: 'Draft positioning only; not verified operational copy.',
    },
    brand: {
      strategy: `Primary is the firm's own extracted brand hue, darkened only as far as needed for white text to clear 4.5:1. Source colour ${p.brandHex}.`,
      proposed_ui_colours: [
        { token: 'primary', hex: primary, role: 'Buttons, links and selected controls', provenance: 'firm_brand_contrast_adjusted' },
        { token: 'accent', hex: mix(p.brandHex, '#FFFFFF', 0.25).toUpperCase(), role: 'Highlights and secondary emphasis', provenance: 'firm_brand_tint' },
        { token: 'background', hex: '#F8F7F5', role: 'Page background', provenance: 'proposed_accessible_ui' },
        { token: 'surface', hex: '#FFFFFF', role: 'Cards and panels', provenance: 'proposed_accessible_ui' },
        { token: 'text', hex: text, role: 'Body and heading text', provenance: 'proposed_accessible_ui' },
        { token: 'muted', hex: '#5C5C5C', role: 'Secondary text', provenance: 'proposed_accessible_ui' },
        { token: 'border', hex: '#7E7E7E', role: 'Borders and dividers', provenance: 'proposed_accessible_ui' },
      ],
      typography: {
        heading: p.type.heading,
        body: p.type.body,
        font_delivery: 'Obtain licensed WOFF2 files for production; font-display: swap.',
        max_line_length: '68ch',
      },
      shape: { radius_px: p.type.radius, shadow: 'Minimal; rely on spacing and rules for hierarchy.' },
      voice: ['precise', 'plain', 'unhurried'],
      motion: { avoid: ['Autoplay video', 'Scroll-jacking', 'Auto-rotating carousels'], reduced_motion: 'Disable nonessential animation.' },
      contrast_checks: [
        { role: 'primary button', foreground: '#FFFFFF', background: primary, ratio: Math.round(contrast(primary, '#FFFFFF') * 100) / 100, minimum: 4.5, passes: contrast(primary, '#FFFFFF') >= 4.5 },
        { role: 'body', foreground: text, background: '#F8F7F5', ratio: Math.round(contrast(text, '#F8F7F5') * 100) / 100, minimum: 4.5, passes: contrast(text, '#F8F7F5') >= 4.5 },
      ],
    },
    assets: {
      logo: p.noLogo
        ? { path: '', handling: 'NO LOGO AVAILABLE — none could be located on the live site. The mock-up falls back to a text wordmark. Request the vector logo from the owner.', approval_status: 'missing_request_from_owner' }
        : { path: 'scraped', handling: 'Use the logo downloaded from the live site by the audit engine. Copy verbatim; never re-encode or recolour. Replace with an owner-supplied vector on approval.', approval_status: 'source_asset_needs_owner_brand_confirmation' },
      images: [],
      photography_policy: 'NO photography is supplied and none is fabricated. Presenting a generated office or team image as this firm\'s premises would misrepresent the business. The hero is typographic (heroStyle: panel) until the owner provides real photography.',
      authentic_photography_shot_list: [
        'Actual reception or boardroom',
        'Named practitioners, with permission',
        'Building exterior and approach for directions',
      ],
    },
    conversion_strategy: {
      primary_outcome: 'Booked consultation attributed to this firm',
      secondary_outcomes: ['Phone call from the website', 'Qualified enquiry form submission'],
      primary_cta: 'Book a free consultation',
      secondary_cta: p.cta2,
      conversion_priority: 'Click-to-call is first-class on mobile. Sector research indicates phone contact converts to retained clients markedly better than form submissions in legal and advisory work, and a free first consultation removes the cost barrier that prevents the first contact.',
      business_specific_feature: { name: p.signature, specification: 'Route the visitor to the right area of work before asking for contact details.' },
      trust_design: [
        'Publish only current, verifiable credentials and registrations.',
        'State how fees work — cost uncertainty is the main barrier to the first call.',
        'Give each practitioner a profile with credentials and area of practice.',
        'No invented reviews, ratings or case outcomes.',
      ],
      avoid: ['Fabricated urgency', 'Preselected marketing consent', 'Guaranteed-outcome language'],
    },
    information_architecture: {
      primary_navigation: p.nav,
      home_sections: [
        { order: 1, id: 'hero', purpose: 'Identify the firm, the work and the next step.', layout: 'Typographic panel in the brand colour; no photography.' },
        { order: 2, id: 'services', purpose: 'Areas of work, each linking to its own landing page.' },
        { order: 3, id: 'process', purpose: 'What happens after making contact, and how fees work.' },
        { order: 4, id: 'faq', purpose: 'Remove the objections that stop the first call.' },
        { order: 5, id: 'contact', purpose: 'Call, WhatsApp or a short qualifying form.' },
      ],
      mobile: { bottom_actions: 'Persistent Call / WhatsApp / Book bar, 48px targets.' },
    },
    components: {
      signature_component: { id: 'business-specific-module', name: p.signature },
    },
    content_reference: {
      hero_heading_draft: p.hero,
      hero_support_draft: p.support,
      primary_cta: 'Book a free consultation',
      secondary_cta: p.cta2,
      services_draft: p.services,
      copy_constraints: [
        'Use en-ZA spelling and rand formatting.',
        'No "leading", "best" or "award-winning" without evidence.',
        'Never imply a guaranteed legal or financial outcome.',
      ],
      faq_prompts: [
        'What does a first consultation cost?',
        'How quickly will someone come back to me?',
        'What do I need to bring or send?',
        'Where are you and is there parking?',
      ],
      faq_answers: {},
    },
    accessibility: {
      target: 'WCAG 2.2 AA as a design objective',
      requirements: ['48px interactive targets', 'Visible two-tone focus', 'Semantic heading order', 'Labels on every field'],
    },
    performance_and_seo: {
      proposed_budgets: { initial_transfer_kb: 700, hero_image_kb: 0, font_files_max: 4 },
      local_search: {
        title_draft: `${p.name} | ${p.industry.split('—')[0].trim()} | ${p.location.split(',')[0]}`,
        requirements: ['Crawlable text on every service page', 'Consistent NAP across site and listings', 'LocalBusiness / LegalService structured data from verified details only'],
      },
    },
    measurement_plan: {
      primary_kpi: { name: 'booked_consultation_rate', not_equivalent_to: ['CTA clicks', 'Phone clicks', 'Form submissions'] },
      events: ['call_click', 'whatsapp_click', 'form_submit', 'cta_click'],
      baseline: 'Collect actual session and enquiry counts before claiming any improvement.',
    },
    acceptance_criteria: [
      'Parseable JSON with no fabricated credential, fee or review.',
      'Primary button passes 4.5:1 against white.',
      'Hero carries the brand without any photograph of the firm.',
    ],
  };

  const dir = path.join(OUT, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'design-kit.json'), JSON.stringify(kit, null, 2) + '\n');
  console.log(`${p.slug.padEnd(36)} ${p.brandHex} -> ${primary}  (${contrast(primary, '#FFFFFF').toFixed(2)}:1 on white)${p.noLogo ? '  [no logo]' : ''}`);
}
console.log(`\n${PROSPECTS.length} design kits written`);
