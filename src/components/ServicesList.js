import { useEffect, useRef, useState } from "react";
import {
  services,
  servicesEyebrow,
  servicesHeading,
  servicesCta,
  servicesChipsRowOne,
  servicesChipsRowTwo,
  picsum,
} from "../data/content";
import Marquee from "./primitives/Marquee";
import Reveal from "./primitives/Reveal";
import ArcFillButton from "./primitives/ArcFillButton";

function ServiceRow({ service, index }) {
  const [hovered, setHovered] = useState(false);
  const [shift, setShift] = useState(176 + 26);
  const photoRef = useRef(null);

  useEffect(() => {
    const node = photoRef.current;
    if (!node) return undefined;
    const measure = () => setShift(node.offsetWidth + 26);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Reveal index={0}>
      <div
        className="relative border-t border-navy/[.16] py-11"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          ref={photoRef}
          src={picsum(service.seed, 700, 440)}
          alt={service.title}
          className="pointer-events-none absolute left-0 top-1/2 h-[clamp(72px,7.6vw,116px)] w-[clamp(110px,12vw,176px)] object-cover"
          style={{
            transform: `translate(${hovered ? 20 : 0}px, -50%)`,
            clipPath: hovered ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
            transition: "clip-path .85s cubic-bezier(.2,.8,.2,1), transform .8s cubic-bezier(.2,.8,.2,1)",
          }}
        />

        <a
          href={service.href}
          className="grid grid-cols-1 gap-2 md:grid-cols-[62px_minmax(0,1fr)_minmax(200px,32%)] md:items-center md:gap-1.5"
        >
          <span
            className="flex h-[38px] w-[62px] items-center justify-center rounded-full border border-navy/40 text-xs tracking-[0.08em] text-navy"
            style={{
              transform: `translateX(${hovered ? shift : 0}px)`,
              transition: "transform .8s cubic-bezier(.2,.8,.2,1)",
            }}
          >
            {service.number}
          </span>
          <span
            className={`font-bold transition-colors duration-[400ms] ${
              hovered ? "text-crimson" : "text-navy"
            }`}
            style={{
              fontSize: "clamp(24px,2.29vw,33px)",
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              transform: `translateX(${hovered ? shift : 0}px)`,
              transition: "transform .8s cubic-bezier(.2,.8,.2,1), color .4s ease",
            }}
          >
            {service.title}
          </span>
          <p className="pl-0 text-[16px] leading-[1.65] text-slate md:pl-[26px]">{service.description}</p>
        </a>
      </div>
    </Reveal>
  );
}

function ChipRow({ chips, direction, hue }) {
  const [paused, setPaused] = useState(false);

  return (
    <Marquee direction={direction} duration={184} paused={paused} gapClassName="gap-[14px]">
      {chips.map((chip, i) => (
        <a
          key={`${chip.label}-${i}`}
          href={chip.href}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={`shrink-0 whitespace-nowrap rounded-full px-9 py-[19px] text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-[350ms] ${
            hue === "outline"
              ? "border border-navy/35 text-navy hover:border-navy hover:bg-navy hover:text-white"
              : "border border-navy bg-navy text-white hover:border-crimson hover:bg-crimson"
          }`}
        >
          {chip.label}
        </a>
      ))}
    </Marquee>
  );
}

export default function ServicesList() {
  return (
    <section className="bg-mist pt-[112px]">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 px-6 pb-11 sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-col gap-5">
          <Reveal index={0}>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
              ({servicesEyebrow})
            </p>
          </Reveal>
          <Reveal
            index={1}
            as="h2"
            className="m-0 font-bold text-navy"
            style={{ fontSize: "clamp(34px,4.31vw,62px)", lineHeight: 0.98, letterSpacing: "-0.04em" }}
          >
            {servicesHeading}
          </Reveal>
        </div>
        <Reveal index={1}>
          <ArcFillButton href={servicesCta.href} size="md">
            {servicesCta.label}
          </ArcFillButton>
        </Reveal>
      </div>

      <div className="flex flex-col px-6 pb-24 sm:px-8 md:px-12 lg:px-16">
        {services.map((service) => (
          <ServiceRow key={service.number} service={service} />
        ))}
        <span className="border-t border-navy/[.16]" />
      </div>

      <div className="flex flex-col gap-[14px] overflow-hidden pb-[84px]">
        <ChipRow chips={servicesChipsRowOne} direction="marquee" hue="outline" />
        <ChipRow chips={servicesChipsRowTwo} direction="marqueeBack" hue="solid" />
      </div>
    </section>
  );
}
