import { useEffect, useRef, useState } from "react";
import { subscribeScrollTick } from "../../hooks/useScrollTick";
import { prefersReducedMotion } from "../../lib/reducedMotion";

/**
 * Line-mask reveal: text sits in an overflow-hidden block, the inner
 * copy slides translateY(110%) -> 0 on scroll into view.
 * 1.15s cubic-bezier(.16,.84,.24,1); delay = index * 110ms.
 * Falls back to a scroll sweep + 6s timeout, and skips motion under
 * prefers-reduced-motion.
 */
export default function Mask({
  children,
  as: Tag = "span",
  index = 0,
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
    const isInView = () => node.getBoundingClientRect().top < window.innerHeight * 0.96;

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
      style={{ ...style, display: "block", overflow: "hidden", paddingBottom: "0.22em" }}
      {...rest}
    >
      <span
        style={{
          display: "block",
          transform: shown ? "translateY(0)" : "translateY(110%)",
          transition: reduced ? "none" : "transform 1.15s cubic-bezier(.16,.84,.24,1)",
          transitionDelay: reduced ? "0ms" : `${index * 110}ms`,
        }}
      >
        {children}
      </span>
    </Tag>
  );
}
