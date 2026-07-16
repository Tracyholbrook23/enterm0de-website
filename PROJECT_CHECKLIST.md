# MØDE Website — Master Project Checklist

Client: Mo Niang (MØDE) · Builder: Tracy Holbrook
Last updated: 2026-07-15

> **HARD REQUIREMENT: this site must be fully mobile-friendly.** Every page/section built from here on needs a mobile pass (not just desktop-first with responsive classes tacked on) before it's considered done. Check this on every new page.

Legend: `[x]` done · `[~]` in progress / partial · `[ ]` not started

---

## 1. Brand Assets — Status

- [x] Logo (primary gold wordmark/icon) — `public/images/mode-logo-primary.png`
- [x] Logo (2.0 alt version) — `public/images/mode-logo-alt.png`
- [ ] Vector logo source files (.ai/.eps/.svg) — only raster PNGs received so far; ask Mo for source files if a designer has them
- [ ] Logo variations (flat gold / white / black icon-only) — guidelines call for these, not yet received as separate files
- [x] Brand color palette (hex codes confirmed)
  - Void Black `#050505` · Electric MØDE Yellow `#F5D90A` · Voltage Gold `#D9A900` · Electric White `#F5F5F5` · Graphite `#171717`
  - Realm accents: 1House Green, Trading Blue/Cyan, Performance Orange/Amber, Senegal Red (exact hex TBD)
- [x] Brand fonts confirmed — Display: Rajdhani (Bold/SemiBold), Body: Montserrat (Regular/Medium/SemiBold) — both free on Google Fonts
- [x] Brand guidelines doc referenced ("MØDE Official Brand Guidelines v1.0") — confirm we have the actual file, not just a description
- [x] Tagline — "MORE OPPORTUNITIES DETERMINE EVERYTHING."
- [x] Mission statement / brand story ("The Person Behind the Realm") — full copy in Reference and Specs
- [~] Mood boards — "Choose Your Dimension" graphic filed as inspiration only, not a final asset

## 2. Site Map (per Mo's direction)

- [x] THE REALM (homepage) — interactive hero live: logo, tagline, mouse-reactive electric particle background with lightning strikes, Choose Your Dimension card grid (removed old password gate/Coming Soon placeholder)
- [~] DIMENSIONS grid — redesigned per client design handoff (`design_handoff_homepage_cards/`, since deleted after implementing) to 4 cards with photo backgrounds, accent-colored top bars, index numbers, and hover states:
  - [~] 1HOUSE — card uses `1houselogo.jpeg` background; stub page live at `/1house`, real content still needed
  - [~] TRADING — card uses `trading-chart-1.png` background; stub page live at `/trading`, real content still needed
  - [x] MØDE PERFORMANCE — **confirmed: this IS the Basketball Training realm.** Card shows fully unlocked/active (same treatment as 1House/Trading — locked-look was confusing, felt unclickable), but still links through to a teaser page at `/basketball-training` with photos + short blurb + "full experience launching soon" messaging.
  - [ ] SENEGAL MARKETPLACE — still fully locked/"Activating Soon", non-clickable, no photo yet (placeholder gradient card)
- [x] Global nav + footer — `Nav.tsx`/`Footer.tsx` wired into `app/layout.tsx`, shared across every page (logo home-link, links to 1House/Trading/Performance, Senegal shown but non-clickable, Contact, mobile hamburger menu). Fixes the earlier "every page is an island" gap.
- [x] CONTACT — page live at `/contact` with all 4 contact channels; Calendly embed pending from Mo
- [ ] ABOUT MØDE
- [ ] THE MOVEMENT
- [ ] ENTER MØDE (CTA / signup or gateway page — confirm what this actually is with Mo)
- [ ] CONTACT (Calendly embed) — nav currently links to a `mailto:` as a stopgap until a real Contact page/Calendly embed exists

## 3. Page-by-Page Content Status

### Homepage / The Realm
- [x] Hero copy: "ENTER MØDE — MORE OPPORTUNITIES DETERMINE EVERYTHING. One realm. Multiple lanes. Choose your dimension."
- [ ] Build hero section with logo + tagline
- [ ] Dimension selector/nav (links to 1House, Trading, Performance, Senegal)

### About MØDE
- [x] Full bio copy ready to use as-is
- [~] Mo headshot/photo — have basketball + trading-desk photos, no formal headshot yet
- [ ] Build About page layout

