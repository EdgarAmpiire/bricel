import { Link } from "react-router-dom";
import { nav } from "../data/content";
import { briefCta } from "../data/shared";
import ArcFillButton from "./primitives/ArcFillButton";
import ContactPanel from "./ContactPanel";
import MobileNav from "./MobileNav";
import usePanelHover from "../hooks/usePanelHover";

export default function SiteHeader() {
  const { open, show, hide } = usePanelHover();

  return (
    <header className="relative z-50 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-6 gap-y-[18px] px-6 py-[26px] sm:px-8 lg:px-11">
      <Link to="/" className="flex items-center gap-[9px]">
        <img src="/brand/bricel-wordmark-white.png" alt="Bricel" className="block h-9 w-auto" />
      </Link>

      <nav
        className="col-start-2 hidden flex-wrap items-center justify-center justify-self-center gap-1 rounded-full border border-white/[28%] bg-navy-deep/[28%] p-[7px] backdrop-blur-[6px] lg:flex"
        aria-label="Primary"
      >
        {nav.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            onMouseEnter={item.label === "Contact" ? show : undefined}
            onMouseLeave={item.label === "Contact" ? hide : undefined}
            onFocus={item.label === "Contact" ? show : undefined}
            onBlur={item.label === "Contact" ? hide : undefined}
            className={`rounded-full text-xs uppercase tracking-[0.12em] transition-colors duration-300 ${
              item.active
                ? "bg-white px-6 py-[13px] text-navy"
                : "px-5 py-[13px] text-white/[86%] hover:bg-white/[14%]"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <ArcFillButton
        href={briefCta.href}
        variant="white"
        showDot
        padding="16px 28px"
        fontSize="12px"
        tracking="0.14em"
        dotSize={8}
        gap="12px"
        className="col-start-3 hidden justify-self-end bg-navy-deep/[28%] backdrop-blur-[6px] lg:inline-flex"
      >
        {briefCta.label}
      </ArcFillButton>

      <MobileNav current="home" />

      <ContactPanel visible={open} onMouseEnter={show} onMouseLeave={hide} />
    </header>
  );
}
