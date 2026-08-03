import { useEffect, useRef, useState } from "react";
import { subscribeScrollTick } from "../../hooks/useScrollTick";
import { prefersReducedMotion } from "../../lib/reducedMotion";

/**
 * Fade + 26px rise on scroll into view, via IntersectionObserver.
 * `index` drives a 90ms stagger when several Reveals sit in a row.
 * Opacity and transform run on their own durations, matching the
 * reference implementation exactly (.8s / .9s, both ease-reveal).
 * Falls back to a scroll sweep + 6s timeout so nothing can stay
 * invisible, and skips motion entirely under prefers-reduced-motion.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  index = 0,
  delayMs,
  className = "",
  threshold = 0,
  style,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const show = () => setVisible(true);
    const isInView = () => node.getBoundingClientRect().top < window.innerHeight * 0.94;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);

    const unsubscribe = subscribeScrollTick(() => {
      if (isInView()) show();
    });
    if (isInView()) show();

    const timeout = setTimeout(show, 6000);

    return () => {
      observer.disconnect();
      unsubscribe();
      clearTimeout(timeout);
    };
  }, [threshold, reduced]);

  const shown = reduced || visible;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(26px)",
        transition: reduced
          ? "none"
          : "opacity .8s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1)",
        transitionDelay: reduced ? "0ms" : `${delayMs ?? index * 90}ms`,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
