import { useEffect, useState } from "react";
import { heroSlides, heroCopy, socialLinks, picsum } from "../data/content";
import Marquee from "./primitives/Marquee";
import Reveal from "./primitives/Reveal";
import SiteHeader from "./SiteHeader";

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveSlide((i) => (i + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-navy-deep">
      <div className="absolute inset-0">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.id}
            className="absolute inset-0 transition-opacity duration-[1.4s] ease-[cubic-bezier(.4,0,.2,1)]"
            style={{ opacity: i === activeSlide ? 1 : 0 }}
          >
            <img
              src={picsum(slide.seed, 1600, 1000)}
              alt=""
              className="h-full w-full object-cover transition-transform duration-[6s] ease-linear"
              style={{ transform: i === activeSlide ? "scale(1.09)" : "scale(1)" }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,48,79,.62), rgba(0,48,79,.42) 45%, rgba(0,48,79,.88))",
              }}
            />
          </div>
        ))}
      </div>

      <div className="relative flex h-full flex-col">
        <SiteHeader />

        <div className="flex flex-1 items-center overflow-hidden">
          <Marquee direction="marqueeHero" duration={60} gapClassName="gap-24" className="w-full">
            <span
              className="whitespace-nowrap font-extrabold leading-none tracking-[-0.05em] text-white"
              style={{ fontSize: "clamp(56px,11.53vw,166px)" }}
            >
              {heroCopy.marqueeWord}
            </span>
          </Marquee>
        </div>

        <div className="grid grid-cols-1 items-end gap-8 px-6 pb-12 sm:px-8 md:grid-cols-2 lg:px-11">
          <Reveal index={1} className="flex flex-wrap gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="rounded-full border border-white/40 px-[22px] py-[11px] text-xs uppercase tracking-label text-white transition-colors duration-300 hover:bg-white hover:text-navy"
              >
                {s.label}
              </a>
            ))}
          </Reveal>
          <Reveal index={2} className="flex max-w-[520px] flex-col gap-3 justify-self-end text-left">
            <h2 className="m-0 text-[26px] font-bold leading-[1.2] tracking-[-0.025em] text-white">
              {heroCopy.headline}
            </h2>
            <p className="m-0 text-xs uppercase tracking-label text-bone/[82%]">{heroCopy.subline}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
