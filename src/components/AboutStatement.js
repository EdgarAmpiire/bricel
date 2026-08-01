import { aboutStatement } from "../data/content";
import Reveal from "./primitives/Reveal";
import ArcFillButton from "./primitives/ArcFillButton";

export default function AboutStatement() {
  return (
    <section className="bg-mist px-16 pb-24 pt-[118px]">
      <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-12">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
            ({aboutStatement.eyebrow})
          </p>
        </Reveal>

        <Reveal index={1} as="p" className="text-statement font-bold text-navy">
          {aboutStatement.text.map((chunk, i) => (
            <span key={i} className={chunk.bold ? "text-crimson" : undefined}>
              {chunk.text}
            </span>
          ))}
        </Reveal>

        <Reveal index={2}>
          <ArcFillButton href={aboutStatement.cta.href}>{aboutStatement.cta.label}</ArcFillButton>
        </Reveal>
      </div>
    </section>
  );
}
