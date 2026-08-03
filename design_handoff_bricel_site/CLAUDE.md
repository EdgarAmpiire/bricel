# Bricel website — build instructions for Claude Code

Read `README.md` in this folder first. It is the complete design specification.

## Task
Build the Bricel Limited website in **React** from the six HTML design references in
`designs/`. The HTML files are prototypes, not production code — recreate them as React
components with Tailwind, matching colours, type, spacing, copy and motion exactly.

## Order of work
1. Scaffold Next.js (App Router) + TypeScript + Tailwind. Copy `tailwind.config.js` from this
   folder and load Plus Jakarta Sans (400/500/600/700/800).
2. Build the shared shell first: `SiteHeader` (with the contact hover panel), `SiteFooter`,
   `ArcButton`, and the motion hooks `useReveal`, `useMask`, `useParallax` — every page depends
   on them. Verify them against `designs/Bricel Contact.html`, the simplest page.
3. Then, one route per pass, in this order: `/contact`, `/work`, `/services`, `/about-us`, `/`.
   The homepage is the most motion-heavy — do it last.
4. Put all copy and data in `content/*.ts` as typed arrays (works, services, values, team,
   testimonials). No hardcoded content inside components.
5. Apply the accessibility fixes listed at the end of the README (real buttons, aria-expanded,
   focus trap in the lightbox, `prefers-reduced-motion`).

## Rules
- Do **not** port `designs/support.js` — it only exists to render the prototypes in a browser.
- Do **not** add an animation library. Every effect is IntersectionObserver + scroll + CSS
  transition, and the exact durations/easings are in the README's motion table.
- One rAF-throttled scroll listener for the whole page; never one per element.
- Keep photography as the placeholder URLs until the client supplies real images, but structure
  every image as a typed asset reference so swapping is a content change, not a code change.
- Match the gutters: 64px page gutter, 44px header, 8px work-grid gap.

## Pixel fidelity
This is a **pixel-for-pixel** recreation, not an interpretation.
- Open the HTML file in a browser next to your build at the same viewport width and compare.
- Read every value out of the HTML's inline `style` attributes: font-size, font-weight,
  letter-spacing, line-height, padding, gap, border, radius, colour, transition. Copy them exactly,
  including `clamp()` and `min()` expressions — do not swap a fluid size for a fixed one or for a
  Tailwind preset step.
- Use arbitrary Tailwind values (`text-[41px]`, `tracking-[-0.035em]`, `gap-[8px]`) wherever the
  design value isn't already in the config. Never round to the nearest scale step.
- Preserve the DOM order and nesting of each section; the reveal/mask stagger depends on sibling index.

## Definition of done
All six routes render at 1440px, 1024px and 390px; hover panel, both accordions, the work
lightbox (mouse + keyboard) and the contact form validation all work; no console errors;
`prefers-reduced-motion` disables motion.
