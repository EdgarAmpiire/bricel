import { useEffect, useRef, useState } from "react";
import { footer, socialLinks } from "../data/content";
import ArcFillButton from "./primitives/ArcFillButton";
import Reveal from "./primitives/Reveal";

export default function SiteFooter({
  strapline = footer.strapline,
  copyright = footer.copyright,
  location = footer.location,
}) {
  const ghostWrapRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ghostWrapRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="relative w-full overflow-hidden bg-navy-deep pt-[104px]">
      <span
        ref={ghostWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 flex justify-center overflow-hidden"
        style={{ bottom: "-42px", height: "30vw", maxHeight: "420px" }}
      >
        <span
          className="block whitespace-nowrap font-extrabold text-white/[.045]"
          style={{
            fontSize: "min(40vw, 560px)",
            lineHeight: 0.74,
            letterSpacing: "-0.05em",
            transform: inView ? "translateY(0)" : "translateY(100%)",
            transition: "transform 1.4s cubic-bezier(.16,.84,.24,1)",
          }}
        >
          bricel
        </span>
      </span>

      <div className="relative px-16">
        <Reveal index={0} className="flex items-start gap-14">
          <a href="/" className="flex items-center gap-[9px]">
            <span className="text-[30px] font-bold leading-none tracking-[-0.045em] text-white">bricel</span>
            <span className="mb-3 block h-[9px] w-[9px] rounded-full bg-crimson" aria-hidden="true" />
          </a>
          <p className="m-0 max-w-[340px] text-xs font-semibold uppercase leading-[1.9] tracking-label text-bone/[72%]">
            {strapline}
          </p>
        </Reveal>

        <Reveal index={1}>
          <a
            href={`mailto:${footer.email}`}
            className="group relative mt-11 inline-flex items-stretch gap-[26px] text-call font-extrabold text-white"
          >
            <span className="block overflow-hidden" style={{ height: "1.06em" }}>
              <span
                className="block transition-transform duration-[.85s] ease-glide group-hover:-translate-y-1/2"
              >
                <span className="block whitespace-nowrap" style={{ height: "1.06em", lineHeight: "1.06em" }}>
                  {footer.getInTouch}
                </span>
                <span
                  className="block whitespace-nowrap text-sky"
                  style={{ height: "1.06em", lineHeight: "1.06em" }}
                >
                  {footer.getInTouch}
                </span>
              </span>
            </span>
            <span
              className="flex items-center justify-center px-[6px] leading-none text-crimson transition-transform duration-[.9s] ease-glide group-hover:scale-[1.12]"
              style={{ height: "1.06em" }}
            >
              @
            </span>
          </a>
        </Reveal>

        <Reveal index={2} className="mt-[46px] flex flex-wrap items-center justify-between gap-12 pb-16">
          <div className="flex flex-wrap items-center gap-[74px]">
            <a
              href={`mailto:${footer.email}`}
              className="font-semibold tracking-[-0.03em] text-bone/50 transition-colors duration-300 hover:text-white"
              style={{ fontSize: "clamp(20px,2.6vw,38px)" }}
            >
              {footer.email}
            </a>
            <a
              href={`tel:${footer.phone.replace(/\s/g, "")}`}
              className="font-semibold tracking-[-0.03em] text-bone/50 transition-colors duration-300 hover:text-white"
              style={{ fontSize: "clamp(20px,2.6vw,38px)" }}
            >
              {footer.phone}
            </a>
          </div>

          <div className="flex gap-3">
            {socialLinks.map((s) => (
              <ArcFillButton key={s.label} href={s.href} variant="white" size="sm">
                {s.label}
              </ArcFillButton>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="relative flex items-center justify-between gap-8 border-t border-white/[14%] px-16 py-[30px] text-[15px] text-bone/50">
        <span>{copyright}</span>
        <span>{location}</span>
      </div>

      <a
        href="#top"
        className="absolute bottom-[112px] right-0 flex items-center gap-3 px-[22px] py-[18px] text-xs font-semibold uppercase tracking-[0.18em] text-crimson transition-colors duration-300 hover:text-white"
        style={{ writingMode: "vertical-rl" }}
      >
        Back to top <span className="text-[15px]">↑</span>
      </a>
    </footer>
  );
}
