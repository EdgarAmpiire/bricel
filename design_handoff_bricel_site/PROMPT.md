# Paste this into Claude Code

Copy everything below the line into Claude Code, with this folder available in the repo
(e.g. copy `design_handoff_bricel_site/` to the project root first).

---

I need you to build the Bricel Limited website in React, recreating a set of finished HTML
designs **pixel for pixel**.

The designs and the full specification live in `design_handoff_bricel_site/`. Start by reading:

1. `design_handoff_bricel_site/CLAUDE.md` — build order and rules
2. `design_handoff_bricel_site/README.md` — the complete design spec (tokens, type scale,
   every component, every motion primitive, every page, state, accessibility)
3. `design_handoff_bricel_site/designs/*.html` — the actual designs, one file per route

The HTML files are the source of truth. Open each one in a browser to see it live, and read its
inline `style` attributes for exact values. `designs/support.js` is only the prototype runtime —
do not port it, do not treat it as design.

## What I want

- **Next.js App Router + TypeScript + Tailwind.** Use `design_handoff_bricel_site/tailwind.config.js`
  as-is. Load Plus Jakarta Sans (400/500/600/700/800) — it is the only typeface.
- Six routes: `/`, `/about-us`, `/services`, `/work`, `/team`, `/contact`.
- Build the shared shell first — `SiteHeader` (with the contact hover panel), `SiteFooter`,
  `ArcButton`, and the hooks `useReveal`, `useMask`, `useParallax` — then do routes in this order:
  `/contact`, `/work`, `/services`, `/about-us`, `/team`, `/` (homepage last, it is the most
  motion-heavy).
- All copy and data in typed arrays under `content/` — no content hardcoded in components.
- No animation library. Every effect is IntersectionObserver + one rAF-throttled scroll listener +
  CSS transitions. Exact durations and easings are in the README's motion table.

## Pixel fidelity is the hard requirement

- Copy every value from the HTML: font-size, weight, letter-spacing, line-height, padding, gap,
  border, radius, colour, transition timing. Do not round, do not "improve", do not substitute a
  Tailwind preset step for an exact px value — use arbitrary values like `text-[41px]`,
  `tracking-[-0.035em]`, `gap-[8px]`.
- Keep fluid sizes fluid: `clamp(24px, 2.79vw, 41px)` stays exactly that, not `text-4xl`.
- The type scale in the README is final and was deliberately tightened. If a heading looks small to
  you, it is correct — do not scale it up.
- Preserve DOM order and nesting inside each section; the reveal/mask stagger is index-based.
- Gutters: 64px page, 44px header, 8px work-grid gap.

## Verify as you go

After each route, run it at 1440px, 1024px and 390px and compare side by side with the HTML file at
the same width. Report any place you could not match and why, rather than silently approximating.

Definition of done: all six routes render at those three widths; the contact hover panel, both
accordions, the work lightbox (mouse + keyboard) and contact-form validation all work; no console
errors; `prefers-reduced-motion` disables motion. Photography stays on the current placeholder URLs
but must be structured as typed asset references so real images are a content change only.
