import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { footerCols, footerFacts, footerCopy, footerBottom, contactPanelSocials } from "../data/shared";
import ArcFillButton from "./primitives/ArcFillButton";
import Reveal from "./primitives/Reveal";
import Mask from "./primitives/Mask";
import { prefersReducedMotion } from "../lib/reducedMotion";

function FootLink({ href, label }) {
  const internal = href.startsWith("/");
  const Tag = internal ? Link : "a";
  const linkProps = internal ? { to: href } : { href };
  return (
    <Tag
      {...linkProps}
      className="group relative text-[14px] font-medium text-bone/[78%] transition-colors duration-[400ms] hover:text-white"
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="absolute -bottom-1 left-0 right-0 h-px origin-left scale-x-0 bg-crimson transition-transform duration-500 ease-glide group-hover:scale-x-100"
      />
    </Tag>
  );
}

export default function SiteFooter() {
  const footerRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = footerRef.current;
    if (!node || prefersReducedMotion()) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const reduced = prefersReducedMotion();
  const baselineY = reduced || inView ? "22%" : "48%";

  return (
    <footer ref={footerRef} className="relative w-full overflow-hidden bg-navy-deep">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden"
      >
        <span
          className="block"
          style={{
            width: "min(92vw, 1500px)",
            transform: `translateY(${baselineY})`,
            transition: reduced ? "none" : "transform 1.6s cubic-bezier(.16,.84,.24,1)",
          }}
        >
          <img src="/brand/bricel-wordmark-white.png" alt="" className="block h-auto w-full opacity-[0.07]" />
        </span>
      </span>

      <div className="relative grid grid-cols-1 gap-x-16 gap-y-14 px-6 pb-[72px] pt-24 sm:px-8 md:grid-cols-2 md:px-12 lg:px-16">
        <div className="flex flex-col items-start gap-[30px]">
          <Reveal
            index={0}
            as="img"
            src="/brand/bricel-wordmark-white.png"
            alt="Bricel"
            className="block h-10 w-auto"
          />
          <Mask index={0} className="max-w-[22ch]" as="h2">
            <span
              className="m-0 block font-bold text-white"
              style={{
                fontSize: "clamp(22px,2.38vw,34px)",
                lineHeight: 1.1,
                letterSpacing: "-0.035em",
                textWrap: "pretty",
              }}
            >
              {footerCopy.heading}
            </span>
          </Mask>
          <Reveal index={2}>
            <ArcFillButton
              href={footerCopy.cta.href}
              variant="white"
              padding="22px 40px"
              fontSize="12px"
              tracking="0.16em"
              dotSize={9}
              gap="14px"
            >
              {footerCopy.cta.label}
            </ArcFillButton>
          </Reveal>
        </div>

        <div
          className="grid gap-x-8 gap-y-9 pt-1.5"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}
        >
          {footerCols.map((col) => (
            <Reveal index={1} key={col.title} className="flex flex-col gap-[18px]">
              <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-bone/70">{col.title}</span>
              <div className="flex flex-col items-start gap-3">
                {col.links.map((l) => (
                  <FootLink key={l.label} href={l.href} label={l.label} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="relative grid grid-cols-2 gap-8 border-t border-white/[14%] px-6 pb-[46px] pt-[34px] sm:grid-cols-4 sm:px-8 md:px-12 lg:px-16">
        {footerFacts.map((d) => (
          <div key={d.label} className="flex flex-col gap-[9px]">
            <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-bone/70">{d.label}</span>
            <a
              href={d.href}
              className="font-semibold text-white transition-colors duration-300 hover:text-sky"
              style={{
                fontSize: "clamp(14px,1.02vw,17px)",
                letterSpacing: "-0.015em",
                lineHeight: 1.45,
                textWrap: "pretty",
              }}
            >
              {d.value}
            </a>
          </div>
        ))}
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-8 border-t border-white/[14%] px-6 pb-[5px] pt-[26px] sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-wrap items-center gap-[26px]">
          <span className="text-[13px] text-bone/[62%]">{footerBottom.copyright}</span>
          <span className="text-[13px] text-bone/[62%]">{footerBottom.rights}</span>
        </div>
        <div className="flex flex-wrap gap-[10px]">
          {contactPanelSocials.map((s) => (
            <ArcFillButton
              key={s.label}
              href={s.href}
              variant="white"
              showDot={false}
              padding="12px 22px"
              fontSize="11px"
              tracking="0.12em"
              gap="0px"
            >
              {s.label}
            </ArcFillButton>
          ))}
        </div>
      </div>
    </footer>
  );
}
