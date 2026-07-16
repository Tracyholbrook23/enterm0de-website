# MØDE Website — Master Project Checklist

Client: Mo Niang (MØDE) · Builder: Tracy Holbrook
Last updated: 2026-07-16, later session (end of session — all changes below are committed and pushed to `main`, live on Vercel)

> **New chat starting here?** Read this doc, then jump straight to "Next up" near the bottom — that's the current punch list. Everything marked `[x]` above it is live on the site already, no need to re-verify unless something looks broken.

> **HARD REQUIREMENT: this site must be fully mobile-friendly.** Every page/section built from here on needs a mobile pass (not just desktop-first with responsive classes tacked on) before it's considered done. Check this on every new page.

Legend: `[x]` done · `[~]` in progress / partial · `[ ]` not started

---

## 0. Full re-read of Mo's filled checklist doc (2026-07-16)

Earlier passes only captured the first half of "M0DE Checklist filled" (it got cut off mid-FAQ). Did a full re-read — there's a lot more in there than previously tracked. Everything below folds that in. Full doc lives in Drive under **Reference and Specs**.

---

## 1. Brand Assets — Status

- [x] Logo (primary gold wordmark/icon) — `public/images/mode-logo-primary.png` (compressed 2.3MB → 204KB)
- [x] Logo (2.0 alt version) — `public/images/mode-logo-alt.png` (compressed 2.3MB → 142KB). **Correction: this IS the icon-only mark** (a compact "MØ" monogram with the lightning slash) — it just hadn't been recognized as such before. Now used for the favicon and a small mark in the footer (`public/images/mode-mark.png`, cropped from it).
- [x] 1House logo — official green circular 1HOUSE logo provided in Mo's doc; confirm `public/images/1houselogo.jpeg` is that exact file (it was pulled from the design handoff, not directly from this doc — double check it's current)
- [ ] Vector logo source files (.ai/.eps/.svg) — only raster PNGs received so far; ask Mo for source files if a designer has them
- [~] Logo variations (flat gold / white / black icon-only) — the gold icon-only version turned out to already exist (`mode-logo-alt.png`, see above). White/black variations still not received.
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
- [x] CONTACT — page live at `/contact` with all channels + a "Book a Call" button linking to Calendly
- [x] ABOUT MØDE — full bio + headshot live at `/about`
- [ ] THE MOVEMENT — no content identified for this yet, unclear what it is — ask Mo
- [ ] ENTER MØDE — unclear if this is a CTA/gateway page or just the "Enter MØDE" hero action on the homepage — ask Mo to clarify

## 3. Page-by-Page Content Status

### Homepage / The Realm
- [x] Hero copy, dimension grid, background — done

