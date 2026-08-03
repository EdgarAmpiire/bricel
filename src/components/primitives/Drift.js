import { useEffect, useRef } from "react";
import { subscribeScrollTick } from "../../hooks/useScrollTick";
import { prefersReducedMotion } from "../../lib/reducedMotion";

/**
 * Scroll-linked parallax: translate3d(0, -(elCentre - viewportCentre) * k, 0).
 * Page titles use k = 0.045; image bands use larger values (0.04-0.05).
 * Runs off the shared rAF-throttled scroll tick, not its own listener.
 * No-ops under prefers-reduced-motion.
 */
export default function Drift({ children, k = 0.045, className = "", style }) {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const node = ref.current;
    if (!node) return undefined;
    const tick = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const mid = rect.top + rect.height / 2 - vh / 2;
      node.style.transform = `translate3d(0,${(-mid * k).toFixed(1)}px,0)`;
    };
    tick();
    return subscribeScrollTick(tick);
  }, [k]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
