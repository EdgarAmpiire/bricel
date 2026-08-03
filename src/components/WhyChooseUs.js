import { useRef, useState } from "react";
import { whyChooseUs } from "../data/content";
import Reveal from "./primitives/Reveal";
import ArcFillButton from "./primitives/ArcFillButton";

export default function WhyChooseUs() {
  const rowRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const handleScroll = (e) => {
    const row = e.currentTarget;
    const max = row.scrollWidth - row.clientWidth;
    setProgress(max > 0 ? row.scrollLeft / max : 0);
  };

  const handleWheel = (e) => {
    const row = rowRef.current;
    if (!row) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const max = row.scrollWidth - row.clientWidth;
    const atStart = row.scrollLeft <= 0;
    const atEnd = row.scrollLeft >= max;
    if ((delta > 0 && !atEnd) || (delta < 0 && !atStart)) {
      e.preventDefault();
      row.scrollLeft += delta;
    }
  };

  const virtual = 1 + progress * (whyChooseUs.cards.length - 1);

  return (
    <section className="bg-mist pb-[120px] pt-[112px]">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 px-6 pb-16 sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-col gap-5">
          <Reveal index={0}>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
              ({whyChooseUs.eyebrow})
            </p>
          </Reveal>
          <Reveal
            index={1}
            as="h2"
            className="m-0 font-bold text-navy"
            style={{ fontSize: "clamp(34px,4.31vw,62px)", lineHeight: 0.98, letterSpacing: "-0.04em" }}
          >
            {whyChooseUs.heading}
          </Reveal>
        </div>
        <Reveal index={1}>
          <ArcFillButton href={whyChooseUs.cta.href} size="md">
            {whyChooseUs.cta.label}
          </ArcFillButton>
        </Reveal>
      </div>

      <div
        ref={rowRef}
        onScroll={handleScroll}
        onWheel={handleWheel}
        className="scrollbar-hide flex overflow-x-auto px-6 sm:px-8 md:px-12 lg:px-16"
      >
        {whyChooseUs.cards.map((card, i) => {
          const fill = Math.min(Math.max(virtual - i, 0), 1) * 100;
          return (
            <div key={card.title} className="flex flex-[0_0_min(500px,78vw)] flex-col gap-[34px] pr-16">
              <h3 className="m-0 min-h-[118px] text-[29px] font-bold leading-[1.12] tracking-[-0.03em] text-navy">
                {card.title}
              </h3>
              <span className="relative block h-px w-[calc(100%+4rem)] bg-navy/[.18]">
                <span
                  className="absolute inset-y-0 left-0 block bg-crimson transition-[width] duration-[100ms] ease-linear"
                  style={{ width: `${fill}%` }}
                />
              </span>
              <p className="m-0 min-h-[112px] text-[16px] leading-[1.65] text-slate">{card.body}</p>
              <a
                href={whyChooseUs.readMore.href}
                className="inline-flex items-center gap-[10px] text-xs font-semibold uppercase tracking-[0.16em] text-crimson transition-colors duration-300 hover:text-navy"
              >
                {whyChooseUs.readMore.label}
                <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-crimson" aria-hidden="true" />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
