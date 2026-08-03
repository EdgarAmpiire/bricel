# Handoff: Bricel Limited — full website (React + Tailwind)

## Overview
Complete redesign of **Bricel Enterprise Ltd** (bricellimited.com), a media and communication
company at Plot 668 Kayondo Road, Ntinda, Kampala, Uganda. Six pages:

| Route | Design file | Purpose |
|---|---|---|
| `/` | `designs/Bricel Homepage.html` | Hero, featured work, services, why-us, testimonials, logos |
| `/about-us` | `designs/Bricel About.html` | Story, mission/vision, values, process, team |
| `/services` | `designs/Bricel Services.html` | Six disciplines as an accordion + work showcase |
| `/work` | `designs/Bricel Work.html` | Portfolio archive: four category sections, grid + lightbox |
| `/team` | `designs/Bricel Team.html` | Roster with hover portraits, open roles |
| `/contact` | `designs/Bricel Contact.html` | Contact details, map, brief form |

Tone: corporate and credible, aimed at NGO / government / institutional clients, with
agency-grade motion.

## About the design files
The files in `designs/` are **design references created in HTML** — prototypes showing intended
look and behaviour. They are **not production code to copy directly**. The task is to recreate
them in React using the project's conventions. `support.js` is the prototype runtime that
renders these files in a browser; **do not port it** — it is not part of the design.

Open any file directly in a browser to see the live design, including hover and scroll behaviour.

## Fidelity
**High fidelity.** Colours, typography, spacing, copy and motion are final — recreate accurately.
All photography is placeholder (`picsum.photos`); the client supplies real imagery. Every image
slot is documented below by aspect ratio so real assets drop straight in.

## Recommended stack
- **Next.js (App Router) + TypeScript** — five routes, SEO matters for a services business.
  Vite + React Router is fine if SSR isn't wanted.
- **Tailwind CSS** using `tailwind.config.js` in this bundle.
- **No animation library required.** Every effect is IntersectionObserver + scroll listener +
  CSS transition. If you prefer Framer Motion, replace only the reveal/roll effects.
- Fonts: **Plus Jakarta Sans** (Google Fonts) weights 400/500/600/700/800 — one family throughout.

---

## Design tokens

### Colour
| Token | Hex | Use |
|---|---|---|
| `navy` | #00416A | Primary brand, headings, dark buttons |
| `navy-deep` | #00304F | Dark sections, footer |
| `crimson` | #D02053 | Accent: dots, arrows, active states |
| `sky` | #8DD8F8 | Secondary accent on dark |
| `bone` | #F5F7F8 | Light surface (logo marquee band) |
| `mist` | #F0F2F3 | Page background |
| `panel` | #E6EAEC | Contact hover-panel surface |
| `slate` | #4B6579 | Body copy |
| `fog` | #7D8F9C | Eyebrow / muted labels |
| `haze` | #A8B6C0 | Tertiary labels |
| `placeholder` | #DBE6EE | Image background before load |

Borders on light: `rgba(0,65,106,0.16–0.35)`. On dark: `rgba(255,255,255,0.14–0.45)`.
Text on dark: white 0.72 (strapline), 0.5–0.6 (secondary), 0.045 (ghost wordmark).

### Type scale
Every size below is **final and authoritative** — read it off the HTML, not off this table, if the
two ever disagree. The scale was deliberately tightened from an earlier, larger draft: display type
is small-ish for an agency site on purpose. Do **not** round up, do **not** substitute a Tailwind
step (`text-4xl` etc.) unless it lands on the exact px value — use arbitrary values
(`text-[41px]`) or a `fontSize` entry in the config.

