import { Link } from "react-router-dom";
import { innerNav, briefCta } from "../data/shared";
import ArcFillButton from "./primitives/ArcFillButton";
import ContactPanel from "./ContactPanel";
import MobileNav from "./MobileNav";
import usePanelHover from "../hooks/usePanelHover";

export default function PageHeader({ current }) {
  const { open, show, hide } = usePanelHover();

  return (
    <header className="relative z-50 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-6 gap-y-[18px] bg-mist px-6 py-[26px] sm:px-8 lg:px-11">
      <Link to="/" className="flex items-center gap-[9px]">
        <img src="/brand/bricel-wordmark.png" alt="Bricel" className="block h-9 w-auto" />
      </Link>

      <nav className="col-start-2 hidden flex-wrap items-center justify-center justify-self-center gap-1 rounded-full border border-navy/[.22] p-[7px] lg:flex" aria-label="Primary">
        {innerNav.map((item) => (
          <Link
            key={item.key}
            to={item.href}
            onMouseEnter={item.key === "contact" ? show : undefined}
            onMouseLeave={item.key === "contact" ? hide : undefined}
            onFocus={item.key === "contact" ? show : undefined}
            onBlur={item.key === "contact" ? hide : undefined}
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

      <ArcFillButton href={briefCta.href} size="xs" className="col-start-3 hidden justify-self-end lg:inline-flex">
        {briefCta.label}
      </ArcFillButton>

      <MobileNav current={current} />

      <ContactPanel visible={open} onMouseEnter={show} onMouseLeave={hide} />
    </header>
  );
}