### About MØDE
- [x] Full bio copy live (pulled from Mo's Drive doc)
- [x] Mo headshot — professional photo received, converted from HEIC, live on the page
- [x] About page layout built at `/about`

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
- [x] 2 chart/discipline graphics — `public/images/trading-chart-1.jpg`, `trading-chart-2.jpg` (converted from PNG + compressed, ~2-3MB → ~75-98KB each)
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
- [x] Calendly link received from Mo (`calendly.com/moniang192`) — live as a "Book a Call" button matching the other contact cards

## 4. Legal & Compliance — built as real routes, needs review before publishing

- [x] **Privacy Policy — live at `/privacy`**, linked in footer (covers info collected, third-party services used: Stripe, Shopify, Klaviyo, Google Analytics/Meta Pixel, Calendly, 1House referral disclosure, user rights, data security, children's privacy). Page carries a visible note that it hasn't been attorney-reviewed yet.
- [x] **Terms of Service — live at `/terms`**, linked in footer (covers all 4 verticals, 18+ eligibility, no financial advice, no guaranteed results, mentorship billing/cancellation terms, 1House referral disclosure, IP, liability, governing law = Texas). Refund-window bullet left as "still being finalized" since Mo hasn't decided.
- [x] **Cookie Policy — live at `/cookies`**, linked in footer (necessary/analytics/marketing cookie categories, consent banner note for EU/UK visitors)
- [x] Trading risk disclaimer — drafted, ready to use
- [x] 1House affiliate disclosure — drafted, ready to use
- [ ] **Mo's own note: have an actual attorney review Privacy Policy / TOS / Cookie Policy before publishing** — given affiliate income + e-commerce + trading content all on one site, this is worth the small cost. Flag this to Mo directly. Pages are live but visibly marked as unreviewed drafts in the meantime.
- [x] Return/Refund Policy — draft built live at `/refund-policy`, linked in footer. Covers made-to-order/final-sale items, eligible returns, damaged/defective handling, how to request, refund processing, return shipping costs. Several specifics (return window days, processing days, who eats return shipping) left as `[TBD]` placeholders pending Mo's decisions + Senegal store/payment setup. Marked as an unreviewed pre-launch draft.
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
- [x] Standard social icon links (Instagram, Facebook, TikTok, X, YouTube) — live in the footer on every page, linking out to the confirmed accounts
- [x] **Live Instagram feed embedded on the homepage** — built using SnapWidget (free tier), connected to Mo's personal account **@m0.niang** per his direction. Widget embed live below the dimension grid on the homepage (`app/components/InstagramFeed.tsx`). Refreshes ~every 15 min (free-tier limit) rather than instantly — fine for this use case. If @m0.niang is private, Mo will need to make it public (or Business/Creator) for the widget to pull posts.
  - Component renders the widget at its native SnapWidget size (480×160) inside a `ResizeObserver`-driven CSS `transform: scale()` wrapper, so it visually resizes to fit any container width without distorting SnapWidget's own internal layout (stretching the iframe's own width/height directly was tried first and warped the internal proportions).
  - **Known cosmetic issue, investigated and accepted as-is (2026-07-16):** there's a small gap (~12% of the widget's height) below the photo row. Confirmed via direct testing (embedding the widget at its exact native 480×160 size, unstretched) that this gap is baked into SnapWidget's own free-tier embed itself, not caused by our code — most likely reserved space for their "Powered by SnapWidget" attribution link, which just isn't very visible against the site's dark theme. Decision: leave as-is, not worth more engineering time on a third-party widget's fixed branding space. If it bothers Mo later, options are (a) check the SnapWidget dashboard for a "compact"/caption-off layout that might shrink it, or (b) upgrade to a paid SnapWidget plan, which may remove the attribution space.
- [x] Brand voice/tone guide captured above (Section 1)
- [ ] A handful of specific Instagram Reel links were given as potential proof/social content (1House trial, Educon 2026, "Hooping in Dallas," etc.) — worth reviewing for use as embedded testimonials/social proof later

## 6. Technical / Dev Build Tasks
- [x] Domain confirmed — **enterm0de.com, already owned** by Mo
- [x] Global layout: nav, footer, logo, fonts (Rajdhani/Montserrat) wired into Next.js
- [x] Color system set up as Tailwind/CSS variables from the confirmed palette
- [~] Responsive design pass (mobile/tablet/desktop) — done on every page built so far; keep enforcing on new pages
- [x] Image optimization — headshot (2.3MB → 152KB), both logos (2.3MB → ~150-200KB each), both trading charts (1.9-3.1MB → 75-98KB each, converted PNG → JPG). **Bug fix (2026-07-16):** homepage TRADING dimension card was still pointing at the uncompressed 1.9MB `trading-chart-1.png` instead of the 75KB `.jpg` — fixed. Also deleted the leftover uncompressed originals (`trading-chart-1.png`, `trading-chart-2.png`) and an unused duplicate headshot (`Mo-professionpicture.jpg`, 2.35MB, not referenced anywhere) from `public/images` — dead weight only, `mo-headshot.jpg` is the one actually used on `/about`.
- [x] Contact page live with Book a Call button
- [x] Analytics — GA4 + Meta Pixel scaffolding wired into the root layout (`app/components/Analytics.tsx`), reading IDs from `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_META_PIXEL_ID` env vars (see `.env.example`). **Nothing actually tracks yet — these env vars aren't set.** Need real GA4 Measurement ID + Meta Pixel ID (from whoever owns/creates those accounts) added in Vercel env vars to go live.
- [x] Favicon — rebuilt using the actual icon-only mark (`mode-logo-alt.png`, cropped) instead of the earlier cropped-from-wordmark placeholder. Still worth swapping for a vector version if Mo's designer provides one.
- [x] SEO basics — per-page meta titles/descriptions on every route (About, 1House, Trading, Performance, Contact, Privacy, Terms, Cookies), OpenGraph + Twitter card image generated from the logo, `metadataBase` set to enterm0de.com
- [x] Social links — icon row in the footer (see Section 5). Instagram feed embed still needs API access, see Section 5.
- [x] Hosting — connected to Vercel; commits pushed to `main` auto-deploy.
- [x] Intro loading screen — added a pure-CSS fallback so it can't block the site if JS is slow to load (auto-clears after 6s regardless of JS state)
- [x] Footer now carries the MØDE mark, social icons, and links to Privacy/Terms/Cookies/Refund Policy on every page
- [x] Footer build credit added — "Website built by Tracy Holbrook" linking to @szhimuptray on Instagram
- [ ] Email marketing — Mo's doc recommends **Klaviyo over Mailchimp** specifically for native Shopify integration (Senegal store)
- [ ] Payment gateway — Stripe is the likely default per Mo's doc (pairs with Shopify)