| Role | Size | Weight | Tracking | Leading |
|---|---|---|---|---|
| Page title (hero) | clamp(44px, 9.02vw, 121px) | 800 | -0.05em | 0.92 |
| Footer call to action | clamp(37px, 7.05vw, 95px) | 800 | -0.05em | 1.06 |
| Contact email wordmark | min(5.17vw, 81px) | 800 | -0.05em | 1 |
| Big statement (`Get in Touch with Us`) | clamp(32px, 4.43vw, 62px) | 800 | -0.045em | 1.02 |
| Contact form heading | clamp(29px, 4.1vw, 61px) | 800 | -0.045em | 1.04 |
| Section heading | clamp(24px, 2.79vw, 41px) | 700 | -0.035em | 1.06 |
| Accordion row title (work sections) | clamp(22px, 2.95vw, 42px) | 800 | -0.04em | 1.04, uppercase |
| Team roster name | clamp(20px, 2.62vw, 37px) | 800 | -0.04em | 1.04, uppercase |
| Services discipline title | clamp(18px, 2.05vw, 30px) | 800 | -0.04em | 1.05, uppercase |
| Footer email / phone | clamp(18px, 2.13vw, 32px) | 700 | -0.03em | 1.2 |
| Lead paragraph | clamp(18px, 1.72vw, 22px) | 600 | -0.02em | 1.5 |
| Card title | 18px | 700 | -0.025em | 1.2 |
| Contact detail value | 18px | 600 | -0.02em | 1.4 |
| Body | 14–17px | 400 | — | 1.6–1.7 |
| Eyebrow / label / nav | 10–13px | 600 | 0.12–0.18em | uppercase |

Small UI text (13px and under: nav items, eyebrows, pills, breadcrumbs, meta lines) is at its
final size — never scale it.

Eyebrows are parenthesised: `(Some of our work)`, `(Our contacts)`, `(What we do)`.

### Spacing & shape
Horizontal gutter **64px** (header 44px). Section padding 96–120px vertical.
Pills and dots use `border-radius: 999px`; the contact hover panel uses 26px, its map 18px.
Everything else is square-cornered. Grid gap on work tiles: **8px**.

---

## Shared components

### 1. Header (`<SiteHeader current="work" />`)
Three-column grid: logo | centred nav pill group | "Send us a brief" arc-fill button.
Padding `26px 44px`, background `mist`, `position:relative; z-index:50`.

- **Logo**: real artwork, `brand/bricel-wordmark.png` at `height:36px; width:auto` (navy/sky/crimson
  lockup). On dark backgrounds — the homepage header and every footer — use
  `brand/bricel-wordmark-white.png`. `brand/bricel-mark*.png` is the standalone `b` glyph for
  favicon / app icon / tight spaces. The old typographic lockup and its crimson dot are retired.
- **Nav**: flex row inside a `999px` pill, `1px solid rgba(0,65,106,0.22)`, `padding:7px`, `gap:4px`.
  Items 12px/600/0.12em uppercase, colour `#54718A`, `padding:13px 20px`, hover
  `background:rgba(0,65,106,0.08)`. The **current** page item is white on `navy`, `padding:13px 24px`.
- **Contact hover panel** (see below) is anchored to the Contact nav item.

### 2. Contact hover panel
Trigger: `mouseenter` on the Contact nav item. Hide on `mouseleave` of **both** trigger and panel,
with a **260ms** grace timeout so the pointer can travel between them.

Absolutely positioned `left:44px; right:44px; top:100%`, `z-index:60`, background `panel`,
`1px solid rgba(0,65,106,0.16)`, radius 26px, shadow `0 40px 90px -50px rgba(0,48,79,0.55)`.
Hidden state: `opacity:0; visibility:hidden; translateY(-14px)`; shown: `opacity:1; translateY(0)`.
Transition `opacity .5s ease, transform .6s cubic-bezier(.16,.84,.24,1)`.

Three columns `minmax(240px,0.85fr) 1.1fr 1.1fr`, gap 40px, padding `46px 48px`:
1. **Contacts** — heading 19px/700; phone `+256 753 330 288`; address `Plot 668 Kayondo Road, P.O. Box 19, Ntinda — Kampala`; `info@bricellimited.com`; wrapping row of Instagram / Facebook / Twitter outline pills (10px/600/0.14em, hover fills navy).
2. **Get in touch** — heading + "Tell us what you need and we will reply within one working day.", three underline fields (name, email, 2-row message) and a `Send message` arc-fill button.
3. **Map** — OpenStreetMap embed, `filter:grayscale(1) contrast(1.06)`, radius 18px, min-height 280px, with an "Open in maps" pill top-left. Swap for a real map provider if you have a key; keep it greyscale.

