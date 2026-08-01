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
    <section className="bg-mist py-[104px]">
      <div className="flex items-end justify-between px-16">
        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
              ({whyChooseUs.eyebrow})
            </p>
          </Reveal>
          <Reveal index={1} as="h2" className="mt-4 text-section font-bold text-navy">
            {whyChooseUs.heading}
          </Reveal>
        </div>
        <Reveal index={2}>
          <ArcFillButton href={whyChooseUs.cta.href} size="md">{whyChooseUs.cta.label}</ArcFillButton>
        </Reveal>
      </div>

      <div
        ref={rowRef}
        onScroll={handleScroll}
        onWheel={handleWheel}
        className="scrollbar-hide mt-16 flex overflow-x-auto pl-16"
      >
        {whyChooseUs.cards.map((card, i) => {
          const fill = Math.min(Math.max(virtual - i, 0), 1) * 100;
          return (
            <div key={card.title} className="flex-[0_0_min(500px,78vw)] pr-16">
              <h3 className="text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-navy">
                {card.title}
              </h3>
              <div className="relative my-7 h-px w-[calc(100%+4rem)] bg-navy/15">
                <div
                  className="absolute inset-y-0 left-0 bg-crimson transition-[width] duration-200 ease-linear"
                  style={{ width: `${fill}%` }}
                />
              </div>
              <p className="text-[17px] leading-[1.65] text-slate">{card.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
