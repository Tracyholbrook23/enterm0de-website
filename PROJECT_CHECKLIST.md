# MØDE Website — Master Project Checklist

Client: Mo Niang (MØDE) · Builder: Tracy Holbrook
Last updated: 2026-07-16

> **HARD REQUIREMENT: this site must be fully mobile-friendly.** Every page/section built from here on needs a mobile pass (not just desktop-first with responsive classes tacked on) before it's considered done. Check this on every new page.

Legend: `[x]` done · `[~]` in progress / partial · `[ ]` not started

---

## 0. Full re-read of Mo's filled checklist doc (2026-07-16)

Earlier passes only captured the first half of "M0DE Checklist filled" (it got cut off mid-FAQ). Did a full re-read — there's a lot more in there than previously tracked. Everything below folds that in. Full doc lives in Drive under **Reference and Specs**.

---

## 1. Brand Assets — Status

- [x] Logo (primary gold wordmark/icon) — `public/images/mode-logo-primary.png`
- [x] Logo (2.0 alt version) — `public/images/mode-logo-alt.png`
- [x] 1House logo — official green circular 1HOUSE logo provided in Mo's doc; confirm `public/images/1houselogo.jpeg` is that exact file (it was pulled from the design handoff, not directly from this doc — double check it's current)
- [ ] Vector logo source files (.ai/.eps/.svg) — only raster PNGs received so far; ask Mo for source files if a designer has them
- [ ] Logo variations (flat gold / white / black icon-only) — guidelines call for these, not yet received as separate files
- [x] Brand color palette (hex codes confirmed)
  - Void Black `#050505` · Electric MØDE Yellow `#F5D90A` · Voltage Gold `#D9A900` · Electric White `#F5F5F5` · Graphite `#171717`
  - Realm accents: 1House Green, Trading Blue/Cyan, Performance Orange/Amber, Senegal Red (exact hex TBD — using placeholder hexes in code right now)
- [x] Brand fonts confirmed — Display: Rajdhani (Bold/SemiBold), Body: Montserrat (Regular/Medium/SemiBold) — both free on Google Fonts
- [x] Brand guidelines doc referenced ("MØDE Official Brand Guidelines v1.0")
- [x] Tagline — "MORE OPPORTUNITIES DETERMINE EVERYTHING."
- [x] Mission statement / brand story ("The Person Behind the Realm") — full copy in Reference and Specs
- [~] Mood boards — "Choose Your Dimension" graphic filed as inspiration only, not a final asset
- [x] **Brand voice/tone guide (new):** "confident, clarity, purpose, energy, ambition, authenticity... direct and human, not overly corporate." Avoid list: no guaranteed-wealth / easy-money language. **Use this as the style guide for every page's copy going forward.**

## 2. Site Map (per Mo's direction)

- [x] THE REALM (homepage) — interactive hero live: logo, tagline, mouse-reactive electric particle background with lightning strikes, Choose Your Dimension card grid
- [~] DIMENSIONS grid — 4 cards with photo backgrounds, accent-colored top bars, index numbers, hover states:
  - [x] 1HOUSE — card live; real content page built at `/1house` (see section 3)
  - [x] TRADING — card live; real content page built at `/trading` (see section 3)
  - [~] MØDE PERFORMANCE — confirmed this IS Basketball Training. **⚠️ Flag: Mo's own doc says this realm should be a simple locked "Coming Soon" placeholder only, nothing else, until unlocked.** Current build (per Tracy's direction) shows the card fully unlocked/active and links to a teaser page with real photos. This is a deliberate deviation from Mo's original brief — worth a quick confirm with Mo/Tracy that showing photos early is fine, since his doc explicitly says "hold until unlocked."
  - [ ] SENEGAL MARKETPLACE — locked/"Activating Soon", no photo yet. **Note: Mo's doc says "we already have a full pricing structure and product mockup ready from earlier in this conversation"** (a conversation we don't have access to) — ask Mo for that pricing/mockup doc directly.
- [x] Global nav + footer — shared across every page
- [x] CONTACT — page live at `/contact` with all channels; Calendly embed still pending from Mo
- [ ] ABOUT MØDE — content 100% ready (full bio), not yet built
- [ ] THE MOVEMENT — no content identified for this yet, unclear what it is — ask Mo
- [ ] ENTER MØDE — unclear if this is a CTA/gateway page or just the "Enter MØDE" hero action on the homepage — ask Mo to clarify

## 3. Page-by-Page Content Status

### Homepage / The Realm
- [x] Hero copy, dimension grid, background — done

### About MØDE
- [x] Full bio copy ready to use as-is
- [~] Mo headshot/photo — have basketball + trading-desk photos, no formal headshot yet
- [ ] Build About page layout