### 3. Arc-fill button (used everywhere)
Outline pill, `1px solid rgba(0,65,106,0.35)`, uppercase 11–13px/600/0.14–0.16em, navy text,
with a crimson dot after the label. Inside sits an absolutely-positioned fill span:
`left:-60%; width:220%; bottom:0; height:240%; border-radius:50% 50% 0 0 / 26% 26% 0 0;
background:navy; transform:translateY(102%)`. On hover the fill moves to `translateY(0)`
(`transform 1.5s cubic-bezier(.3,.75,.25,1)`) while text turns white — a navy arc rising from
the bottom. On dark backgrounds the fill is white and hover text is `navy-deep`.

### 4. Footer
`navy-deep` background. Contains: logo + uppercase strapline; the **GET IN TOUCH @** roll-up
(two stacked copies of the text in an overflow-hidden mask; on hover the track moves
`translateY(-50%)` revealing the `sky` copy while the `@` scales 1.12); email and phone at
clamp(20px, 2.6vw, 38px); social arc-fill pills; a bottom bar with copyright and address.
Behind it, a giant `bricel-wordmark-white.png` ghost mark at `min(84vw,1180px)` wide,
`opacity:0.055`, slides up from
`translateY(100%)` when the footer enters the viewport (IntersectionObserver, threshold 0.35).

---

## Motion primitives (implement once, reuse)

| Name | Trigger | Behaviour |
|---|---|---|
| `reveal` | element enters viewport | opacity 0→1, translateY 26px→0; `.8s/.9s cubic-bezier(.2,.7,.2,1)`; delay = `(index-1) × 90ms` |
| `mask` | element enters viewport | text wrapped in an overflow-hidden block, inner slides `translateY(110%)→0`; `1.15s cubic-bezier(.16,.84,.24,1)`; delay = `(index-1) × 110ms` |
| `drift` / parallax | scroll | `translate3d(0, -(elementCentre − viewportCentre) × k, 0)`; page titles use k = 0.045 |
| `arc fill` | hover | see button above |
| `roll` | hover | two-line track translateY(-50%) |
| `marquee` | always | `@keyframes marquee { to { transform:translateX(-50%) } }`, 52s linear infinite, list duplicated ×2, paused on hover |

All scroll work runs through **one** rAF-throttled scroll handler. Reveal/mask observers also
run a fallback sweep on scroll and a 6s timeout so nothing can stay invisible.

---

## Page specs

### `/` Homepage
Hero with carousel background → featured projects (expanding cards, glass cursor badge) →
service rows with photo unfold → horizontal "why choose us" scroller → testimonials with
credits-roll transition and parallax portrait pills → client marquee → footer.
See `designs/Bricel Homepage.html` (canonical; `Bricel Homepage Live.html` is an earlier, lighter variant kept for reference); the earlier `design_handoff_bricel_homepage/README.md`
documents this page section by section and is still accurate.

### `/about-us`
Page title `ABOUT US` + breadcrumb `(Home – About)`; team photo with fade-in; intro statement;
mission/vision panels (hover lifts); values grid; numbered process rows; team cards.
Team photos are placeholders — real headshots pending.

### `/services`
Page title `SERVICES`; sticky "what we do" statement beside a lead paragraph and four approach
pills (Simple / Authentic / Attractive / Marketable); then **six discipline rows as an accordion**:

`001 Strategic Communication · 002 Photography and Filming · 003 Branding and Graphic Design ·
004 Digital Marketing / Media · 005 Website Design and Development · 006 Printing and Advertising`

