import { useCallback, useEffect, useRef, useState } from "react";

// Drives the contact hover panel: mouseenter/mouseleave with a 260ms grace
// timeout (so the pointer can travel from trigger to panel), plus focus-within
// for keyboard users and Escape to close.
export default function usePanelHover() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);

  const show = useCallback(() => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpen(false), 260);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        clearTimeout(closeTimer.current);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return { open, show, hide };
}
