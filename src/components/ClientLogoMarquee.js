import { clientLogos } from "../data/content";
import Marquee from "./primitives/Marquee";

export default function ClientLogoMarquee() {
  return (
    <section className="bg-mist py-[86px]">
      <Marquee direction="marqueeLogos" duration={52} gapClassName="gap-[110px]">
        {clientLogos.map((name, i) => (
          <span key={i} className="shrink-0 whitespace-nowrap text-[30px] font-bold tracking-[-0.02em] text-navy/45">
            {name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
