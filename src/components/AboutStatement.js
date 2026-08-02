import { aboutStatement } from "../data/content";
import Reveal from "./primitives/Reveal";
import ArcFillButton from "./primitives/ArcFillButton";

export default function AboutStatement() {
  return (
    <section className="bg-mist pt-[118px]">
      <div className="flex flex-col items-center gap-[38px] px-24 pb-[104px] text-center">
        <Reveal index={0}>
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
            ({aboutStatement.eyebrow})
          </p>
        </Reveal>

        <Reveal index={1} as="h2" className="m-0 max-w-[1120px] text-statement font-bold text-navy">
          {aboutStatement.text.map((chunk, i) => (
            <span key={i} className={chunk.bold ? "text-crimson" : undefined}>
              {chunk.text}
            </span>
          ))}
        </Reveal>

        <Reveal index={3}>
          <ArcFillButton href={aboutStatement.cta.href}>{aboutStatement.cta.label}</ArcFillButton>
        </Reveal>
      </div>
    </section>
  );
}
