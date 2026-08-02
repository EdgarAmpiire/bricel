import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { innerNav, briefCta } from "../data/shared";
import ArcFillButton from "./primitives/ArcFillButton";
import ContactPanel from "./ContactPanel";

export default function PageHeader({ current }) {
  const [panelOpen, setPanelOpen] = useState(false);
  const closeTimer = useRef(null);

  const show = () => {
    clearTimeout(closeTimer.current);
    setPanelOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setPanelOpen(false), 260);
  };

  return (
    <header className="relative z-50 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-6 gap-y-[18px] bg-mist px-11 py-[26px]">
      <Link to="/" className="flex items-center gap-[9px]">
        <span className="text-[30px] font-bold leading-none tracking-[-0.045em] text-navy">bricel</span>
        <span className="mb-3 block h-[9px] w-[9px] rounded-full bg-crimson" aria-hidden="true" />
      </Link>

      <nav className="col-start-2 flex flex-wrap items-center justify-center gap-1 rounded-full border border-navy/[.22] p-[7px]" aria-label="Primary">
        {innerNav.map((item) => (
          <Link
            key={item.key}
            to={item.href}
            onMouseEnter={item.key === "contact" ? show : undefined}
            onMouseLeave={item.key === "contact" ? hide : undefined}
            className={`rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
              item.key === current
                ? "bg-navy px-6 py-[13px] text-white"
                : "px-5 py-[13px] text-[#54718A] hover:bg-navy/[.08]"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <ArcFillButton href={briefCta.href} size="xs" className="col-start-3 justify-self-end">
        {briefCta.label}
      </ArcFillButton>

      <ContactPanel visible={panelOpen} onMouseEnter={show} onMouseLeave={hide} />
    </header>
  );
}
