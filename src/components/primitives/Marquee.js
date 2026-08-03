import { prefersReducedMotion } from "../../lib/reducedMotion";

/**
 * Infinite horizontal marquee: duplicates its children once so the
 * translateX(-50%) loop is seamless. `paused` lets a parent stop the
 * strip (e.g. while a chip inside it is hovered). Always paused under
 * prefers-reduced-motion.
 */
const ANIMATION_CLASS = {
  marquee: "animate-marquee",
  marqueeBack: "animate-marqueeBack",
  marqueeHero: "animate-marqueeHero",
  marqueeLogos: "animate-marqueeLogos",
};

export default function Marquee({
  children,
  direction = "marquee",
  duration = 46,
  paused = false,
  gapClassName = "gap-4",
  className = "",
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${gapClassName} ${ANIMATION_CLASS[direction]}`}
        style={{
          animationDuration: `${duration}s`,
          animationPlayState: paused || prefersReducedMotion() ? "paused" : "running",
        }}
      >
        <div className={`flex w-max ${gapClassName} shrink-0`}>{children}</div>
        <div className={`flex w-max ${gapClassName} shrink-0`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
