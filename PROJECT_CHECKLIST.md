# MØDE Website — Master Project Checklist

Client: Mo Niang (MØDE) · Builder: Tracy Holbrook
Last updated: 2026-07-20, end of session — session paused by Tracy mid-work. **Everything below is written and verified locally (tsc/eslint clean) but NOT YET COMMITTED OR PUSHED.** `git status` at pause time showed a large batch of modified/untracked files spanning several sessions' worth of work (1House, Trading, Performance, and root-level image/audio/component changes) — none of it has been committed yet. See "Next up" for the exact git commands to run and the one unfinished task to pick up first.

> **New chat starting here?** Read this doc, then jump straight to "Next up" near the bottom — that's the current punch list. Everything marked `[x]` above it is written but check the git commit status before assuming it's live — see the note above.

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

---

## Next up (pick up here in a new session)

### START HERE — session paused mid-task 2026-07-20
1. **Run the git commands at the very bottom of this "Next up" section first** — a large batch of work across several sessions (1House, Trading, Performance, root-level fixes) is sitting uncommitted. Nothing is live on `main`/Vercel until this is pushed.
2. [x] **Finished 2026-07-20: added the real FAQ accordion to `/basketball-training`.** The content is fully sourced:
   - Source: Mo's original checklist doc ("M0DE Checklist filled") has a "Performance FAQ (ready for when this unlocks)" with 4 Q&As, 2 of which were `[Fill in]` placeholders. The 2026-07-20 "M0DE Performance" doc now answers both. Real FAQ content to use:
     - **Q: What ages/levels do you train?** A: All ages and skill levels — Youth MØDE for kids, Private/Small Group/Train With MØDE for developing and serious players, Hoop With MØDE and adult sessions for anyone who just wants to play. Different goals, different MØDEs.
     - **Q: Where are sessions held?** A: Based in Austin, Texas, with access to local training locations. Sessions can also be requested worldwide — see the Worldwide Booking section above.
     - **Q: Do I need experience?** A: No — sessions are built around individual skill level. (unchanged from original, still accurate)
     - **Q: How do I book?** A: Book directly through Calendly — choose your MØDE, pick a time, and confirm with payment/deposit. Worldwide/travel requests and Camps + Clinics are inquiry-based for now.
   - Implemented as "09 / FAQ" after "08 / Book Your MØDE," using the shared `Accordion` component. TypeScript, ESLint, and the full production build are clean.
3. Then re-run `git add -A` / commit / push again to include the FAQ addition.

### Still open after that
- [x] Approval received 2026-07-21 to name Alex Caruso, Jarrett Allen, Armoni Brooks, and Jamal Shead in the Performance bio; local page copy updated.
- Send Mo the drafted text about payment: recommend collecting payment/deposit directly through Calendly+Stripe (matches his own doc's rule, protects against no-shows on capped Youth MØDE slots) — confirmed he does NOT need the EIN/LLC done first, Stripe supports sole-proprietor signup with just an SSN + personal bank account, so this isn't blocked on the M0DE Holdings LLC paperwork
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

### Git commands to run now (nothing committed yet as of pause)
```
git add -A
git commit -m "Add MØDE Performance real content, 1House/Trading polish, trading desk photo, cleanup design handoff assets"
git push
```
This stages everything: modified files, the deleted `design_handoff_website_motion/` folder (assets already copied into `public/images/` and used in code — safe to remove), and all new untracked files (CoreExperiences, GoalsGrid, ProofOfJourney, lane/path photos, `mo-trading-desk.jpg`, etc.). Worth a `git status` glance after `git add -A` before committing, since this is a large batch spanning several sessions.

## Outstanding — waiting on Mo
1. Rest of the 1House FAQ follow-up (which specific skills/industries visitors are interested in — Mo asked to be looped in, not really a doc gap)
2. Vector logo files + white/black icon variations (if available) — gold icon-only mark already found/in use (`mode-logo-alt.png`), just need the other color variations and true vector source files
3. ~~Formal headshot photo~~ — received, live on About page
4. ~~Confirm: is it OK for MØDE Performance to show real photos on a teaser page~~ — resolved 2026-07-20, Mo sent full launch copy/pricing, page should be built out for real now (see Section 3)
5. **The Senegal Marketplace pricing structure + product mockup he references as already existing somewhere**
6. EIN confirmation for M0DE Holdings LLC
7. Refund policy specifics — mentorship refund window still `[TBD]` in TOS; Senegal Marketplace return window/processing days/return-shipping-cost owner still `[TBD]` in the new `/refund-policy` draft
8. Actual downloadable photo/video files (asset list exists — hero portrait, business, ~~trading desk~~, basketball action, 1House/community, travel, Senegal/culture, candid, cinematic — 9 categories — plus 5 video clip types) — trading desk photo found in Drive and added 2026-07-20 (now live in the `/trading` gallery as `mo-trading-desk.jpg`); still only have links/a handful of files for the rest, not the full shot list
9. ~~Calendly link~~ — received, live on Contact page. Still need: hosting/domain access, stock photo/video subscription info (if any)
10. Attorney review of Privacy Policy / TOS / Cookie Policy before these go live