### 1House
- [~] FAQ content — got 4 Q&As, doc was cut off mid-answer ("Where can I access 1House?" — need the rest)
- [ ] Business overview / description
- [ ] Product or service list
- [ ] Pricing/membership tiers
- [ ] Photos/videos specific to 1House

### Trading
- [x] 2 chart/discipline graphics received — `public/images/trading-chart-1.png`, `trading-chart-2.png`
- [x] Trading desk photo of Mo confirmed but not yet downloaded into repo
- [ ] Services/offerings overview copy
- [ ] Legal disclaimers (risk disclosure — required before launch, this is not optional for a trading-related page)
- [ ] Performance data / track record (if to be shown)
- [ ] Pricing/membership tiers

### MØDE Performance = Basketball Training (merged, confirmed)
This is the same dimension — the homepage card is labeled "MØDE Performance" with subline "Basketball Training & Performance" and links to `/basketball-training`. Card shows unlocked/active on the homepage (not dimmed); clicking through lands on a teaser page showing the 3 photos, a short "Train. Perform. Dominate." blurb, and "full experience launching soon" — not the final page yet.
- [x] 2 basketball photos + jersey photo received and shown on the teaser page — `public/images/basketball-photo-1.jpg`, `basketball-photo-2.jpg`, `basketball-jersey.jpg`
- [ ] Program/service descriptions
- [ ] Pricing and packages
- [ ] Schedule/booking requirements
- [ ] Replace teaser page with the real, final page once content above is ready

### Senegal Marketplace (locked/coming soon)
- [ ] Just needs a "coming soon" placeholder — confirm locked-page design/copy with Mo
- [ ] Real photo needed for the homepage card (currently a gradient placeholder)

### African Apparel Store / Senegal Marketplace
- [ ] Product catalog, photography, pricing — none received yet (this may be the "locked" Senegal Marketplace dimension)
- [ ] Payment processor decision (Stripe/Shopify/etc.)
- [ ] Shipping & return policy

### Contact
- [x] Contact info confirmed:
  - General: connect@enterm0de.com
  - Founder: mo@enterm0de.com
  - Support: support@enterm0de.com
  - Phone: 414-865-1527
- [x] Contact page built at `/contact` — mailto/tel links for all 4 channels, nav now points here instead of the old mailto stopgap
- [ ] Calendly embed/link from Mo — page currently says "Book-a-call scheduling is launching soon" until this arrives

## 4. Legal & Compliance (needed before launch)
- [ ] Privacy Policy
- [ ] Terms of Service
- [ ] Return/Refund Policy (needed once apparel store is live)
- [ ] Cookie Policy / consent banner (if using analytics/pixels)
- [ ] Trading risk disclaimer (required — flagged above)
- [ ] Copyright/trademark info for logo and content

## 5. Technical / Dev Build Tasks
- [ ] Domain setup — confirm enterm0de.com is registered and DNS-ready
- [ ] Global layout: nav, footer, logo, fonts (Rajdhani/Montserrat) wired into Next.js
- [ ] Color system set up as Tailwind/CSS variables from the confirmed palette
- [~] Responsive design pass (mobile/tablet/desktop) — homepage hero + intro done mobile-first; still needed on every future page (see hard requirement note at top of doc)
- [ ] Image optimization (current PNGs are 2-3MB — compress before shipping)
- [ ] Contact form or Calendly embed functional
- [ ] Analytics (Google Analytics/Meta Pixel) — preference not yet given by Mo
- [ ] SEO basics: meta titles/descriptions, favicon, OpenGraph image
- [ ] Social links wired in (handles not yet provided by Mo)
- [ ] Hosting/deployment plan (Vercel likely, given Next.js)

## 6. QA & Launch
- [ ] Cross-browser check (Chrome, Safari, Firefox)
- [ ] Mobile responsiveness check
- [ ] All links working, no placeholder/lorem ipsum left
- [ ] Legal pages linked in footer
- [ ] Performance check (image sizes, load time)
- [ ] Final client review/sign-off with Mo
- [ ] Go live

---

## Outstanding — waiting on Mo
1. Rest of the 1House FAQ (doc cuts off)
2. Vector logo files + color/white/black variations (if available)
3. Formal headshot photo
4. Basketball Training vs. site map mismatch — clarify if it's a page or not
5. African Apparel Store / Senegal Marketplace product content
6. Legal doc content (privacy policy, terms, trading disclaimer)
7. Calendly link, social handles, analytics preference, hosting/domain access
