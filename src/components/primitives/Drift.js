import { useEffect, useRef } from "react";

/**
 * Scroll-linked parallax: translate3d(0, -(elCentre - viewportCentre) * k, 0).
 * Page titles use k = 0.045; image bands use larger values (0.04-0.05).
 */
export default function Drift({ children, k = 0.045, className = "", style }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const mid = rect.top + rect.height / 2 - vh / 2;
      node.style.transform = `translate3d(0,${(-mid * k).toFixed(1)}px,0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [k]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