Row: number (crimson, 12px) | title (clamp(21px,2.5vw,35px)/800 uppercase) | 40px diagonal arrow.
Click toggles; only one open; open row shifts `translateX(14px)`, turns crimson, arrow rotates 90°.
Body animates via explicit `height` (`1s cubic-bezier(.16,.84,.24,1)`) and holds a description,
a two-column bullet list (5px `sky` dots) and a 4:3 photo.
Below: full-bleed `#00304F` showcase whose background image swaps as you hover the three teaser
rows (crimson rule scales in from the left, row content shifts 16px, non-hovered titles fade to
`rgba(255,255,255,0.42)`), then the discipline marquee.

### `/work`
Page title `OUR WORK` + breadcrumb. Intro: "This is **some of the work we have done** — …".
Three stat blocks (180+ films delivered, 40k frames archived, 12 years shooting).
Sticky bar (`top:0`, `rgba(240,242,243,0.86)` + `backdrop-filter: blur(14px)`, hairline top and
bottom) holding **Jump to** links to the four sections.

Four accordion sections, same mechanics as Services rows: `01 Film & Video`, `02 Photography`,
`03 Publications`, `04 Graphic Design`. Header row = number | title
(clamp(26px,3.6vw,54px)/800 uppercase) | 46px diagonal arrow. First section open on load; one at
a time; open/hover turns the title crimson, shifts content 16px and rotates the arrow 90°.
Body height is measured from the inner wrapper and re-measured on image load and resize.

Body content: a one-line section blurb, then a **three-column grid** (`repeat(6,1fr)` with each
tile spanning 2), gap 8px, tiles uniform **4:3**.

**Tile**: image (`object-fit:cover`, resting `scale(1.14)`, hover `scale(1.2)`, plus a gentle
inner parallax pan of `centreOffset × 0.035px`), a permanent bottom gradient
(`transparent 34% → rgba(0,32,53,0.86)`), a hover veil, and copy inside the frame:
client (11px/600/0.16em uppercase, `sky`), title (20px/700 white), and a description that
expands from `max-height:0` to its scroll height on hover; a 34px circular arrow at bottom-right
turns crimson and shifts `translate(4px,-4px)`. Film tiles also get a centre play badge
(78px crimson circle with a 2.4s pinging ring) and a runtime pill top-right.

A 104px glass cursor badge reading **VIEW** follows the pointer while it is over a tile
(`rgba(0,65,106,0.42)`, `backdrop-filter: blur(9px)`, scales 0.4→1).

**Lightbox**: fixed `rgba(0,32,53,0.94)` + blur 10px; 16:9 contain-fitted image (max-height 70vh);
kind + runtime eyebrow, uppercase title, client, description, and an `NN / NN` counter;
Close (Esc), left/right arrow buttons, ArrowLeft/ArrowRight keys, and `body` scroll lock.
Index runs across **all** pieces in section order, not just the open section.

Data shape per piece:
```ts
type Work = {
  id: number;
  cat: 'film' | 'photo' | 'pub' | 'design';
  title: string;
  client: string;   // "Ministry of Health · Documentary"
  desc: string;     // one sentence, shown on hover and in the lightbox
  meta?: string;    // runtime, film only — "14:22"
  src: string;      // 4:3 or larger; lightbox uses the same asset
};
```
16 pieces ship in the prototype (5 film, 5 photo, 3 publications, 3 design) — replace with real work.

### `/team`
Page title `OUR TEAM` + breadcrumb. Intro block `(The people)` + "A small in-house team that shoots,
designs, writes and ships" with three stats (12 years in Kampala, 7 in-house crew, 6 disciplines).

**Roster**: one hairline-separated row per person — number (11px `haze`) | name
(clamp(24px,3.2vw,48px)/800 uppercase) | role (13px/600/0.14em uppercase) | 40px diagonal arrow
hidden at `opacity:0; translateX(-10px)`. On hover the number and name shift `translateX(16px)`,
the name turns crimson, the role turns navy, the arrow fades in, and a **240×300 portrait follows
the cursor** (fixed, centred on the pointer, `opacity 0→1`, `scale(0.86)→1`) showing that person's
photo. Same primitive as the work-grid cursor badge, but image-filled.