### 1House — MUCH more ready than previously tracked
- [x] Business/brand overview — full description ready ("interactive streaming and community platform...")
- [x] Product/service list — all lanes documented: Financial Markets, Business Strategy, E-Commerce/TikTok Shop, Content/Branding, Real Estate, Credit/Wealth Education, Culinary, Sports Education
- [x] Pricing — $99/month and $199/month tiers noted (Mo flagged: confirm current terms before publishing — may have changed)
- [~] Photos/videos — Instagram Reel/YouTube links provided, but actual downloadable video files still needed for embedding (links alone aren't enough)
- [x] Marketing copy — extensive existing copy referenced (Opportunity Realm section, Money Printers schedule, disclosures) — need to pull the actual text from Mo's doc/Drive
- [x] Contact/booking — referral link: `subscribe.1houseglobal.com/moniang`
- [x] FAQ — 5 Q&As ready (what topics, how it works, community interaction, where to access w/ App Store link, how to connect via Instagram)
- [x] Real page content built at `/1house` — overview, 8 lanes, pricing tiers, subscribe CTA, FAQ w/ live links

### Trading — copy is essentially written, just needs to go into the page
- [x] Full page copy drafted (multiple versions in Mo's doc) — "MØDE Trading / The Market Dimension," "Learn With Mo. Grow With The Community," "Come Be a Student With Me" quote, CTA "Enter The Market Dimension," "Learn. Study. Execute. Evolve." — pull exact copy from Reference and Specs doc
- [x] Legal risk disclaimer drafted — ready to use (trading involves risk, no personalized advice, past performance ≠ future results)
- [x] FAQ — 4 Q&As ready (not financial advice, what Mo trades = Gold/XAUUSD, can't copy trades, how it differs from 1House trading rooms)
- [x] 2 chart/discipline graphics — `public/images/trading-chart-1.png`, `trading-chart-2.png`
- [ ] Trading desk photo of Mo — confirmed exists, not yet downloaded into repo
- [ ] Performance data/track record — Mo flagged this as risky to publish (regulatory exposure) — recommend NOT publishing specific results
- [ ] Educational content/courses — not built yet
- [ ] Pricing/membership tiers — pending
- [ ] Testimonials/case studies — community names given (Money Printers, Team M0DE, The Ocean) but no actual testimonials yet
- [x] Real page content built at `/trading` — overview, Mo's quote, focus areas, both chart images, disclaimer, FAQ. Deliberately excludes performance data/track record and specific pricing per Mo's own flags.

### MØDE Performance = Basketball Training (merged, confirmed — see flag in Section 2)
- [x] Placeholder copy ready: "MØDE PERFORMANCE — THE PERFORMANCE REALM (Coming Soon)"
- [x] FAQ — 4 Q&As drafted and ready for when this unlocks (ages/levels, location, experience needed, booking process — some answers still have `[Fill in]` placeholders)
- [x] 2 basketball photos + jersey photo — shown on current teaser page
- [ ] Program/service descriptions, pricing, packages, schedule/booking — hold per Mo's guideline doc until unlocked

### Senegal Marketplace (locked/coming soon)
- [x] Placeholder copy ready: "SENEGAL MARKETPLACE — THE CULTURE REALM (Coming Soon)"
- [x] FAQ — 4 Q&As drafted (authenticity, shipping TBD, limited drops explained, made-to-order availability)
- [ ] **Ask Mo for the pricing structure + product mockup he references as already existing**
- [ ] Product catalog, photography — none received yet
- [ ] Payment processor — Stripe is the likely default (see Misc section)
- [ ] Real photo needed for the homepage card (currently a gradient placeholder)

### Contact
- [x] Contact page live at `/contact` with all 4 channels
- [ ] Calendly embed/link from Mo — page currently says "launching soon"

## 4. Legal & Compliance — mostly drafted, needs review before publishing

- [x] **Privacy Policy — fully drafted** in Mo's doc (covers info collected, third-party services used: Stripe, Shopify, Klaviyo, Google Analytics/Meta Pixel, Calendly/Acuity, 1House referral disclosure, user rights, data security, children's privacy)
- [x] **Terms of Service — fully drafted** (covers all 4 verticals, 18+ eligibility, no financial advice, no guaranteed results, mentorship billing/cancellation terms, 1House referral disclosure, IP, liability, governing law = Texas)
- [x] **Cookie Policy — fully drafted** (necessary/analytics/marketing cookie categories, consent banner note for EU/UK visitors)
- [x] Trading risk disclaimer — drafted, ready to use
- [x] 1House affiliate disclosure — drafted, ready to use
- [ ] **Mo's own note: have an actual attorney review Privacy Policy / TOS / Cookie Policy before publishing** — given affiliate income + e-commerce + trading content all on one site, this is worth the small cost. Flag this to Mo directly.
- [ ] Return/Refund Policy — needed once Senegal store is live; draft in advance
- [ ] Business registration/EIN — Mo is setting up "M0DE Holdings LLC," EIN not yet confirmed
- [ ] Copyright/trademark — not addressed yet; worth discussing trademark filing for the MØDE name/mark

## 5. Social Media (new section — fully specified by Mo)

- [x] Accounts confirmed:
  - Business Instagram: **@enter.m0de** — https://www.instagram.com/enter.m0de
  - Personal Instagram: **@m0.niang** — https://www.instagram.com/m0.niang
  - Facebook: **ENTER MØDE** — https://www.facebook.com/share/17m4pqhaGe/?mibextid=wwXIfr
  - TikTok: **@enter.m0de** — https://www.tiktok.com/@enter.m0de
  - X: **@enter_m0de** — https://x.com/enter_m0de
  - YouTube (not in his official list but linked in doc): **M0DE Global** — https://youtube.com/@m0deglobal
- [ ] Add standard social icon links (all 5-6 platforms) — not yet built anywhere on the site
- [ ] **Embed a live Instagram feed on the homepage** — explicitly requested, not yet built
- [x] Brand voice/tone guide captured above (Section 1)
- [ ] A handful of specific Instagram Reel links were given as potential proof/social content (1House trial, Educon 2026, "Hooping in Dallas," etc.) — worth reviewing for use as embedded testimonials/social proof later

## 6. Technical / Dev Build Tasks
- [x] Domain confirmed — **enterm0de.com, already owned** by Mo
- [x] Global layout: nav, footer, logo, fonts (Rajdhani/Montserrat) wired into Next.js
- [x] Color system set up as Tailwind/CSS variables from the confirmed palette
- [~] Responsive design pass (mobile/tablet/desktop) — done on every page built so far; keep enforcing on new pages
- [ ] Image optimization (current PNGs are 2-3MB — compress before shipping)
- [x] Contact page live (Calendly embed still pending)
- [ ] Analytics — Mo's doc recommends **Google Analytics + Meta Pixel** at minimum (for 1House referral conversion + paid social tracking)
- [ ] SEO basics: meta titles/descriptions, **favicon** (still the default Next.js icon — needs to be exported from the MØDE mark), OpenGraph image
- [ ] Social links + Instagram feed embed (see Section 5)
- [x] Hosting — Tracy already has a Vercel account; not yet connected to this repo. Mo's doc says he hasn't decided on hosting and to "ask Tracy for her recommendation" given Shopify integration needs — Vercel + Shopify is a normal combo, fine to recommend.
- [ ] Email marketing — Mo's doc recommends **Klaviyo over Mailchimp** specifically for native Shopify integration (Senegal store)
- [ ] Payment gateway — Stripe is the likely default per Mo's doc (pairs with Shopify)

## 7. QA & Launch
- [ ] Cross-browser check (Chrome, Safari, Firefox)
- [ ] Mobile responsiveness check
- [ ] All links working, no placeholder/lorem ipsum left
- [ ] Legal pages built, reviewed by an attorney, and linked in footer
- [ ] Performance check (image sizes, load time)
- [ ] Final client review/sign-off with Mo
- [ ] Go live

---

## Next up (pick up here in a new session)
- About MØDE page — bio copy is ready, layout not built yet
- Legal pages as real routes (Privacy Policy / TOS / Cookie Policy) — copy is drafted, needs attorney review flagged to Mo before publishing
- Social icon links + live Instagram feed embed on homepage
- Favicon replacement, image compression, SEO meta tags
- Connect Vercel to this repo for deployment
- Resolve MØDE Performance lock/unlock conflict with Mo (see Section 2 flag)
- Request Senegal Marketplace pricing/mockup from Mo
- Download Mo's trading desk photo into the repo (confirmed exists, not yet pulled in)

## Outstanding — waiting on Mo
1. Rest of the 1House FAQ follow-up (which specific skills/industries visitors are interested in — Mo asked to be looped in, not really a doc gap)
2. Vector logo files + color/white/black variations (if available)
3. Formal headshot photo
4. **Confirm: is it OK for MØDE Performance to show real photos on a teaser page, given his doc says to keep it a bare locked placeholder until unlocked?**
5. **The Senegal Marketplace pricing structure + product mockup he references as already existing somewhere**
6. EIN confirmation for M0DE Holdings LLC
7. Refund policy specifics (his TOS draft has a `[TBD]` on mentorship refund window)
8. Actual downloadable photo/video files (asset list exists — hero portrait, business, trading desk, basketball action, 1House/community, travel, Senegal/culture, candid, cinematic — 9 categories — plus 5 video clip types) — currently only have links/a handful of files, not the full shot list
9. Calendly link, hosting/domain access, stock photo/video subscription info (if any)
10. Attorney review of Privacy Policy / TOS / Cookie Policy before these go live