## 7. QA & Launch
- [ ] Cross-browser check (Chrome, Safari, Firefox) — not yet done on real devices/browsers
- [~] Mobile responsiveness check — code-level audit done (2026-07-16): viewport meta confirmed present, no fixed-width overflow issues found, nav hamburger/mobile menu checked, grids stack correctly at mobile widths across all pages. Still worth a real-device pass before launch.
- [x] All links working, no placeholder/lorem ipsum left — audited every internal link, external link, and mailto/tel link across all pages (2026-07-16); none broken, no leftover lorem ipsum or stray TODOs
- [~] Legal pages built and linked in footer (Privacy/Terms/Cookies/Refund Policy) — not yet attorney-reviewed
- [x] Performance check (image sizes, load time) — audited `public/images` (2026-07-16): found and fixed a real bug (homepage trading card loading an uncompressed 1.9MB PNG instead of the 75KB JPG) and removed dead-weight unused image files (see Section 6)
- [ ] Final client review/sign-off with Mo
- [ ] Go live

---

## Next up (pick up here in a new session)
- Get real GA4 + Meta Pixel IDs and add them as env vars in Vercel — the code is ready, just needs the IDs (see Section 6)
- Resolve MØDE Performance lock/unlock conflict with Mo (see Section 2 flag)
- Request Senegal Marketplace pricing/mockup from Mo
- Download Mo's trading desk photo into the repo (confirmed exists, not yet pulled in)
- Get Privacy/TOS/Cookie/Refund Policy pages attorney-reviewed, and get Mo's decision on the mentorship + Senegal refund windows
- White/black icon-only logo variations from Mo/designer (gold version already found and in use)
- Real-device cross-browser + mobile QA pass before launch (code-level audit done this session, see Section 7)

## Outstanding — waiting on Mo
1. Rest of the 1House FAQ follow-up (which specific skills/industries visitors are interested in — Mo asked to be looped in, not really a doc gap)
2. Vector logo files + white/black icon variations (if available) — gold icon-only mark already found/in use (`mode-logo-alt.png`), just need the other color variations and true vector source files
3. ~~Formal headshot photo~~ — received, live on About page
4. **Confirm: is it OK for MØDE Performance to show real photos on a teaser page, given his doc says to keep it a bare locked placeholder until unlocked?**
5. **The Senegal Marketplace pricing structure + product mockup he references as already existing somewhere**
6. EIN confirmation for M0DE Holdings LLC
7. Refund policy specifics — mentorship refund window still `[TBD]` in TOS; Senegal Marketplace return window/processing days/return-shipping-cost owner still `[TBD]` in the new `/refund-policy` draft
8. Actual downloadable photo/video files (asset list exists — hero portrait, business, trading desk, basketball action, 1House/community, travel, Senegal/culture, candid, cinematic — 9 categories — plus 5 video clip types) — currently only have links/a handful of files, not the full shot list
9. ~~Calendly link~~ — received, live on Contact page. Still need: hosting/domain access, stock photo/video subscription info (if any)
10. Attorney review of Privacy Policy / TOS / Cookie Policy before these go live
