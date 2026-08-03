import { useEffect } from "react";
import { prefersReducedMotion } from "../lib/reducedMotion";

// Walk up from the wheel target to see if it's inside a nested scrollable
// region (the /work-alike horizontal scrollers, a textarea, etc.) — if so,
// leave that element's own scroll/wheel handling alone.
function isWithinScrollable(node) {
  let el = node;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = getComputedStyle(el);
    const scrollableY = /(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight;
    const scrollableX = /(auto|scroll)/.test(style.overflowX) && el.scrollWidth > el.clientWidth;
    if (scrollableY || scrollableX) return true;
    el = el.parentElement;
  }
  return false;
}

/**
 * Eases mouse-wheel / trackpad scrolling into a lagged, momentum-like glide
 * for a heavier "premium" feel. Only intercepts `wheel` — keyboard paging,
 * scrollbar dragging, anchor-link jumps and touch scrolling all stay native,
 * so assistive tech and mobile are unaffected. No-ops under
 * prefers-reduced-motion.
 */
export default function useSmoothScroll({ ease = 0.08 } = {}) {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let target = window.scrollY;
    let current = window.scrollY;
    let ticking = false;

    const clampTarget = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(target, max));
    };

    const step = () => {
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        ticking = false;
        return;
      }
      window.scrollTo(0, current);
      requestAnimationFrame(step);
    };

    const onWheel = (e) => {
      if (e.ctrlKey || isWithinScrollable(e.target)) return;
      e.preventDefault();
      target += e.deltaY;
      clampTarget();
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(step);
      }
    };

    // Re-sync after any scroll we didn't drive ourselves (keyboard, anchor
    // links, scrollbar drag) so the next wheel tick continues from there.
    const onNativeScroll = () => {
      if (ticking) return;
      target = window.scrollY;
      current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", clampTarget);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", clampTarget);
    };
  }, [ease]);
}
