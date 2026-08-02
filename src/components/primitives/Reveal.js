import { useEffect, useRef, useState } from "react";

/**
 * Fade + 26px rise on scroll into view, via IntersectionObserver.
 * `index` drives a 90ms stagger when several Reveals sit in a row.
 * Opacity and transform run on their own durations, matching the
 * reference implementation exactly (.8s / .9s, both ease-reveal).
 */
export default function Reveal({
  children,
  as: Tag = "div",
  index = 0,
  delayMs,
  className = "",
  threshold = 0.12,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(26px)",
        transition: "opacity .8s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1)",
        transitionDelay: `${delayMs ?? index * 90}ms`,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
