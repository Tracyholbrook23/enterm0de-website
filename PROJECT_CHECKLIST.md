# MØDE Website — Master Project Checklist

Client: Mo Niang (MØDE) · Builder: Tracy Holbrook
Last updated: 2026-08-24 — Mo sent an updated 7-step member onboarding script (broker signup, funded bonus account, TradeLocker setup, pre-trade learning links, Telegram groups, IRL sessions, 1House TV). Folded into `app/trading/ChooseYourPath.tsx`'s "Choose Your Path" cards per Tracy's direction: replaced the GenesisFX card outright with a LivvFX card (100% bonus match, same partnership/risk disclosure pattern as before), added a new TradeLocker setup card and a "Learn Before You Trade" card (2 video links), and expanded the Money Printers card from 2 to 4 Telegram links (added Market Bully Chat and Arin Long's channel). Updated the "Learn Alongside Mo" card copy with 1House TV's two pricing tiers ($99/mo core, $199 first month then $165/mo partner tier). Open items from this pass are logged under "Outstanding — waiting on Mo" below (items 12–15). Not yet committed/pushed — see that section for the exact git commands.
Last updated: 2026-08-19 (later still) — sitewide sweep to remove purple/blue gradients and glow-ring effects per Tracy. Confirmed with her first: this means dropping the colored gradient washes and glow shadows, not recoloring Trading away from cyan — cyan stays as Trading's accent on text/buttons/borders. Changes:
- `app/trading/ChooseYourPath.tsx` (the 5 "Choose Your Path" cards): removed the cyan mouse-follow spotlight glow, the cyan radial-gradient card background wash (flat neutral card now), the cyan glow-shadow ring on card hover, and — the actual "glow ring around buttons" Tracy flagged — the `hover:shadow-[...rgba(34,211,238,0.6)]` drop-shadow on the CTA link buttons (Locker Room, GenesisFX, etc.). The thin colored top bar is now a flat solid cyan fill instead of a gradient+blur glow.
- `app/components/DimensionCard.tsx` + `app/page.tsx`: added a `flatAccent` flag, set only on the homepage's TRADING card. That card now renders flat (no radial-gradient wash, no text-glow, no glow-shadow ring, solid-color top bar) while 1House/Performance/Marketplace keep their green/orange/red glow treatment untouched.
- `app/performance/page.tsx`: already had its purple hero gradient removed (see entry below); audited the rest of `/performance` and its sub-pages for similar purple glow-shadows — found none, no further changes needed there.
- Audited `app/trading/MarketOverview.tsx` (TradingView widget config) — its cyan is functional chart-line color, not a decorative gradient/glow; left untouched.
`tsc`, `eslint`, and a full production build all clean. Screenshotted the homepage dimension grid and the Trading page cards hovered — Trading's card/buttons are now flat while 1House/Performance/Marketplace still glow. Not yet committed/pushed.

Last updated: 2026-08-19 (later still) — removed the purple radial-gradient glow from the `/performance` (MØDE Events) hero per Tracy; it now uses the same neutral dark gradient (`linear-gradient(160deg, #171717 0%, #050505 100%)`) as the other realm pages' heroes. Purple (`#a855f7`) stays as the section's accent color on the badge/buttons/borders — only the background glow was removed. `tsc`, `eslint`, and a full production build all clean. Not yet committed/pushed.

Last updated: 2026-08-19 (later still) — simplified the 1v1 With MØDE section on `/basketball-training` per Tracy: it was too busy (divisions list, booking-application field list, a separate pricing panel with a feature list). Cut down to match the Sharpshooter/Athleticism sections' pattern — one photo, one heading, one short paragraph, one "APPLY FOR THE CHALLENGE" button. Removed the $200/$400 pricing display, the Divisions list (Recreational/College/Competitive/Pro), and the pre-payment application field list from the page (the actual application form at `/performance-inquiry/challenge` is unaffected — it still collects age/height/weight/experience/etc.). `CHALLENGE_DIVISIONS` and `CHALLENGE_APPLICATION_FIELDS` consts removed as now-unused. `tsc`, `eslint`, and a full production build all clean. Not yet committed/pushed.

Last updated: 2026-08-19 (later same day) — per Tracy's direction, trimmed `/basketball-training` down to just the three specialty programs: Sharpshooter MØDE, MØDE Athleticism, and the 1v1 Challenge. Removed the "Choose Your MØDE" selector, "Why Train With Mo" bio, "Proof of the Journey," "Different Goals. Different MØDEs.," the Core Experiences & Launch Pricing grid (Youth/Private/Hoop/Small Group/Train With MØDE), Supporting Performance Experiences, At-Home Memberships (MØDE Home/Flow), and the Worldwide/Travel section. Kept and renumbered: hero → 01 Sharpshooter → 02 Athleticism → 03 1v1 With MØDE → 04 How Booking Works → 05 Book Your MØDE (CTA buttons trimmed to just the 3 remaining programs) → 06 FAQ (trimmed/edited to match). Hero's "TRAIN FROM HOME" button removed since it pointed at the now-deleted memberships section. **The now-unused component files — `PerformanceGallery.tsx`, `CoreExperiences.tsx`, `ProofOfJourney.tsx`, `GoalsGrid.tsx` — were left in place but are no longer imported anywhere; safe to delete if this trim sticks, or repurpose if Mo wants any of that content back later.** `tsc`, `eslint`, and a full production build all clean. Not yet committed/pushed.

Last updated: 2026-08-19 — built the new "MØDE Events" section (Weekly Runs, Challenge MØDE, Challenge MØDE Himself) from Mo's "M0DE Performance" doc (shared 2026-08-16). See Section 8 below. `tsc`, `eslint`, and a full production build (`next build`) all clean. Not yet committed/pushed.

Last updated: 2026-08-05 (later same day) — confirmed with Mo via text that MØDE Collectives lives inside enterm0de.com, not a separate site. Rebuilt `/senegal` into a single "MØDE Marketplace" page with a Senegal Marketplace / MØDE Collectives tab switcher; split `/refund-policy` into a Part 1 (Collectives) / Part 2 (Senegal) structure; updated nav, homepage card, `/terms`, `/privacy` to match. Collectives has no Shopify credentials yet, so its tab always shows "Activating Soon" until env vars are added. Not yet committed/pushed; `tsc`/`eslint` not run (sandbox out of disk space) — hand-reviewed instead, verify before pushing.

Earlier same day: pulled Mo's "M0DE Collectives & M0DE Senegal" storefront copy doc into `/senegal` and `/refund-policy` (Senegal half only, before the Collectives-placement question was resolved).

Previous checkpoint: 2026-07-23 — added the new "1v1 With MØDE" section to `/basketball-training` (see Section 5f).

Previous checkpoint: 2026-07-21, end of session — paused by Tracy after committing and pushing the full working batch. **Commit `9346a75` (`Build MØDE Performance and polish realm pages`) is on `main` and `origin/main`.** TypeScript, ESLint, and the full Next.js production build were clean before the push. The only remaining local item is the intentionally untracked source-photo folder `M0de photos website/`; the optimized copies used by the site are already committed under `public/images/`.

> **New chat starting here?** Read this doc, then jump straight to "Next up" near the bottom. The latest website work is committed and pushed; confirm the Vercel deployment status before assuming it is publicly live.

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
  - [x] MØDE PERFORMANCE — confirmed this IS Basketball Training. **RESOLVED (2026-07-20): the "hold until unlocked" question is moot.** Mo shared a new Google Doc titled "M0DE Performance" (7/20, 6:39am) with full launch-ready copy: bio, college stats, elite-training-environment claims, named pro players trained alongside (Alex Caruso, Jarrett Allen, Armoni Brooks, Jamal Shead), 5 core experience tiers with launch pricing, supporting experiences (Run With MØDE, Performance Lab, Recover With MØDE, Fuel The MØDE), a Calendly booking link (`calendly.com/connect-enterm0de/m0de-performance-booking`), day-by-day booking-type recommendations, a blackout window (July 23–28, 2026 — family time, must be fully blocked), safety/minor-consent rules, website CTA structure, and a "Proof of the Journey" video section spec. Full text saved to `mode_performance_doc.txt` in this session's outputs — needs to be pulled into `/basketball-training` for real. See new pricing/copy detail below in Section 3.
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
- [x] Pricing — $99/month and $199/month tiers confirmed current by Mo via text (2026-07-17). Tier breakdown now on the page: **$99** = join any live session, all group chats, full education access across every lane, community + partner program. **$199 (Most Popular)** = everything in $99 plus AI trading tools/scanners, your own stream channel on SafeHouse (Mo's in-platform Zoom-alternative — pay-per-key access, live Q&As, tracked analytics, pre-stream quiz gating, badge unlocks), and an expanded partner program with more deals. Both pricing cards on `/1house` are now clickable, linking straight to the subscribe page. **Correction (2026-07-17):** $199 is a first-month rate only — renews at $165/month after. Now labeled on both the pricing card and the fine print under Subscribe. **Not added:** Mo mentioned a 3-day free trial promo, but said it's a limited-time thing (had ~3 days left as of that text) and to hold off until a more extensive version — don't advertise this on the site yet.
- [x] **New SafeHouse section added to `/1house` (2026-07-17)** — full explainer of what SafeHouse is (1House's in-platform live streaming/community tool), the general creator feature list (host sessions, teach any topic, earn Keys, analytics, quiz-gating, badges), a dedicated "MØDE SafeHouse" box listing Mo's own channel topics (Gold/XAUUSD education, market breakdowns, business strategy, mindset, community Q&A, basketball, behind-the-scenes), and a compliance-hedge note on the Partner Program + promotional trials (kept the "may be eligible" / "depending on eligibility" language from Mo's copy rather than overpromising).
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
- [x] **Program/service descriptions, pricing, packages, schedule/booking — full copy received 2026-07-20**, no longer held per old guideline (see Section 2 resolution). Real content still needs to be built into the page:
  - **Bio/credibility section:** Eastern Arizona College (17 PPG, First Team All-Region/Conference), Three Rivers College under Gene Bess (15 PPG led team, 5 RPG, 88% FT), college career-high 38 pts (27 pts at NCAA D-II level), Texas Pro Academy training alongside NBA/D-I/international players. **Approved 2026-07-21:** Tracy confirmed the names Alex Caruso, Jarrett Allen, Armoni Brooks, and Jamal Shead are cleared to publish; they are now live in the local page copy.
  - **"Different Goals. Different MØDEs." segmentation:** Kids, Developing Athletes, Serious Players, Adult Hoopers, Anyone Who Wants to Move — each with its own short pitch.
  - **5 core experience tiers + launch pricing:**
    1. Youth MØDE (group, ages/kids) — $30/athlete drop-in, $100/athlete 4-session pack, ~60–75 min, 6–10 athletes/group
    2. Private MØDE (1-on-1) — $75/session, $260 for 4-session pack
    3. Small Group MØDE (2–4 people) — $45/athlete/session
    4. Hoop With MØDE (Mo plays with you, no traditional training) — $50/person/session
    5. Train With MØDE (structured improvement) — $75/session, personalized packages available
  - **Supporting experiences:** Run With MØDE (movement/conditioning outside the gym, pricing varies), MØDE Performance Lab ($100 combined — film breakdown, mental performance habits, recovery/mobility education), Recover With MØDE (wellness/mobility, explicitly "not medical treatment or physical therapy"), Fuel The MØDE (general nutrition education, explicitly "not individualized diet prescription").
  - **Worldwide/travel booking structure** — standard pricing if MØDE's already in-city, custom quote to request MØDE in your city, non-refundable/defined deposit for travel bookings.
  - **Camps + Clinics** — explicitly "Activating Soon," waitlist only, not part of immediate launch.
  - **Booking system:** Calendly (`calendly.com/connect-enterm0de/m0de-performance-booking`) as the engine; public button copy should read "BOOK YOUR MØDE ⚡️" not mention Calendly by name. Day-by-day recommended use (Sat = primary youth-group day to start; Thu evening groups only after demand proven; weekdays stay appointment-based/private). **Blackout: July 23–28, 2026 — fully block, family time.** Austin availability resumes ~July 29, 2026.
  - **Scheduling rules to build in:** 15–30 min buffers between sessions, payment/deposit required to secure bookings, 24-hr cancellation policy, gym/facility fees disclosed before confirmation, waiver + emergency contact collected before participation, parent/guardian consent required for minors, photo/video consent kept separate and optional for minors, a "MØDE Flex Slot" request option for times not on the public calendar.
  - **CTA structure:** Primary — "BOOK YOUR MØDE ⚡️"; secondary — "REQUEST MY CITY 🌎"; plus goal-based buttons (I want my child to develop / I want private training / I want to hoop with MØDE / I want to improve my game / I want performance-wellness / Bring MØDE to my city).
  - **"Proof of the Journey" section** — Mo's own spec: a "See Mo in Action" module directly under his bio with embedded clips/reels, headline "DON'T JUST READ THE RÉSUMÉ. WATCH THE WORK. 🎥" and a "[VIEW MO'S BASKETBALL JOURNEY →]" link. Feeds directly into the video-sourcing plan in Section 5e below.
  - **MØDE Athlete Assessment** — flagged by Mo as a future/optional feature, not required for launch.
  - Full unedited doc text archived this session; ask Tracy for the file if it needs to be re-pulled.
- [x] **First real build pass on `/basketball-training` (2026-07-20)** — page rewritten from the "Coming Soon" placeholder into real content, following the same section-pattern as `/1house` and `/trading` (`Reveal` blocks, numbered section labels, orange `#f5a623` accent):
  - Hero badge changed from "ACTIVATING SOON" to "NOW BOOKING · AUSTIN," added a "BOOK YOUR MØDE ⚡" CTA (links to the Calendly booking link) alongside the existing "SEE PROGRAMS & PRICING" anchor link.
  - **01 / Why Train With Mo** — bio copy + a 4-stat tile row (17 PPG Eastern Arizona, 15 PPG/5 RPG/88% FT Three Rivers, 38-pt career high, 4x All-Region/All-Conference), elite-training-environment paragraph. **Updated 2026-07-21:** Alex Caruso, Jarrett Allen, Armoni Brooks, and Jamal Shead are now named in the approved local copy.
  - **02 / Proof of the Journey** — new `ProofOfJourney.tsx`, a grid of link-out cards to the 6 Instagram/YouTube clips Mo sent (2026-07-20), matching his own "Don't just read the résumé, watch the work" spec. Links straight out to the posts rather than re-hosting anything, since no clean downloadable originals exist yet (see Section 5e).
  - **03 / Different Goals. Different MØDEs.** — 5-card grid (Kids / Developing Athletes / Serious Players / Adult Hoopers / Anyone Who Wants to Move).
  - **04 / Core Experiences & Launch Pricing** — new `CoreExperiences.tsx`, 5 tilt-interactive pricing cards (Youth MØDE $30–100, Private MØDE $75–260, Small Group $45, Hoop With MØDE $50, Train With MØDE $75), each card links out to the Calendly booking URL. Reuses the same cursor-tilt/spotlight pattern as `/trading`'s `ChooseYourPath` cards (touch-safe via the same `useCanHover` gate).
  - **05 / Supporting Performance Experiences** — Run With MØDE, MØDE Performance Lab ($100), Recover With MØDE, Fuel The MØDE, each with the "not medical treatment / not individualized diet prescription" language from Mo's doc kept intact.
  - **06 / MØDE Performance Worldwide** — travel/booking-structure summary, camps+clinics "activating soon" note.
  - **07 / Book Your MØDE** — goal-based CTA button row (I want my child to develop / private training / hoop with MØDE / improve my game / performance-wellness / bring MØDE to my city → links to `/contact`), plus a closing booking panel with the Calendly link and the July 23–28 blackout note.
  - Existing `PerformanceGallery` (3-photo grid + lightbox) kept in place, now nested inside the Meet Mo section instead of standing alone.
  - **Not done yet:** the site's existing basketball FAQ (4 Q&As referenced elsewhere in this doc, with some `[Fill in]` placeholders) — that content wasn't in today's new doc and still needs to be tracked down/finalized before adding an FAQ accordion to this page, same pattern as 1House/Trading.
  - Verified: `tsc --noEmit` and `eslint app/basketball-training` both clean. Full `next build` not run this pass (prior sessions hit a sandbox-only EPERM on the build's temp-file cleanup step, unrelated to code — see Section 6/6.4 note from 2026-07-17/19).
  - **Not yet committed/pushed** — this is a first content pass in a working session; review before pushing to `main`.
- [x] **Second pass on `/basketball-training` (2026-07-20, same day) — polish + positioning fix per Tracy's review:**
  - **Emoji stripped entirely.** The first pass copied Mo's raw doc emoji (🏀📈⚡🌎🎥🧠🥗🏃🧘) straight into card icons/headings — Tracy flagged this on sight. Rest of the site (1House, Trading, Lightbox) only ever uses the plain ✓/✕ typographic symbols, never decorative color emoji, so this page was the outlier. All emoji removed from `CoreExperiences.tsx` and `page.tsx`; tier-card icons swapped for plain `01`–`05` numerals instead.
  - **Contrast fixes.** Tracy flagged the "Different Goals" cards and "Supporting Experiences" cards as flat/boring/hard to read (near-invisible `border-white/10` on `bg-white/[0.02]`, body text at 65% opacity on near-black). Goals section rebuilt as a new `GoalsGrid.tsx` using the site's existing interactive `TiltChip` component (same cursor-tilt/glow/click-toggle already used on Trading's Focus Areas) instead of flat static boxes. Supporting Experiences cards given an orange-tinted border/background and bumped body text to 80% opacity.
  - **CTA buttons fixed.** The goal-based buttons ("I Want My Child To Develop," etc.) and "Bring MØDE To My City" were outline-only on near-black and hard to read per Tracy's note — all six now have a solid tinted fill (orange for the goal buttons, white-tinted for "Bring MØDE To My City") instead of just a border.
  - **Positioning restructure**, per Mo's own doc: *"MØDE Performance should not launch as a giant menu of unrelated services. Publicly lead with four clear doors: 1. Youth Groups, 2. Private Development, 3. Hoop With MØDE, 4. Worldwide Booking."* `CoreExperiences.tsx` split into `PRIMARY_TIERS` (Youth MØDE, Private MØDE, Hoop With MØDE — the three doors that live in this grid, Worldwide Booking already has its own section) as the big tilt-cards, and `SECONDARY_TIERS` (Small Group MØDE, Train With MØDE) as a smaller "ALSO AVAILABLE" row underneath — both still book through the same Calendly link, just without equal visual weight.
  - **Added the two sections missing from the first pass:** a new "07 / How Booking Works" section (Mo's 6-step flow: Choose Your MØDE → Tell Us Your Goal → Build the Experience → Confirm → Enter MØDE → Follow-up), and a "MØDE Flex Slot" callout ("Don't see a time that works?") inside the booking section, linking to `/contact` since there's no separate request form yet. Final CTA section renumbered 07→08.
  - **Resolved 2026-07-21:** approval received to publish the named players; the bio now names Alex Caruso, Jarrett Allen, Armoni Brooks, and Jamal Shead.
  - Verified again: `tsc --noEmit` and `eslint app/basketball-training` both clean after all of the above.
  - **Still not committed/pushed to `main`** — two full passes now sitting as local/session changes; review the rendered page for real before pushing.
- [x] **1v1 With MØDE section added 2026-07-23** — new competitive 1-on-1 challenge product, $200–$300 launch pricing. Full detail in Section 5f below.

### MØDE Marketplace (formerly "Senegal Marketplace") — two Shopify stores, one page (checklist catches up 2026-08-05)
- [x] **Correction:** this section had been stale — the store is actually live at `/senegal` with a real Shopify Storefront API integration (`app/lib/shopify.ts`, cart/checkout in `SenegalStore.tsx`), not a locked "coming soon" placeholder. Updating status to match reality.
- [x] **Mo emailed a Google Doc, "M0DE Collectives & M0DE Senegal" (shared via Drive/Gmail 2026-08-04), with launch storefront copy for two stores: MØDE Collectives (modecollectives.com) and MØDE Senegal Marketplace (modesenegal.shop).** First pass only pulled the Senegal half in (see below) since it wasn't yet clear where Collectives should live:
  - New "Authentic. Sourced with intention." section added to `/senegal`, right after the hero — About Us + Product Authenticity & Sourcing Statement copy from the doc.
  - New closing fine-print block on `/senegal` — cosmetic/consumable FDA notice (shea butter, black soap, teas, baobab, moringa, etc.), a shipping-timeline line linking out to `/refund-policy`, and the brand disclaimer.
  - `/refund-policy` filled in for real using the doc's Part 2 policy: made-to-order/custom-clothing final-sale rule, a 7-day size-exchange window for ready-to-ship clothing (buyer covers return shipping), a 7-day return window for unopened skincare/consumables, a 48-hour damaged/defective/incorrect-item window, a Shipping section, and a Custom Sizing & Wedding Attire section. The old "hasn't launched yet" draft banner was replaced with an attorney-review caveat (matching Mo's own note in the doc), since the store is actually live.
  - `/terms` — corrected the "Senegal Marketplace (coming soon)" line to reflect it's live.
- [x] **Tracy texted Mo to confirm where Collectives should live — resolved same day.** Mo confirmed: MØDE Collectives is built into enterm0de.com (not a separate site), as its own section alongside Senegal. He also said the domain + a Shopify store are set up, though the link he actually shared back was the Senegal store — not confirmed to be a distinct Collectives store yet. Tracy has his Shopify account login and can pull the real domain/token herself once his Collectives store exists.
- [x] **Rebuilt `/senegal` into "MØDE Marketplace" the same day**, per Tracy's direction (umbrella rename + tabs):
  - Hero rebranded: "MØDE MARKETPLACE," eyebrow "04 / THE MARKETPLACE REALM," subhead explaining both stores live under one roof.
  - New `MarketplaceTabs.tsx` — a tab switcher ("SENEGAL MARKETPLACE" / "MØDE COLLECTIVES") that swaps the entire section stack below the hero: each tab gets its own About/authenticity copy, its own fine-print disclaimer (Collectives' copy pulled from Part 1 of Mo's doc — single-unit-drop final-sale policy, authenticity statement, Nike/Adidas/etc. non-affiliation disclaimer), and its own product grid. Senegal's tab keeps the existing photo gallery; Collectives has no gallery yet (no photos received).
  - `app/lib/shopify.ts` and `app/api/shopify/cart/route.ts` now take a `store: "senegal" | "collectives"` parameter, reading a separate pair of env vars per store (`SHOPIFY_STORE_DOMAIN`/`SHOPIFY_STOREFRONT_PRIVATE_TOKEN` for Senegal, `SHOPIFY_COLLECTIVES_STORE_DOMAIN`/`SHOPIFY_COLLECTIVES_STOREFRONT_PRIVATE_TOKEN` for Collectives — not set yet) so the two stores can go live independently.
  - `SenegalStore.tsx` generalized into a shared `MarketplaceStore` component (accent color, copy, and store key now passed as props) — filename kept as-is to avoid an unnecessary rename/orphan-file risk, noted in a code comment.
  - Collectives accent color: Electric MØDE Yellow `#F5D90A` (ties to core brand rather than inventing a 5th "realm" color). Since no Collectives Shopify credentials exist yet, that tab always renders "MØDE COLLECTIVES — ACTIVATING SOON" until the env vars are added.
  - Nav updated ("SENEGAL" → "MARKETPLACE"), homepage dimension card renamed ("SENEGAL MARKETPLACE" → "MØDE MARKETPLACE," tagline → "The Marketplace Realm," card photo also swapped to the bridal henna "wedding" shot per Tracy's request), `/terms` and `/privacy` references updated to mention both stores.
  - `/refund-policy` restructured into **Part 1 — MØDE Collectives** (final-sale-on-drops policy, wrong/defective-item window, sizing note, shipping/local pickup, pricing & availability, from Mo's doc Part 1) and **Part 2 — Senegal Marketplace** (the policy already built, renumbered 2.1–2.8).
- [ ] **Blocked on:** real Collectives Shopify store domain + Storefront API token. Tracy has Mo's Shopify login and plans to pull this herself rather than wait on him.
- [ ] **Still TBD (not answered in Mo's doc):** refund *processing* turnaround time for Senegal Marketplace — how many business days from receiving a return to issuing the refund. `/refund-policy` Section 2.5 still has a `[TBD]` placeholder for this one number.
- [ ] **Flag for Tracy:** a third, different doc exists in Drive — "MØDE Marketplace ⚡" (shared 2026-07-29) — describing an inquiry-based marketplace (text-to-order, no checkout) with broader categories (Football Apparel, Footwear, Sports Gear, Fashion) alongside the Senegal goods. That's a different model than the live Shopify checkout stores and wasn't used for this pass since the 8/4 doc is Shopify-specific and matches what's actually built. Worth confirming with Mo which direction he actually wants long-term.
- [ ] `tsc --noEmit` / `eslint` **not run this session (either pass)** — sandbox had no free disk space to boot both times. Hand-reviewed all changed files for syntax/type correctness instead. Run both for real on `app/lib/shopify.ts`, `app/api/shopify/cart/route.ts`, `app/senegal/**`, `app/refund-policy/page.tsx`, `app/terms/page.tsx`, `app/privacy/page.tsx`, `app/components/Nav.tsx`, and `app/page.tsx` before pushing.
- [ ] Not yet committed/pushed to `main`.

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
- [x] Business registration — Mo confirmed the LLC is registered as **Enter Mode Holdings LLC** (2026-07-30). Updated as the operating entity across Terms, Refund Policy, Privacy Policy, and the footer copyright line. EIN status not yet confirmed.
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

## 5b. 1House / Trading / Performance Visual Redesign (2026-07-17)
- [x] Implemented the `design_handoff_1house_trading_performance_redesign` handoff across all 3 pages — cinematic/photo-driven redesign to fix the "boring/flat" feel. Copy unchanged from live pages; Home/About/Nav/Footer untouched per handoff scope.
  - New shared components: `app/components/motion/StaggerText.tsx` (reusable per-letter hero title stagger-in, built on the existing `.letter-in` CSS keyframe already used by the homepage), `app/components/motion/Accordion.tsx` (click-to-expand FAQ rows, used on 1House + Trading).
  - **1House (`/1house`):** full 100vh hero with full-bleed photo, stagger-in "1HOUSE" title, bottom auto-scrolling lane-name ticker (reuses the existing `marquee-scroll` keyframe). Lanes rebuilt as full-bleed photo cards (`app/1house/Lanes.tsx` rewritten) with click-to-expand blurbs — **new real photos now wired in** for Financial Markets, Business Strategy, E-Commerce, Content/Branding, Real Estate, and Culinary (copied from the client's `M0de photos website` folder into `public/images/lane-*.jpg`). **Credit/Wealth Education now has a real photo too** (`lane-credit-wealth.jpg`, from `wealth:creditphpto.jpg`) — the handoff doc said none existed yet, but one showed up in this batch. **Sports Education lane deliberately does NOT use** the provided `sportsbettingphoto.jpg` — that photo is literally about sports betting (phone/betting app + soccer match), not basketball/athlete training, so it would misrepresent the lane; used the existing `basketball-photo-2.jpg` instead. Worth flagging to Mo that the sports-education photo he sent doesn't match and a real one is still needed. SafeHouse section redesigned to a two-column layout with the topic list now rendered as pill chips instead of a bullet list. Membership cards redesigned (MEMBER/PARTNER labels, large price, checkmark rows, underlined subscribe link). FAQ converted to a click-to-expand accordion.
  - **Trading (`/trading`):** same full 100vh stagger-in hero pattern (cyan accent), pull-quote restyled with a left border-rule instead of a bordered card, FAQ converted to accordion. Focus-area chips and the chart gallery/lightbox were already built to spec from an earlier session — left as-is (handoff explicitly says reuse `TiltChip`/`Lightbox` directly rather than rebuild).
  - **Performance (`/basketball-training`):** same full 100vh stagger-in hero pattern (orange accent, "ACTIVATING SOON" pill). Gallery/lightbox was already built to spec — left as-is.
  - Verified: `tsc --noEmit` and `eslint` clean; `next build` compiles, type-checks, and statically generates all 15 pages successfully (the build's own final temp-file cleanup step throws an EPERM on this sandbox's FUSE-mounted folder — an environment quirk unrelated to the code, confirmed by the compile/typecheck/page-generation stages all completing first); `next dev` serves all 3 pages with the expected content (hero titles, tickers, pricing, FAQ) present in the rendered HTML, no console errors.
  - Preserved per the handoff's "critical" callout: page wrappers stay transparent (no background color set) so the global `ElectricField` canvas (mounted once in `layout.tsx`) keeps showing through between the opaque hero/photo sections.
  - Not yet done: real-device visual QA (only verified via rendered HTML + build, not an actual screenshot pass) — worth a quick look before calling this final.

## 5c. Trading Page — "Choose Your Path" section (2026-07-19)
- [x] New section added to `/trading` (`app/trading/ChooseYourPath.tsx`), sourced from Mo's Google Doc "Trading section addition" (shared via Drive 2026-07-18). Sits right after the intro/quote block as "02 / CHOOSE YOUR PATH" — Focus/Live Markets/FAQ renumbered to 03/04/05 accordingly.
  - 4 cards: **Enter the MØDE Locker Room** (free, Telegram), **Join Money Printers** (free, 2 Telegram links — the 1House Results channel + the personal "Money Printers" team chat), **GenesisFX** (free to open account, broker referral link + the required partnership/compensation + trading-risk disclosure inline on the card), **Learn Alongside Mo** (links to 1House trading education subscribe page).
  - Styled to match the page's existing card language (same border/gradient treatment as the 1House pricing cards, same cyan `#22d3ee` accent already used throughout `/trading`).
  - **Cards now share the same interaction as the homepage dimension cards** (`DimensionCard`) — cursor-tracking 3D tilt, a radial spotlight glow that follows the mouse, an accent top bar that lights up on hover, and the same quiet hover tone. Since each card here holds multiple CTA links (unlike the single-link homepage cards), the tilt/glow lives on a wrapping div rather than the anchor itself.
  - **Photos wired in (2026-07-19):** Tracy dropped photos into `M0de photos website/`. `lockerroom.jpg`, `telegramchatmoneyprinter.jpg`, and a second-pass `genesisnewphoto.jpeg` (square GenesisFX icon, replacing an earlier thin low-res logo banner screenshot that didn't read well contained) are all now full-bleed `next/image` backgrounds on their cards — copied to `public/images/path-lockerroom.jpg`, `path-money-printers.jpg`, `path-genesisfx.jpg`. The 4th card (Learn Alongside Mo) now reuses the existing `/images/trading-chart-1.jpg` (Mo at his trading desk — same photo used in the page's own hero section) instead of a new asset, so all 4 cards are photo cards now.
  - **Revised photo treatment (2026-07-19, second pass):** first version used `DimensionCard`'s heavier scrim + always-on cyan radial wash, which made the photos barely visible at rest. Switched to the same treatment as the `/1house` Lanes cards instead — full-bleed `next/image` (`fill` + `object-cover`), a mostly-neutral gradient that's light at the top (photo reads clearly) and dark at the bottom (text stays legible), badge pinned near the top over the brighter area, title/description/links pushed down into the dark bottom zone. Cursor-tilt, hover spotlight, and the accent top bar (shared with the homepage dimension cards) are kept, just no longer washing the photo in a permanent color tint.
  - **CTA links restyled as real buttons (2026-07-19, third pass):** the links inside each card were plain colored text, easy to miss as clickable. Now rendered as bordered/tinted pill-style buttons (accent border + soft accent fill at rest, fills solid accent with dark text + lifts + glows on hover) with an arrow that nudges right on hover — same "this is clearly clickable" language as the button styling used elsewhere on the site (hero CTAs, homepage dimension card "Enter →").
  - **Title/description legibility fix (2026-07-19, fourth pass):** the plain white/80%-opacity text was hard to read directly on top of busy or light photos — worst on GenesisFX, where the logo's own light-green shapes and "GENESIS FX MARKETS" wordmark bled through and collided with our overlaid text. Title + description (and the GenesisFX disclosure) now sit inside a frosted dark panel (`bg-black/55` + `backdrop-blur-md`, near-full-opacity white text) on photo cards, which guarantees contrast no matter what's happening in the photo underneath — the bottom gradient itself was also darkened further as a second layer of insurance. CTA link buttons were already unaffected since they carry their own solid background.
  - **Toned down the cursor-tilt (2026-07-19, fifth pass):** the 3D tilt (borrowed 1:1 from the homepage dimension cards) felt like too much on these bigger, denser cards. Max tilt angle cut from 18° to 8°, hover lift/scale reduced accordingly — still reacts to the cursor, just noticeably calmer.
  - **3D tilt disabled on mobile (2026-07-19, sixth pass):** tapping a card on mobile was triggering the cursor-tilt effect and leaving it stuck mid-rotation, since touch devices fire a synthetic "hover" on first tap that the desktop-oriented mouse-tracking logic wasn't expecting. Added a `useCanHover()` check (`matchMedia("(hover: hover) and (pointer: fine)")`) that gates all three tilt event handlers — real mouse/trackpad devices get the full tilt/glow interaction unchanged, touch devices never enter the hover state at all so cards stay flat and links tap normally. Worth revisiting on `DimensionCard` (homepage) too if the same stuck-tilt bug shows up there — it uses the identical mouse-tracking pattern and wasn't touched in this pass.
  - **Restructured into an explicit 5-step sequence per Mo's direct feedback (2026-07-20):** Mo reviewed the section and forwarded feedback framing it as a numbered walkthrough rather than 4 parallel options. Card badges are now auto-generated "STEP 1"–"STEP 5" (computed from array position, so reordering the data array is all it takes to renumber). Changes per his notes:
    1. **Enter the MØDE Locker Room** — added a second link, his Instagram broadcast channel (`instagram.com/channel/Abbx9ZX8sbXKt5qz`), alongside the existing Telegram link.
    2. **Open a Free GenesisFX Account** — moved up from step 3; copy now specifies "individual account" per his wording.
    3. **Join Money Printers** — unchanged content, moved to step 3.
    4. **Schedule a Free Call with MØDE** — brand new card, wasn't in the section before. Links to his Calendly (`calendly.com/mo-enterm0de/m0de-consultation`, same booking link already live on `/contact`, month param dropped so it doesn't go stale). Uses `/images/mo-headshot.jpg` (the About-page headshot) as its photo — puts a face on the "book a call" CTA.
    5. **Learn Alongside Mo** — unchanged, Mo confirmed as "perfect." Now spans the full width as the closing card (`sm:col-span-2`) since 5 items in a 2-column grid otherwise leaves it dangling alone.
    Also added a one-line subhead under the section title ("Follow these steps to get plugged in.") to reinforce the sequential framing.
  - **Step badges enlarged (2026-07-20):** the small "STEP N" text pill wasn't reading as an ordered sequence. Replaced with a bigger circular numeral (48px, accent-filled) plus a "STEP N" label beside it — much more prominent, clearer that these are ordered steps to follow in sequence rather than a generic tag.
  - Verified: `tsc --noEmit` and `eslint` clean after the restructure.
  - Verified: `tsc --noEmit` and `eslint` clean on the new files. Full `next build` blocked in this sandbox by the same pre-existing FUSE-mount EPERM cleanup-step quirk noted in Section 6/6.4 below (not a code issue) — treating clean typecheck/lint as verification, consistent with how that was handled in the 2026-07-17 session.
- [x] **GenesisFX partnership sticker/photo** — Mo emailed `IMG_0878.jpg` (subject "GenesisFX partnership sticker") as a Gmail attachment on 2026-07-19; no attachment-download tool was available in that session so it couldn't be pulled directly. Tracy instead sourced/dropped in `genesisphoto.jpg`, then a cleaner square `genesisnewphoto.jpeg`, via the connected folder — now wired into the GenesisFX card as a full-bleed photo (see above), resolved via different photos than the original attachment.
- [x] **Trading gallery duplicate-photo cleanup (2026-07-21):** removed `trading-chart-1.jpg` from the gallery because it is already used prominently in the Trading hero and "Learn Alongside Mo" card and looked nearly identical beside `mo-trading-desk.jpg`. The gallery is now a cleaner two-shot layout using the brown desk portrait and the visually distinct gray-sweater planning shot.

## 5d. Trading hero title animation exaggerated (2026-07-19)
- [x] The "MØDE TRADING" per-letter stagger-in on `/trading` felt too subtle. `StaggerText` (`app/components/motion/StaggerText.tsx`) gained an `intensity` prop ("default" | "bold") that drives new CSS custom properties on the shared `.letter-in` keyframe (`--letter-y/scale/rot/blur/duration`, in `globals.css`) — unset on every other usage, so Home/1House/Performance heroes render pixel-identical to before. Trading's hero now passes `intensity="bold"` (bigger 64px rise, more scale-punch, a slight rotation wobble, heavier blur, slower letterDelay) for a more dramatic drop-in, without touching the shared default used elsewhere.

## 5e. Basketball video sourcing plan (2026-07-20)
- [ ] Mo emailed a batch of raw screen recordings for basketball/highlight footage (quality not great — screen recordings of Instagram, not original files). Agreed approach, in priority order:
  1. **Originals first** — ask Mo to upload any camera-roll originals still on his phone/Google Photos/iCloud into the shared Drive's Basketball folder (not email — email/IG both recompress and degrade quality).
  2. **Instagram links second** — for clips where the original no longer exists, have Mo send the IG post/reel link directly instead of screen-recording it off his phone.
  3. **Screen recordings last resort** — only use the ones already sent if nothing better is available; crop out the phone/IG chrome, keep them small/contained rather than full-bleed, add a poster image + title/description, treat as short highlight clips rather than a hero video.
  - **Edit spec (CapCut):** MP4, H.264, 1080p where possible, 30fps unless source was 60fps, vertical 1080×1920 for training reels, landscape 1920×1080 for wide sections. Do not upscale a blurry screen recording and call it 1080p — light sharpening/contrast/framing helps, can't recreate missing detail.
  - **Hosting:** don't commit large video files into the Next.js repo/GitHub. Use YouTube (unlisted) or Vimeo embeds for Phase 1; Cloudinary/Mux only if a fully custom, unbranded player is wanted later.
  - **Page layout:** one Featured Training Video up top, then a grid of 3–6 shorter vertical Training Highlight cards (labeled shooting / ball handling / footwork / conditioning, etc.), Areas of Training section, Book a Session CTA underneath. This is also literally what Mo's own "M0DE Performance" doc asks for under "Proof of the Journey" (see Section 3) — the two requests line up.
  - Texted Mo (2026-07-20): ask for originals in Drive, IG links where no original exists, and a heads-up that current clips are usable as placeholders until better footage comes in.
- [ ] **Files Mo shared via Drive on 2026-07-20 (00:14–06:51am), not yet processed:**
  - `My Movie 2.mov` — 744MB, likely an already-edited compilation (not a raw screen recording, given the size/name) — worth checking this one first, may already be usable quality
  - 8 screen recordings (`ScreenRecording_07-20-2026 00-14-03/00-14-26/00-14-56/00-15-47/00-16-15/00-16-51 (x2, .mov + .mp4)/00-18-08/00-19-24/00-19-55/00-20-57`), 9–80MB each
  - `IMG_0881.PNG`, `IMG_0883.PNG`, `IMG_0895.PNG` — small (200–420KB), likely phone screenshots, content not yet reviewed
  - `IMG_7743.HEIC` — 2.3MB, shared twice (7/16 and again 7/20), not yet reviewed
  - These are all sitting in Drive under Mo's shares — too large to pull through this session efficiently; grab directly from Drive/Finder when doing the actual video edit pass.
- [ ] Separate email same day: "Mo Niang highlights from college + basketball reels" — 4 Instagram links + 2 YouTube links of college/basketball footage, likely source material for the same Featured Video / Training Highlights section:
  - https://www.instagram.com/reel/DNBWIJGpNoQ (also sent as a Drive-doc link)
  - https://www.instagram.com/reel/C_S_20YRzan
  - https://www.instagram.com/reel/CfSVgZUrMFA
  - https://www.instagram.com/p/CS3Jb2FvKd-
  - https://youtu.be/99mdc5hYG0U
  - https://youtu.be/hkSuSY3yYOM

## 5f. 1v1 With MØDE (2026-07-23)
- [x] Mo texted a new feature idea: a competitive 1-on-1 basketball challenge against him ("1V1 WITH MØDE"), plus longer-term concepts for a public wins/losses leaderboard (by city, with highlights) and eventual bracket-style "MØDE 1v1 Takeovers" community events.
- [x] **Scope decision (Tracy, 2026-07-23):** build the launch-ready 1v1 Challenge only. Leaderboard and Takeovers are teased as one line of "coming down the line" copy in the section, not built as functional features — there's no data source/backend to populate a real leaderboard yet, and Takeovers was explicitly framed by Mo as a future idea ("could eventually build").
- [x] **New section added to `/basketball-training`** as "05 / 1V1 WITH MØDE" (inserted right after Core Experiences & Pricing; Supporting Experiences through FAQ renumbered 06→10 accordingly). Copy adapted from Mo's message with emoji stripped (site convention — see 2026-07-20 second-pass note above, this page doesn't use decorative emoji anywhere else):
  - Intro: "Think you've got game? Prove it." + the competitive-experience framing paragraph.
  - Feature checklist (✓ style, matching the "Before you confirm" booking-policy block elsewhere on the page): structured series against MØDE, choice of format, tests scoring/defense/decision-making/conditioning, optional filmed content with consent, available locally + while MØDE travels.
  - Format chips: First to 7 / First to 11 / First to 15 / Best-of series.
  - **Pricing (per Tracy's decision): displayed as the range "$200–$300"** exactly as Mo gave it, with a note that court/facility costs are separate where applicable and a filmed/content package costs more.
  - CTA: "CHALLENGE MØDE →", currently pointed at the general Calendly link (`PERFORMANCE_BOOKING_LINKS.oneOnOne` in `booking-links.ts`) since there's no dedicated 1v1 event yet — same fallback pattern used by every other tier. Swap in a real event URL once Mo creates one.
  - Also added: "I WANT TO CHALLENGE MØDE" to the goal-based CTA row in "09 / Book Your MØDE", and a new FAQ entry explaining the 1v1 Challenge in "10 / FAQ".
- [x] Verified: `tsc --noEmit` and `eslint app/basketball-training` both clean.
- [x] **Photo + visual-variety pass (2026-07-23, same day):** Tracy dropped a game photo into the repo (`public/images/1v1section picture.JPEG`, a cropped Instagram screenshot with a "10/10" carousel badge baked into the top-right corner) and flagged that the page overall "kind of all looks the same" when scrolling — every section is the same label/heading/paragraph/flat-card pattern, no photographic variety outside the hero and the existing galleries. Two things done:
  - Cleaned the photo (cropped out the Instagram carousel badge, re-encoded to `public/images/1v1-mode.jpg`, 1320×1045, 118KB) and deleted the raw screenshot's usability as a background wasn't affected — original untouched in place.
  - **Rebuilt "05 / 1V1 WITH MØDE" as a full-bleed cinematic photo section** — the photo now fills the whole section as a background (rounded-3xl, dark gradient overlay for legibility), with the copy/feature-list and the pricing/CTA each living in their own frosted glass panel (`bg-black/55` / accent-tinted `backdrop-blur-md`) nested on top of the photo, rather than the flat plain-dark-card treatment used elsewhere on the page. This mirrors the frosted-panel-over-photo pattern already used on `/trading`'s GenesisFX card, so it's consistent with the existing design system, not a new pattern.
  - **This section is meant as a preview/proof-of-concept for a broader fix** — see "Next up" for the open question on how far to take the same treatment across the rest of the page.
- [x] **Broader redesign pass, same day — Tracy confirmed "go broader now."** Picked 2 more sections and gave each a distinct composition instead of a photo (limited on unique basketball photography — the existing 3 shots are already all in the "Why Train With Mo" gallery, so reusing them again elsewhere would look repetitive rather than varied):
  - **"01 / Why Train With Mo?"** rebuilt as an asymmetric two-column layout — bio paragraphs + the photo gallery on the left, a new nested "CREDENTIALS" panel on the right (the 4 stats restyled as a stacked list with dividers instead of the old uniform 2×2/4×1 tile grid). Previously this section was a single-column stack (paragraph → stat grid → paragraph → gallery); now it reads more like a profile spread.
  - **"06 / Supporting Performance Experiences"** rebuilt from 4 identical boxes into a featured-card + list layout — MØDE Performance Lab (the only one of the four with real pricing) is now a larger highlighted card on the left, Run/Recover/Fuel With MØDE are a compact stacked list on the right. Data split into `SUPPORTING_FEATURED` + `SUPPORTING_LIST` in `page.tsx`.
  - Left untouched for now: Proof of the Journey (02), Different Goals (03), Core Experiences pricing grid (04), Worldwide (07), How Booking Works (08), Book Your MØDE (09), FAQ (10) — these already read as structurally distinct from each other (link cards / tilt-chip grid / pricing cards / numbered steps / accordion), so the "everything looks the same" complaint was really about 01 and 06 being flat text+box stacks.
- [x] Verified again: `tsc --noEmit` and `eslint app/basketball-training` both clean after the redesign pass.
- [ ] **Not yet committed/pushed to `main`.**
- [ ] Next: ask Mo for a dedicated Calendly event (with its own price/deposit) for the 1v1 Challenge, distinct from the general booking link. Revisit the leaderboard/Takeovers build-out once Mo has actual match results to populate it with. Take a real look at the rendered page (desktop + mobile) before pushing — this session's changes were verified via typecheck/lint only, not a visual pass.

## 5g. Sharpshooter MØDE + MØDE Athleticism (2026-07-23)
- [x] Mo emailed a Google Doc ("Sharpshooter M0DE & athleticism M0DE," shared via Drive 2026-07-23) asking for two new specialty pathway sections on `/basketball-training`, beyond general training. Full doc pulled via the Gmail/Drive connectors this session (`docs.google.com/document/d/1c7oSKmeK91IOcNgbVQYlWkzir3KuPp38WKT73t8WbQs`).
- [x] **Both sections built**, inserted as "04 / SHARPSHOOTER MØDE" and "05 / MØDE ATHLETICISM" — right after "03 / Different Goals. Different MØDEs." and before "06 / Core Experiences & Pricing" (renumbered 06→12 accordingly, previously 04→10). Copy taken directly from Mo's doc:
  - **Sharpshooter MØDE:** "Sharpen your shot. Find your spots. Become a threat." intro paragraph, a 7-item "What We Sharpen" card grid (mechanics, game-speed shooting, shot creation, range, footwork, IQ/shot selection, confidence under pressure), the "Identify the target..." mindset line as a pull-quote (same left-border-rule `blockquote` style already used on `/trading`), and CTA buttons "Enter Sharpshooter MØDE" / "Book Shooting Training."
  - **MØDE Athleticism:** "Build your bounce. Move better. Play above the rim." intro (includes Mo's "6'2" athlete capable of explosive and advanced dunks" line), a 7-item "What We Develop" card grid (vertical jump, jump technique, explosiveness, speed/agility, body control, mobility, strength/power), a **Dunk Development progression** rendered as a chip-and-arrow ladder (Rim Touch → Consistent Rim Finishes → One-Hand → Two-Hand → Off-One/Off-Two Foot → Advanced Progressions — a new visual composition, not reused from elsewhere on the page), the "We're not chasing random exercises..." closing line, and CTA buttons "Unlock Your Athleticism" / "Book Athleticism Training."
  - Also added "I Want To Sharpen My Shot" and "I Want To Build My Athleticism" to the goal-based CTA row in "11 / Book Your MØDE."
  - New `sharpshooter` and `athleticism` keys added to `booking-links.ts`, both falling back to the general Calendly link (no dedicated events exist yet for either track — same fallback pattern as every other tier).
- [x] **Scope decision:** Mo's doc also proposed reflowing the *entire* Performance page into 7 sequential tracks (Complete Player Development → Sharpshooter → Athleticism → **Basketball IQ + Film** → **Performance + Recovery** → **Mindset + Confidence** → **Athlete Lifestyle**) plus a closing "FIND YOUR MØDE" section. **Only Sharpshooter and Athleticism were built** — those are the only two tracks with actual copy behind them. Basketball IQ + Film, Mindset + Confidence, and Athlete Lifestyle are named only in Mo's outline with no real content yet, so they weren't fabricated. The existing "09 / Worldwide," "10 / How Booking Works," and "11 / Book Your MØDE" sections already cover the closing-CTA role Mo's "FIND YOUR MØDE" section would have played, so that wasn't duplicated either.
- [x] Verified: `tsc --noEmit` and `eslint app/basketball-training` both clean.
- [ ] **Not yet committed/pushed to `main`.**
- [x] **Real Calendly events wired in (2026-07-23):** Mo sent 3 dedicated event links, replacing the general-booking fallbacks in `booking-links.ts`:
  - `oneOnOne` → `https://calendly.com/connect-enterm0de/1v1-challenge` ("🏀 1v1 Challenge")
  - `sharpshooter` → `https://calendly.com/connect-enterm0de/sharpshooter-mode` ("🎯 Sharpshooter MØDE")
  - `athleticism` → `https://calendly.com/connect-enterm0de/mode-athleticism` ("🚀 MØDE Athleticism")
  All 3 verified live and correctly titled before wiring in. `tsc`/`eslint` clean.
- [ ] Next: if Mo pushes on the full 7-track reflow, get the actual copy for Basketball IQ/Film, Mindset/Confidence, and Athlete Lifestyle before building those out — don't invent content for them.

## 5h. Placeholder hero video (2026-07-23)
- [x] Tracy asked about getting a Nike-style short video for the site (referencing Nike.com's autoplaying hero video treatment) and confirmed a placeholder is fine for now, to be swapped for real MØDE footage later.
- [x] **Hero photo on `/basketball-training` replaced with an autoplaying, looped, muted background video.** Placeholder clip: "Man bouncing a basketball ball" from Mixkit (https://mixkit.co/free-stock-video/man-bouncing-a-basketball-ball-2272/), licensed under the **Mixkit Stock Video Free License, which explicitly permits commercial use** — checked before downloading, since some Mixkit clips are personal-use-only ("Mixkit Restricted License") and wouldn't be legal to use on a commercial site even temporarily. Saved locally at `public/videos/hero-placeholder.mp4` (1280×720, h264, 22.75s, 6.7MB). `basketball-photo-1.jpg` stays wired in as the `<video poster>` so the hero still looks correct before the clip loads or on any device that can't autoplay video.
- [x] **Chose faceless-ish action b-roll over a close-up portrait** — this is a tracking/slow-motion shot of a generic person bouncing a ball, not a stock model's face front-and-center, to avoid the risk of a site visitor mistaking a stock actor for Mo.
- [x] Verified: `tsc --noEmit` and `eslint app/basketball-training` both clean.
- [ ] **Flag: this conflicts with the hosting policy already set in Section 5e** ("don't commit large video files into the Next.js repo/GitHub — use YouTube/Vimeo embeds"). 6.7MB is small enough not to be a real problem today, but don't let more local video files pile up in `public/videos/` — once real MØDE footage is ready, move to a hosted embed (YouTube unlisted / Vimeo) rather than adding more local video files.
- [ ] **Not yet committed/pushed to `main`.**
- [ ] Next: swap `hero-placeholder.mp4` for real footage once `My Movie 2.mov` or Mo's camera-roll originals are reviewed and edited per the Section 5e plan.

## 5i. Sharpshooter/Athleticism "more exciting" pass (2026-07-23)
- [x] Tracy saw the Sharpshooter MØDE section rendered locally and flagged it as flat/static — asked for more excitement, animation, and photo/video. Two things done:
  - **New `AnimatedFeatureGrid.tsx` component** — the "What We Sharpen" / "What We Develop" card grids on both new specialty sections now use cursor-tracking 3D tilt + a radial spotlight glow + a hover tone, same interaction language as `CoreExperiences.tsx`'s pricing cards and `/trading`'s `ChooseYourPath` cards, just lighter (no image/price/CTA, just a numbered title + description). Touch-safe via the same `useCanHover()` gate used everywhere else on the site. Previously these were static bordered boxes with no interactivity at all.
  - **Video-backed intro panels** — the heading + intro paragraph on both sections now sit in a frosted-text-over-video panel (same full-bleed-media + nested-panel language as 05/1v1), instead of plain text directly on the dark background. Two more commercially-licensed Mixkit placeholder clips added, both verified as the **Mixkit Stock Video Free License (commercial use permitted)** before downloading, same check as the hero video:
    - `public/videos/sharpshooter-placeholder.mp4` — originally "Skilled basketball player shooting baskets, training alone" (Mixkit 44448), 1280×720, 6s, 1.9MB. **Swapped out same day, see below.**
    - `public/videos/athleticism-placeholder.mp4` — originally "Amateur basketball player doing a slam dunk" (Mixkit 2273), 1280×720, 19s, 5.7MB. **Swapped out same day, see below.**
- [x] Verified: `tsc --noEmit` and `eslint app/basketball-training` both clean.
- [x] **Video swap, same day:** Tracy asked to move the shooting clip out of the Sharpshooter spot into Athleticism ("Build Your Bounce"), and find a *different* shooting clip for the now-empty Sharpshooter spot rather than reuse it. Done:
  - `athleticism-placeholder.mp4` is now the former Sharpshooter clip (Mixkit 44448, "Skilled basketball player shooting baskets, training alone").
  - `sharpshooter-placeholder.mp4` is now a different shooting clip — Mixkit 44447, "Basketball player shooting baskets while training alone" (https://mixkit.co/free-stock-video/basketball-player-shooting-baskets-while-training-alone-44447/), same commercial-use Mixkit Stock Video Free License, verified before downloading. 1280×720, 7.6s, 2.2MB.
  - The old slam-dunk clip that used to live at `athleticism-placeholder.mp4` was deleted — had to request delete permission via `allow_cowork_file_delete` since files in this workspace folder are protected once written.
  - Filenames referenced in `page.tsx` didn't change, only file contents were swapped, so no code edits were needed for this step.
- [x] Verified again: `tsc --noEmit` and `eslint app/basketball-training` both clean.
- [ ] **`public/videos/` now has 3 placeholder files (~10.9MB total)** — still small enough to not be a real repo-bloat problem, but this is the second reminder (see 5h) not to let more pile up. Move to hosted embeds once real footage replaces these.
- [x] **Poster-image fix, same day:** Tracy noticed the hero (and by extension the two new video panels) briefly showed Mo's real photo before cutting to the stock placeholder video of someone else — correctly flagged as the same "could be mistaken for Mo" risk raised earlier. Removed the `basketball-photo-1.jpg`/`basketball-photo-2.jpg` `<video poster>` attributes from all 3 video elements (hero, Sharpshooter panel, Athleticism panel); replaced with a neutral dark gradient (`linear-gradient(160deg, #171717 0%, #050505 100%)`, matching the site's own void-black/graphite palette) on the containing element so nothing implies "this is Mo" before the placeholder clip loads.
- [x] **Copy fix, same day:** Tracy flagged that MØDE Performance is based in Austin and expanding, not worldwide yet. Swept every "worldwide" claim on the page and corrected it: metadata description, hero subhead, the 1v1 feature list, both FAQ answers ("Where are sessions held?" and "How do I book?"), the booking-steps copy, and the "09 / MØDE PERFORMANCE WORLDWIDE" eyebrow label (now "09 / MØDE PERFORMANCE ON THE ROAD"). The section's own body copy underneath was already accurately worded ("may also request sessions in other cities... if MØDE is already traveling") so that was left as-is — only the overstated "worldwide" language around it was fixed.
- [x] Verified: `tsc --noEmit` and `eslint app/basketball-training` both clean.
- [ ] **Not yet committed/pushed to `main`.**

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
- [x] **Lightning-strike sound added to the intro (2026-07-17)** — `app/lib/audio.ts` gained `playLightningStrike()`, a synthesized filtered-noise crack + low thunder rumble (same procedural, no-audio-file approach as the existing hover/click tones). Wired into `IntroSequence.tsx` at 5 beats (156/416/702/1040/1768ms) matching the existing flicker/flash CSS keyframes. **Known limitation:** browser autoplay policy blocks sound until the page has had a user gesture, so this is silent on a cold first load in Chrome/Safari — only audible once the visitor has already interacted with the page this session. Tracy opted to accept this rather than add a "tap to enter" gate.
- [x] **Live market data widgets added (2026-07-17)** — real, live prices via TradingView's free embeddable widgets (same tech 1House's own app is built on, per the screenshot Tracy shared — same free-embed pattern already used for the Instagram feed). New shared wrapper: `app/components/media/TradingViewWidget.tsx`. **1House page:** a "Markets at a glance" Ticker Tape strip (Gold/XAUUSD, EUR/USD, GBP/USD, S&P 500, Nasdaq, Bitcoin) just below the hero. **Trading page:** a full tabbed Market Overview widget ("03 / LIVE MARKETS" — Forex/Commodities/Crypto/Indices tabs, Gold/XAUUSD front and center, tinted to the page's cyan accent) between Focus Areas and the photo gallery. No API key or backend needed; TradingView's own small attribution link is baked into the widget per their free-tier terms.

## 7. QA & Launch
- [ ] Cross-browser check (Chrome, Safari, Firefox) — not yet done on real devices/browsers
- [~] Mobile responsiveness check — code-level audit done (2026-07-16): viewport meta confirmed present, no fixed-width overflow issues found, nav hamburger/mobile menu checked, grids stack correctly at mobile widths across all pages. Still worth a real-device pass before launch.
- [x] All links working, no placeholder/lorem ipsum left — audited every internal link, external link, and mailto/tel link across all pages (2026-07-16); none broken, no leftover lorem ipsum or stray TODOs
- [~] Legal pages built and linked in footer (Privacy/Terms/Cookies/Refund Policy) — not yet attorney-reviewed
- [x] Performance check (image sizes, load time) — audited `public/images` (2026-07-16): found and fixed a real bug (homepage trading card loading an uncompressed 1.9MB PNG instead of the 75KB JPG) and removed dead-weight unused image files (see Section 6)
- [ ] Final client review/sign-off with Mo
- [ ] Go live

## 8. MØDE Events — Weekly Runs, Challenge MØDE (new section, 2026-08-19)
Deliberately separate from the existing `/basketball-training` "MØDE Performance" training pages (per Tracy's direction) — this is a new, distinct community/events initiative, not a replacement. The existing training-style "Challenge MØDE" 1v1 (`/performance-inquiry/challenge`, linked from `/basketball-training`) was left untouched.

Sourced from Mo's Google Doc **"M0DE Performance"** (shared via Drive, 2026-08-16) — full event spec: weekly pickup runs, a ticketed Challenge MØDE bracket, and a public "Challenge MØDE Himself" 1v1 submission.

- [x] New nav item **EVENTS** → `/performance` added (`app/components/Nav.tsx`), alongside the existing PERFORMANCE → `/basketball-training` item.
- [x] `/performance` — landing page, 7 numbered sections per Mo's doc (Weekly Runs, Challenge Clips, Challenge MØDE, Challenge MØDE Himself, What to Expect, Past Challenges, Train at Home) plus an FAQ accordion. Reuses the homepage's `InstagramFeed` (SnapWidget, @m0.niang) for the Challenge Clips section since Mo didn't specify a different account.
- [x] `/performance/apply` — Weekly Run application form (name/email/phone, experience level, where you've played, why you want in).
- [x] `/performance/register` — Challenge MØDE competitor registration (format, teammates, experience, footage link).
- [x] `/performance/tickets` — ticket info + request form (Spectator $15 / Competitor $25 / VIP $35). No live ticketing/payment yet — forms hand off by email, matching the "email handoff for now" decision.
- [x] `/performance/challenge` — "Challenge MØDE Himself" submission, using Mo's own 6-question spec (name, phone/IG, why MØDE should take it seriously, experience level, footage link, availability).
- [x] `/performance/policies` — consolidated event policies (Rules & Format, Waiver, Code of Conduct, Refund & Cancellation, Photo/Video Release, FAQ, Contact), with `#rules`/`#waiver`/`#refund`/`#faq` anchors per Mo's own "one policies page, multiple anchors" structure logic. Flagged as an unreviewed draft, same as the site's other legal pages.
- [x] All 4 forms share one `EventForm.tsx` client component, posting to the same Formspree endpoint already wired to MØDE's inbox (`app/performance-inquiry/[type]/InquiryForm.tsx` uses the same one) — no new backend/API needed.
- [x] New purple accent (`#a855f7`) picked for this section since green/orange/cyan/red/gold are already claimed by 1House/Performance/Trading/Senegal/About.

**Flags for Mo — needs his input before this is really launch-ready:**
1. **Naming collision:** his doc's own hero title is "MØDE Performance" — same phrase already used everywhere on `/basketball-training`. Built the new hero as "MØDE Events" instead to keep the two pages distinguishable; confirm this is OK or get his preferred name.
2. **Weekly Run application form is incomplete.** His doc's "Application Form" bracket only lists 5 fields (Name/Contact/Experience Level/Where You've Played/Why You Want In) — those are what's built. But the doc also has orphaned reviewer notes referencing "#5/#6/#8" and "#9" (a filming-consent question) that imply a longer, ~9-question form that didn't make it into the doc intact. Ask Mo for the full original list before assuming the 5-field version is final.
3. **No event date yet.** "Next Challenge MØDE: [TBA]" in his doc — tickets/register pages currently read as a waitlist ("MØDE will follow up once a date is announced"). Update once he sets one.
4. Ticketing/ ideally the doc says forms should run through "the same Eventbrite/RunCheck setup" Tracy uses for RSVPs — not connected yet (Tracy has no live Eventbrite credentials for this project); revisit once/if Mo wants real online payment instead of the email-handoff forms.
5. "Train at Home" ($29/mo, Section 7 of his doc) overlaps with the existing MØDE Home/Flow memberships already teased on `/basketball-training` — built as a simple "Activating Soon" pointer to that section rather than a duplicate build. Confirm with Mo whether these are the same product or two different things.
6. Garbled emoji in the source doc (ð / ð️ icons) were dropped — this site never uses decorative emoji (see Section 3 note on `CoreExperiences.tsx`), so plain text/numerals were used instead, consistent with the rest of the site.

**Not yet done:** cross-browser/real-device QA pass (same gap as the rest of the site, Section 7); commit + push to `main`.

---

## Next up (pick up here in a new session)

### START HERE — session paused 2026-07-23
1. **`/basketball-training` got a full pass this session (see Sections 5f/5g) — review the rendered page (desktop + mobile), then commit and push.** `tsc`/`eslint` clean throughout every step; not yet in git. Changes in order: new "1v1 With MØDE" section (full-bleed photo, nested frosted panels); a visual-variety redesign of "Why Train With Mo" (asymmetric bio/credentials split) and "Supporting Experiences" (featured card + list); then two brand-new specialty sections, "Sharpshooter MØDE" and "MØDE Athleticism," pulled from a Google Doc Mo shared today. Page is now 12 numbered sections, up from 10 at the start of the session.
2. Ask Mo for dedicated Calendly events for: the 1v1 Challenge, Sharpshooter MØDE, and MØDE Athleticism (all three currently fall back to the general booking link in `booking-links.ts`).
3. Leaderboard and "1v1 Takeovers" are intentionally not built yet — only teased in the section copy. Revisit once Mo has real match results and confirms he wants a public leaderboard.
4. Mo's Sharpshooter/Athleticism doc also proposed reflowing the whole page into 7 tracks ending in a "FIND YOUR MØDE" section — only the 2 tracks with real copy got built (see 5g). If Mo wants the rest (Basketball IQ+Film, Mindset+Confidence, Athlete Lifestyle), get actual content from him first.
5. If the visual-variety fix lands well, consider the same treatment for other pages that share this same flat-card pattern (`/1house`, `/trading` already got a photo-driven redesign pass on 2026-07-17 — worth a fresh look with the same eye).

### Previous checkpoint — session paused cleanly 2026-07-21
1. **Confirm the Vercel deployment for commit `9346a75` succeeded.** The repository is clean except for the intentionally untracked `M0de photos website/` source folder.
2. [x] **Finished: added the real FAQ accordion to `/basketball-training`.** The content is fully sourced:
   - Source: Mo's original checklist doc ("M0DE Checklist filled") has a "Performance FAQ (ready for when this unlocks)" with 4 Q&As, 2 of which were `[Fill in]` placeholders. The 2026-07-20 "M0DE Performance" doc now answers both. Real FAQ content to use:
     - **Q: What ages/levels do you train?** A: All ages and skill levels — Youth MØDE for kids, Private/Small Group/Train With MØDE for developing and serious players, Hoop With MØDE and adult sessions for anyone who just wants to play. Different goals, different MØDEs.
     - **Q: Where are sessions held?** A: Based in Austin, Texas, with access to local training locations. Sessions can also be requested worldwide — see the Worldwide Booking section above.
     - **Q: Do I need experience?** A: No — sessions are built around individual skill level. (unchanged from original, still accurate)
     - **Q: How do I book?** A: Book directly through Calendly — choose your MØDE, pick a time, and confirm with payment/deposit. Worldwide/travel requests and Camps + Clinics are inquiry-based for now.
   - Implemented as "09 / FAQ" after "08 / Book Your MØDE," using the shared `Accordion` component. TypeScript, ESLint, and the full production build are clean.
3. [x] The full batch, including the FAQ, inquiry routes, named-player copy, 1House/Trading polish, and supporting assets, was committed and pushed to `main` as `9346a75`.

### Still open after that
- [x] Approval received 2026-07-21 to name Alex Caruso, Jarrett Allen, Armoni Brooks, and Jamal Shead in the Performance bio; local page copy updated.
- [x] **Stripe confirmed connected to Calendly (per Tracy, 2026-07-23)** — payment/deposit collection should already work on any Calendly event type Mo sets up with it enabled. Still waiting on Mo to actually create dedicated event types (with Stripe payment turned on) for 1v1 Challenge, Sharpshooter MØDE, and MØDE Athleticism — texted him 2026-07-23 asking for the 3 links. Once he sends them, replace the fallback URLs in `app/basketball-training/booking-links.ts` and test each checkout end to end.
- Sort and process the basketball video batch Mo sent 2026-07-20 (screen recordings + `My Movie 2.mov` + IG/YouTube links) per the sourcing plan in Section 5e; text sent to Mo asking for originals/IG links where available
- [~] Dedicated Performance inquiry paths built at `/performance-inquiry/city`, `/performance-inquiry/flex`, and `/performance-inquiry/waitlist`. Each collects contact, athlete/group, location, timing, and goal details, then prepares a complete email to `connect@enterm0de.com`. Replace the email-app handoff with a direct form-delivery service/API when an inbox provider is selected.
- [x] Centralized service-specific Calendly destinations in `app/basketball-training/booking-links.ts`; every pricing card and goal CTA now has its own mapping key. They safely fall back to the current general Performance booking URL until Mo sends the final paid event links.
- [x] Added visible booking-policy guidance covering payment/deposit, 24-hour cancellation, facility fees, waiver/emergency contact, guardian authorization, and separate optional media consent for minors.
- Ask Mo whether each "I Want ___" goal-button should route to a specific Calendly event type — right now they all point to the same single booking link since that's the only one he's given us
- No photo yet for the "Learn Alongside Mo" card on `/trading` — currently a plain accent-gradient card, ask Mo if he wants one
- Get real GA4 + Meta Pixel IDs and add them as env vars in Vercel — the code is ready, just needs the IDs (see Section 6)
- Request Senegal Marketplace pricing/mockup from Mo
- Get Privacy/TOS/Cookie/Refund Policy pages attorney-reviewed, and get Mo's decision on the mentorship + Senegal refund windows
- White/black icon-only logo variations from Mo/designer (gold version already found and in use)
- Real-device cross-browser + mobile QA pass before launch (code-level audit done this session, see Section 7)

### Git state at pause
- `main` and `origin/main` both point to `9346a75`.
- Only `M0de photos website/` remains untracked; it is a local source/duplicate folder and was deliberately excluded from the commit.
- This checklist update itself was made after that commit and will need to be committed in the next session if it is not committed before closing.

## Outstanding — waiting on Mo
1. Rest of the 1House FAQ follow-up (which specific skills/industries visitors are interested in — Mo asked to be looped in, not really a doc gap)
2. Vector logo files + white/black icon variations (if available) — gold icon-only mark already found/in use (`mode-logo-alt.png`), just need the other color variations and true vector source files
3. ~~Formal headshot photo~~ — received, live on About page
4. ~~Confirm: is it OK for MØDE Performance to show real photos on a teaser page~~ — resolved 2026-07-20, Mo sent full launch copy/pricing, page should be built out for real now (see Section 3)
5. ~~The Senegal Marketplace pricing structure + product mockup~~ — resolved 2026-08-04/05: Mo sent the "M0DE Collectives & M0DE Senegal" storefront copy doc (pricing itself lives in the already-connected Shopify catalog); copy pulled into `/senegal` and `/refund-policy` (see Section 3). Still open: confirm with Mo whether the separate "MØDE Marketplace ⚡" inquiry-based doc (2026-07-29) is a competing direction or outdated.
6. EIN confirmation for Enter Mode Holdings LLC
7. Refund policy specifics — mentorship refund window still `[TBD]` in TOS; Senegal Marketplace return window and return-shipping-cost owner now filled in from Mo's 8/4 doc (see Section 3) — only refund *processing* turnaround (days) is still `[TBD]` in `/refund-policy`
8. Actual downloadable photo/video files (asset list exists — hero portrait, business, ~~trading desk~~, basketball action, 1House/community, travel, Senegal/culture, candid, cinematic — 9 categories — plus 5 video clip types) — trading desk photo found in Drive and added 2026-07-20 (now live in the `/trading` gallery as `mo-trading-desk.jpg`); still only have links/a handful of files for the rest, not the full shot list
9. ~~Calendly link~~ — received, live on Contact page. Still need: hosting/domain access, stock photo/video subscription info (if any)
10. Attorney review of Privacy Policy / TOS / Cookie Policy before these go live
11. **New (2026-08-19):** the real, complete Weekly Run application questions (his doc's list appears cut short — see Section 8, flag 2), a confirmed Challenge MØDE date/venue, and a decision on whether "Train at Home" is the same product as the existing MØDE Home/Flow memberships
12. **New (2026-08-24):** Mo's onboarding script told users to sign up for LivvFX in "a private browser" and select "other" for country. That reads as instructing visitors to get around the broker's own country/KYC screen, so it was left out of the public `/trading` copy — flag this to Mo directly and get the actual reasoning (legit regional-access workaround vs. something that shouldn't be on a public account-signup flow at all) before it goes anywhere else.
13. A LivvFX photo/logo asset — the new LivvFX card currently renders as a flat card with no image (same fallback style already used elsewhere), unlike the Locker Room/Money Printers/Free Call cards which have photos.
14. Confirm the two "Learn Before You Trade" links (`boards.com/a/...`) are the final public-facing learning content — unfamiliar domain, added verbatim from Mo's message without independent verification of what's actually hosted there.
15. Mo's script's "Pull Up in Person — Live Trading Sessions" step links to `enterm0de.com/trading` itself, i.e. the page it would live on — skipped as a card since it'd link to itself. Ask Mo if this needs its own events/RSVP section instead.
