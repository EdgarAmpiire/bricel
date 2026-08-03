import { useEffect, useRef } from "react";
import { isTouchDevice } from "../../lib/isTouchDevice";

/**
 * A badge that follows the cursor while `visible`, centred on the pointer.
 * Used for the /work grid's "View" glass badge (text content, circular) and
 * the /team roster's portrait-follow (image content, rectangular) — same
 * primitive, different content/shape via props. It's a desktop mouse hint,
 * not a control — the card/row it sits over stays tappable regardless — so
 * it doesn't render at all on touch devices, where there's no persistent
 * cursor position for it to follow.
 */
export default function CursorFollow({
  visible,
  width,
  height = width,
  scaleFrom = 0.4,
  className = "",
  style,
  children,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || isTouchDevice()) return undefined;
    const onMove = (e) => {
      node.style.left = `${e.clientX}px`;
      node.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (isTouchDevice()) return null;

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-30 block overflow-hidden ${className}`}
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        opacity: visible ? 1 : 0,
        transform: `scale(${visible ? 1 : scaleFrom})`,
        transition: "opacity .45s ease, transform .6s cubic-bezier(.16,.84,.24,1)",
        ...style,
      }}
    >
      {children}
    </span>
  );
}
