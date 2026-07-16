# Handoff: MØDE Website Motion System

## Overview
An enhanced, motion-forward version of the MØDE marketing site (enterm0de.com): a live particle/lightning background, scroll-reveal animations, magnetic/3D-tilt hover interactions, crossfade page transitions, a client-facing "Motion: Bold/Subtle" toggle, and subtle synthesized hover sound cues — applied consistently across the Home page and all four inner pages (1House, Trading, Performance, About). Goal: make the existing site feel more premium and alive without adding clutter.

## About the Design Files
The bundled file (`MODE Homepage Motion Concept.dc.html`) is a **design reference prototype built in HTML/CSS/JS** — it demonstrates exact look, motion timing, and interaction behavior. It is NOT production code to paste into the Next.js app. The task is to **recreate this design inside the existing Next.js/Tailwind/React codebase** (`enterm0de-website`), reusing its existing pages (`app/page.tsx`, `app/1house/page.tsx`, `app/trading/page.tsx`, `app/basketball-training/page.tsx`, `app/about/page.tsx`), `Nav`/`Footer` components, and the existing `ElectricField` canvas component as the base for the particle background (the prototype's canvas logic was adapted directly from it — same physics/constants).

Open the `.dc.html` file directly in a browser to see it live (it's a self-contained single file); or view the referenced screenshots if included.

## Fidelity
**High-fidelity.** Colors, type, spacing, and motion timings below are final — implement pixel- and timing-accurate. Layout content (copy, data) matches the current live site 1:1 except where explicitly changed by this design (see per-page notes).

## Screens / Views

### 1. Home
- **Purpose**: Landing / realm-selector, entry point to the 4 dimensions.
- **Layout**: Full-viewport hero (flex column, centered) → scroll-reveal statement section → 4-card responsive grid (`repeat(auto-fit, minmax(min(240px,100%),1fr))`, gap 22px, max-width 1240px) → full-bleed marquee band → CTA section.
- **Hero**: MØDE logo image (clamp 90–160px tall, drop-shadow glow `0 0 40px rgba(245,217,10,.4)`), then "ENTER MØDE" headline (Rajdhani 700, clamp(40px,7vw,88px), letter-spacing .06em) with **per-letter stagger-in animation** (each letter: `opacity:0→1, translateY(28px→0), blur(8px→0)`, 0.6s cubic-bezier(.2,.8,.2,1), delay increments of ~0.04s per letter; the "Ø" is electric-yellow `#f5d90a`, rest white). Tagline "MORE OPPORTUNITIES DETERMINE EVERYTHING" (voltage-gold `#d9a900`, letter-spacing .35em). Sub-copy "One realm. Multiple lanes. Choose your dimension." (white 70%). A bouncing "SCROLL ⌄" cue at the bottom, fades out as user scrolls (see Interactions).
- **Statement section**: "CHOOSE YOUR DIMENSION" (gold, .35em tracking) + "Four lanes. One realm. Pick where you enter." (Rajdhani 700, clamp(28px,5vw,54px)) — fades/slides up on scroll into view.
- **Dimension cards** (×4: 1House #01 green `#3ddc84`, Trading #02 cyan `#22d3ee`, MØDE Performance #03 orange `#f5a623`, Senegal Marketplace #04 red `#e6483c`/locked): each is a 20px-radius card, min-height 270px, padding 26px 22px. At rest: colored radial-gradient tint background (`radial-gradient(circle at 30% 10%, accent@32%, transparent 70%), #171717`), accent border @ 55% opacity, resting colored drop-shadow (`0 18px 40px -22px accent@50%`), 5px glowing accent top bar. On hover: border/background/shadow intensify (accent @ 85%/50%/65%), a radial glow tracks the cursor position inside the card, and the whole card does a **3D cursor-tilt** (see Interactions) plus lifts via `translateZ(40px) scale(1.04)`. Content: index number (top-right, glowing text-shadow), name (Rajdhani 700 21px, glow text-shadow), tagline, optional subline, "Enter →" cta (arrow slides right 4px on hover). Locked card: desaturated, "Activating Soon" pill, not clickable, cursor `not-allowed`.
- **Marquee**: outlined (not filled) repeating text "MORE OPPORTUNITIES DETERMINE EVERYTHING •", infinite linear scroll, 20s loop, `-webkit-text-stroke: 1px rgba(245,217,10,.45)`, fill `rgba(245,245,245,.06)`.
- **CTA**: "Ready to enter?" heading + pill button "CONTACT US →" (gold→yellow gradient fill, dark text) with a **magnetic hover** effect (button translates toward cursor, capped, 0.3× offset).

### 2. 1House
- **Hero**: full-bleed section, ~80vh, radial green glow background (`radial-gradient(circle at 78% 30%, rgba(61,220,132,.14), transparent 60%), #050505`), a giant faint ghost "01" numeral watermark (font-size clamp(220px,32vw,440px), color `rgba(61,220,132,.05)`), left-aligned content: small 72px logo image, "THE OPPORTUNITY REALM" label (green), giant "1HOUSE" title (clamp(52px,10vw,130px)), description. Corner tag bottom-right "01 / THE OPPORTUNITY REALM". Vertical accent divider line on the left.
- **Lanes**: interactive grid (8 items: Financial Markets, Business Strategy, E-Commerce/TikTok Shop, Content/Branding, Real Estate, Credit/Wealth Education, Culinary, Sports Education), checkerboard vertical offset (even items 0px, odd items 16px translateY), each item has a faint giant number watermark bottom-right, a small numbered label, and the name. **Fully interactive** (see Interactions): 3D cursor-tilt on hover, plays a hover tone, and is click-toggleable into a "spotlighted" state (gold border/glow/scale) that persists until toggled off or another lane is picked. Caption above: "Tap a lane to spotlight it".
- **Membership**: two pricing cards ($99/mo, $199/mo), neutral card style (no accent color) — the $199 card has a "MOST POPULAR" pill badge (white pill, dark text) but otherwise matches the $99 card exactly (client explicitly rejected colored/glowing accents here). "SUBSCRIBE →" pill link (green outline) + fine print.
- **FAQ**: standard Q/A stack, left-aligned, 5 items (content unchanged from live site).
- Back link: "← BACK TO THE REALM" (gold, triggers crossfade to Home).

### 3. Trading
- **Hero**: full-bleed ~88vh section with `trading-chart-1.jpg` as a darkened background photo (`saturate(.7) brightness(.45)` + dark gradient overlay fading to `#050505` at the bottom + a left-to-right dark gradient for text legibility), cyan vertical divider, giant left-aligned "MØDE TRADING" title (clamp(48px,10vw,130px)), "THE MARKET DIMENSION" label (cyan), "LEARN WITH MO. GROW WITH THE COMMUNITY." subline. Corner tag "02 / THE MARKET REALM".
- **Intro + quote**: side-by-side flex row (wraps on narrow screens) — intro paragraph (flex 1 1 380px) next to the pull-quote card (flex 1 1 300px, plain bordered card, italic, "— MO NIANG" attribution).
- **Focus areas** (7 items, "GOLD (XAUUSD) — AREAS OF FOCUS"): same interactive tilt-chip pattern as 1House Lanes, cyan accent, no watermark number (simpler — just tilt + hover tone + click-spotlight).
- **Chart images**: 2 images (`trading-chart-1.jpg`, `trading-chart-2.jpg`) in an asymmetric collage — first image wider (1.3fr) and rotated -1°, second narrower rotated +1.3°, both with soft drop shadows, 16px radius.
- **FAQ** (4 items) + disclaimer card + "LEARN. STUDY. EXECUTE. EVOLVE." tagline + back link — unchanged content from live site.

### 4. MØDE Performance
- **Hero**: full-bleed ~92vh section, `basketball-photo-1.jpg` background (`saturate(.8) brightness(.62)`, dark gradient overlays), orange vertical divider, "ACTIVATING SOON" pill, giant "MØDE PERFORMANCE" title (clamp(52px,11vw,150px), line-height 0.92), "TRAIN. PERFORM. DOMINATE." (orange), description paragraph. Corner tag "03 / THE PERFORMANCE REALM".
- **Image collage**: 3 images (2×2 grid asymmetric) — one large image (`basketball-photo-2.jpg`) spans both rows on the left (rotated -1.2°), two smaller images (`basketball-jersey.jpg`, `basketball-photo-1.jpg`) stacked on the right (rotated +1.4° / -0.6°), all with drop shadows and a thin orange top accent line on the large one.
- **Closing**: "The full MØDE Performance realm — programs, pricing, and booking — is launching soon." + back link.

### 5. About
- **Hero**: full-bleed ~92vh section, `mo-headshot.jpg` as darkened background (object-position top, `saturate(.75) brightness(.5)`), gold vertical divider, "THE PERSON BEHIND THE REALM" label, giant "ABOUT MØDE" title. Corner tag "MO NIANG".
- **Bio**: unchanged 7-paragraph narrative, left-aligned, max-width 640px.
- **Principles** (3 lines): now interactive tilt cards (same pattern as Lanes/Focus, gold accent) instead of plain stacked text — grid `repeat(auto-fit, minmax(200px,1fr))`.
- **Quote**: plain bordered card (not left-border-accented — client explicitly rejected the colored-left-edge look), italic, attribution line.
- **Closing** paragraph + back link.

## Interactions & Behavior

- **Particle/lightning background** (all pages, shared, fixed full-viewport canvas behind everything): ~70 particles (count scales with Motion toggle — 55% in Subtle), drifting with gentle random jitter, mutually attracted/repelled softly by cursor proximity (radius 220px), connected by faint gold lines when within 150px of each other, occasional lightning "bolt" strikes from the top of the screen (branching, glowing, decaying) every ~2–6 seconds. A soft radial gold glow follows the cursor. Reuse the existing `ElectricField.tsx` component's physics — the prototype is a direct port of it.
- **Scroll progress bar**: 3px fixed top bar, gold→yellow gradient, width = scroll % of page.
- **Scroll-reveal**: every major content block (per page, see Screens above) starts `opacity:0, translateY(40–70px)` and animates to `opacity:1, translateY(0)` (0.8s ease/cubic-bezier) the first time it's ~15% visible in viewport (IntersectionObserver, `threshold: 0.15`, unobserve after first reveal — animations do not replay).
- **Hero parallax**: on Home, the hero content fades out (`opacity: 1 → 0` over the first 500px of scroll) and drifts down + scales down slightly (`translateY(scrollY×0.35), scale(1 → 0.85 min)`) as the user scrolls past it.
- **Card 3D tilt** (Home dimension cards, and the Lanes/Focus/Principles chips on inner pages): on `mousemove` over the element, compute cursor offset from center and rotate the element up to ±18° (dimension cards) or ±6° (chips) on X/Y axes (`rotateX`/`rotateY`), reset to 0 on `mouseleave`. Dimension cards additionally lift forward (`translateZ(40px) scale(1.04)`) and show a radial glow positioned at the live cursor coordinates inside the card.
- **Click-to-spotlight chips** (Lanes, Trading Focus areas, About Principles): clicking toggles a "selected" visual state (accent-colored border/background tint/glow, scale 1.05) that persists until clicked again or another chip in the same group is selected. Purely visual — no navigation.
- **Page navigation / transitions**: clicking a Home dimension card, a nav link, the header logo (when not on Home), or a "← Back to the realm" link triggers a **220ms crossfade**: current page fades to opacity 0, view swaps, new page fades in from 0 → 1 opacity (double-`requestAnimationFrame` to guarantee the browser paints the 0-state first), and the page scrolls to top. (An earlier circular "iris wipe" transition and a full-color flash overlay were both tried and explicitly rejected by the client in favor of this simpler crossfade — do not reintroduce them.)
- **Motion intensity toggle**: a small pill button fixed bottom-right, "MOTION: BOLD" / "MOTION: SUBTLE", client-facing (not a dev-only setting). Toggling scales down (to 55%) the hero parallax distance, section/card reveal travel distance, and background particle count/lightning frequency. Nothing is hidden in Subtle mode, only the amplitude of motion changes.
- **Hover sound cues**: quiet synthesized sine-wave "blips" (Web Audio API `OscillatorNode` + `GainNode` envelope, ~45–80ms, volume 0.03–0.05, no audio files) play on hover for: dimension cards (pitch varies per card index), nav links, the CTA button, the motion toggle, and all interactive chips (pitch varies per item index). AudioContext is created lazily on first interaction to respect browser autoplay policies.
- **Marquee**: pure CSS `translateX(0 → -50%)` infinite linear loop, 20s, no JS.

## State Management
- `view`: current page (`'home' | '1house' | 'trading' | 'performance' | 'about'`).
- `fadeIn`: boolean driving the crossfade opacity of the active page.
- `scrollY`, `scrollMax`: for the progress bar and hero parallax (rAF-throttled scroll listener).
- `revealed`: map of section-key → boolean, set true (once) by the shared IntersectionObserver.
- `cardFx` (×4), `laneFx` (×8), `focusFx` (×7), `principleFx` (×3): per-item `{ rx, ry, hover }` tilt state, updated on mousemove/leave.
- `activeLane`, `activeFocus`, `activePrinciple`: which chip (if any) is click-spotlighted per group.
- `motionOverride`: `null | 'subtle' | 'bold'` — client-facing toggle overrides the design-time default.
- `ctaFx`: `{x,y}` magnetic offset for the CTA button.

No data fetching — all content is static copy matching the current live site (see Assets/data below).

## Design Tokens
- **Colors**: void-black `#050505` (page bg), graphite `#171717` (card bg), electric-white `#f5f5f5` (primary text), electric-yellow `#f5d90a`, voltage-gold `#d9a900` (both existing brand tokens — used for gold accents/links/CTAs). Realm accents: 1House green `#3ddc84`, Trading cyan `#22d3ee`, Performance orange `#f5a623`, Senegal red `#e6483c` (locked/unused for now).
- **Typography**: Display font **Rajdhani** (weights 500/600/700) for all headings, labels, buttons, nav. Body font **Montserrat** (400/500/600) for paragraph copy. (Both already the site's existing `--font-rajdhani`/`--font-montserrat` variables.)
- **Radii**: 8px (chips/lane cards), 12px (images), 16px (pricing/quote cards, large photos), 20px (dimension cards), 999px (pills/buttons).
- **Shadows**: resting card shadow `0 18px 40px -22px accent@50%`; hover `0 28px 55px -16px accent@65%`; collage photos `0 20–30px 45–55px -20/-25px rgba(0,0,0,.55-.6)`.
- **Spacing**: page content max-widths 640–1240px depending on section; section vertical rhythm ~56-70px gaps; hero side padding `6vw`.

## Assets
All copied from the existing site's `public/images/`:
- `mode-logo-primary.png`, `mode-mark.png` — logo lockups.
- `1houselogo.jpeg` — 1House app icon.
- `trading-chart-1.jpg`, `trading-chart-2.jpg` — trading page imagery.
- `basketball-photo-1.jpg`, `basketball-photo-2.jpg`, `basketball-jersey.jpg` — performance page imagery.
- `mo-headshot.jpg` — about page portrait.

All included in this handoff's `assets/` folder. No new/generated imagery — everything is sourced directly from the existing codebase's asset library.

## Files
- `MODE Homepage Motion Concept.dc.html` — the full interactive prototype (single self-contained file, open directly in a browser). Contains all 5 pages, all interaction logic, and inline styles reflecting the exact values described above.
- `assets/` — image assets referenced by the prototype (same files as the live site's `public/images/`).
