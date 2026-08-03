import { contactInfo, contactPanelSocials, contactPanelCopy } from "../data/shared";
import ArcFillButton from "./primitives/ArcFillButton";

export default function ContactPanel({ visible, onMouseEnter, onMouseLeave }) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onMouseEnter}
      onBlur={onMouseLeave}
      className="absolute left-11 right-11 top-full z-[60] grid grid-cols-[minmax(240px,0.85fr)_minmax(0,1.1fr)_minmax(0,1.1fr)] gap-10 rounded-[26px] border border-navy/[.16] bg-panel px-12 py-[46px] shadow-[0_40px_90px_-50px_rgba(0,48,79,0.55)]"
      style={{
        opacity: visible ? 1 : 0,
        visibility: visible ? "visible" : "hidden",
        transform: visible ? "translateY(0)" : "translateY(-14px)",
        transitionProperty: "opacity, transform, visibility",
        transitionDuration: ".5s, .6s, .5s",
        transitionTimingFunction: "ease, cubic-bezier(.16,.84,.24,1), ease",
      }}
    >
      <div className="flex flex-col gap-[22px]">
        <span className="text-[17px] font-bold tracking-[-0.025em] text-navy">
          {contactPanelCopy.contactsHeading}
        </span>
        <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="text-[14px] text-slate hover:text-crimson">
          {contactInfo.phone}
        </a>
        <span className="text-[14px] leading-[1.6] text-slate">
          {contactInfo.addressLines[0]}
          <br />
          {contactInfo.addressLines[1]}
        </span>
        <a href={`mailto:${contactInfo.email}`} className="text-[14px] text-slate hover:text-crimson">
          {contactInfo.email}
        </a>
        <div className="flex flex-wrap gap-[10px] pt-1">
          {contactPanelSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="rounded-full border border-navy/30 px-[18px] py-[10px] text-[11px] font-semibold uppercase tracking-label text-navy transition-colors duration-[400ms] hover:bg-navy hover:text-white"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <span className="text-[17px] font-bold tracking-[-0.025em] text-navy">{contactPanelCopy.formHeading}</span>
        <span className="text-[13px] leading-[1.6] text-slate-fog">{contactPanelCopy.formNote}</span>
        <input
          type="text"
          placeholder="Your name"
          className="w-full border-0 border-b border-navy/30 bg-transparent py-3 text-[14px] text-navy transition-colors duration-300 placeholder:text-haze focus:border-navy focus:outline-none"
        />
        <input
          type="email"
          placeholder="Your email"
          className="w-full border-0 border-b border-navy/30 bg-transparent py-3 text-[14px] text-navy transition-colors duration-300 placeholder:text-haze focus:border-navy focus:outline-none"
        />
        <textarea
          rows={2}
          placeholder="Your message"
          className="w-full resize-none border-0 border-b border-navy/30 bg-transparent py-3 text-[14px] text-navy transition-colors duration-300 placeholder:text-haze focus:border-navy focus:outline-none"
        />
        <ArcFillButton
          type="submit"
          className="mt-1.5 self-start"
          padding="16px 30px"
          fontSize="11px"
          tracking="0.16em"
          dotSize={8}
          gap="12px"
        >
          {contactPanelCopy.formCta}
        </ArcFillButton>
      </form>

      <div className="relative min-h-[280px] overflow-hidden rounded-[18px] bg-placeholder">
        <iframe
          title={contactPanelCopy.mapTitle}
          src={contactPanelCopy.mapEmbed}
          className="absolute inset-0 h-full w-full border-0 grayscale contrast-[1.06]"
        />
        <a
          href={contactPanelCopy.mapLink}
          className="absolute left-[14px] top-[14px] inline-flex items-center gap-[10px] rounded-full bg-bone/[94%] px-[18px] py-[11px] text-[11px] font-semibold uppercase tracking-label text-navy"
        >
          {contactPanelCopy.mapCta}
        </a>
      </div>
    </div>
  );
}
