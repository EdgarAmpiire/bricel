import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { innerNav, briefCta } from "../data/shared";
import { socialLinks } from "../data/content";
import ArcFillButton from "./primitives/ArcFillButton";

// Full-screen navy takeover menu for phones/tablets, replacing the pill nav
// below `lg` — also the only way touch users (any width) can reach Contact,
// since the hover-driven ContactPanel stays a laptop+/mouse-only feature.
export default function MobileNav({ current, triggerColorClassName = "text-navy" }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(panelRef.current.querySelectorAll("a[href], button:not([disabled])"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className={`col-start-3 flex h-11 w-11 flex-col items-center justify-center gap-[6px] justify-self-end lg:hidden ${triggerColorClassName}`}
      >
        <span className="block h-[1.5px] w-6 bg-current" aria-hidden="true" />
        <span className="block h-[1.5px] w-6 bg-current" aria-hidden="true" />
      </button>

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-0 z-[100] flex flex-col bg-navy-deep px-8 py-7 transition-opacity duration-300 sm:px-11"
        style={{
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-[9px]">
            <img src="/brand/bricel-wordmark-white.png" alt="Bricel" className="block h-8 w-auto" />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center text-white"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-1 flex-col items-start justify-center gap-3" aria-label="Mobile">
          {innerNav.map((item) => (
            <Link
              key={item.key}
              to={item.href}
              className={`font-extrabold uppercase leading-[1.05] tracking-[-0.03em] transition-colors duration-300 ${
                item.key === current ? "text-crimson" : "text-white hover:text-white/70"
              }`}
              style={{ fontSize: "clamp(32px,8vw,56px)" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-6 pt-8">
          <ArcFillButton href={briefCta.href} variant="white" size="sm" showDot>
            {briefCta.label}
          </ArcFillButton>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-xs font-semibold uppercase tracking-label text-white/70 transition-colors duration-300 hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
