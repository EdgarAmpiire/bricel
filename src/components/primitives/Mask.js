import { useEffect, useRef, useState } from "react";

/**
 * Line-mask reveal: text sits in an overflow-hidden block, the inner
 * copy slides translateY(110%) -> 0 on scroll into view.
 * 1.15s cubic-bezier(.16,.84,.24,1); delay = index * 110ms.
 */
export default function Mask({ children, as: Tag = "span", index = 0, className = "", threshold = 0 }) {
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
    <Tag ref={ref} className={className} style={{ display: "block", overflow: "hidden", paddingBottom: "0.22em" }}>
      <span
        style={{
          display: "block",
          transform: visible ? "translateY(0)" : "translateY(110%)",
          transition: "transform 1.15s cubic-bezier(.16,.84,.24,1)",
          transitionDelay: `${index * 110}ms`,
        }}
      >
        {children}
      </span>
    </Tag>
  );
}
