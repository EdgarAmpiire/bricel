import { nav } from "../data/content";
import { briefCta } from "../data/shared";
import ArcFillButton from "./primitives/ArcFillButton";

export default function SiteHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-6 px-11 py-[26px]">
      <a href="/" className="flex items-center gap-[9px]">
        <span className="text-[30px] font-bold leading-none tracking-[-0.045em] text-white">bricel</span>
        <span className="mb-3 block h-[9px] w-[9px] rounded-full bg-crimson" aria-hidden="true" />
      </a>

      <nav
        className="hidden flex-wrap items-center justify-center gap-1 rounded-full border border-white/[28%] bg-navy-deep/[28%] p-[7px] backdrop-blur-[6px] md:flex"
        aria-label="Primary"
      >
        {nav.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`rounded-full text-xs uppercase tracking-[0.12em] transition-colors duration-300 ${
              item.active
                ? "bg-white px-6 py-[13px] text-navy"
                : "px-5 py-[13px] text-white/[86%] hover:bg-white/[14%]"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <ArcFillButton href={briefCta.href} variant="white" size="sm" showDot>
        {briefCta.label}
      </ArcFillButton>
    </header>
  );
}