Then the skills marquee (Direction / Cinematography / Editing / Photography / Design / Copywriting).

**Open roles**: sticky left column (`(Join us)` + `OPEN ROLES` + blurb + "Send an application"
arc-fill button); right column lists roles as rows (title clamp(20px,2.2vw,30px)/700 + meta line).
On hover the row gains `padding-left:16px`, the title turns crimson, the arrow shifts
`translate(4px,-4px)`. Each row is a `mailto:` for now — swap for real job pages when they exist.

Names are placeholders ("Team member") and portraits are stock; the client supplies real headshots
(portrait 4:5). Roles listed are the real disciplines.

### `/contact`
Page title `CONTACT` + breadcrumb. Two-column block: `(Our contacts)` + `Get in Touch with Us`
on the left; on the right four label/value rows (location, give us a call, send an email,
working hours) with right-aligned `#8496A3` labels and 21px/600 navy values, separated by
hairlines, then right-aligned social pills.

**Email wordmark**: `info@bricellimited.com` at `min(6.3vw, 112px)`/800 uppercase in
`rgba(0,65,106,0.16)`, with an overlaid crimson copy clipped to `width:22%` that animates to
`100%` on hover (`1.1s cubic-bezier(.16,.84,.24,1)`). Links to `mailto:`.

**Map band**: full-bleed OpenStreetMap embed, height `clamp(320px,42vw,520px)`,
`filter:grayscale(1) contrast(1.05)`, "Open in maps" pill at `left:64px; top:34px`.
Marker at `0.3496, 32.6170` (Ntinda). Replace with Mapbox/Google if a key is available.

**Brief form** (`#brief`): centred heading "Let's Bring Your Vision Into Reality"
(clamp(34px,5vw,78px)/800), the note "Your email address will not be published. Required fields
are marked *", then a 920px two-column grid, 26px/32px gaps: Your name*, Your email*,
Organisation (full width), Tell us about the project* (textarea, full width). Fields are
transparent with a single `1px solid rgba(0,65,106,0.32)` bottom border, 16px padding,
`:focus` border turns navy, placeholder `#8496A3`. Submit is the arc-fill button "Send the brief".

Wire the form to whatever backend exists (or a simple API route + transactional email).
Client-side validation: name, email (format), message required; show inline messages under the
field in crimson; disable submit while sending; success state replaces the form with a short
confirmation.

---

## State
Only three pieces of real state exist:
- `openSection` on `/work` and `/services` — which accordion row is expanded (index or null).
- `lightbox` on `/work` — index into the flattened, section-ordered list, or `-1` for closed.
- `panelOpen` in the header — driven by hover with a 260ms close delay.

Everything else is presentational. Content (works, services, values, team, testimonials) should
live as typed arrays in a `content/` module, ready to be swapped for a CMS later.

## Accessibility notes to fix in the build
The prototypes lean on hover; in production also:
- make accordion headers real `<button>`s with `aria-expanded` / `aria-controls`;
- give the contact hover panel keyboard access (open on focus-within, close on Escape);
- trap focus in the lightbox and label the close/prev/next buttons;
- respect `prefers-reduced-motion`: skip reveals, parallax and the marquee.

## Assets
- Logo: `brand/` in this bundle.
- Photography: all `picsum.photos` placeholders — swap for real Bricel work. Needed ratios:
  4:3 work tiles, 16:9 lightbox/showcase, 4:3 service photos, portrait team shots.
- Map: OpenStreetMap embed (no key). Icons are inline SVG (arrow, play, chevrons) — keep them inline.

## Files
```
designs/Bricel Homepage.html        /  (canonical)
designs/Bricel Homepage Live.html   /  earlier, lighter variant — reference only
designs/Bricel About.html           /about-us
designs/Bricel Services.html        /services
designs/Bricel Work.html            /work
designs/Bricel Team.html            /team
designs/Bricel Contact.html         /contact
designs/support.js                  prototype runtime — do NOT port
tailwind.config.js                  token config for the build
brand/                              logo assets
```
