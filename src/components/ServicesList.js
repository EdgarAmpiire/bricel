import { useEffect, useRef, useState } from "react";
import { services, servicesChipsRowOne, servicesChipsRowTwo, picsum } from "../data/content";
import Marquee from "./primitives/Marquee";
import Reveal from "./primitives/Reveal";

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
    <Reveal index={index}>
      <div
        className="relative border-t border-navy/[.16] py-11"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          ref={photoRef}
          className="pointer-events-none absolute left-0 top-1/2 h-[116px] w-[176px] overflow-hidden"
          style={{
            transform: `translate(${hovered ? 20 : 0}px, -50%)`,
            clipPath: hovered ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
            transition: "clip-path .85s cubic-bezier(.2,.8,.2,1), transform .85s cubic-bezier(.2,.8,.2,1)",
          }}
        >
          <img src={picsum(service.seed, 352, 232)} alt="" className="h-full w-full object-cover" />
        </div>

        <a
          href={service.href}
          className="grid grid-cols-[62px_minmax(0,1fr)_minmax(240px,32%)] items-center gap-1.5"
        >
          <span
            className="flex h-[38px] w-[62px] items-center justify-center rounded-full border border-navy/40 text-xs font-semibold text-navy"
            style={{
              transform: `translateX(${hovered ? shift : 0}px)`,
              transition: "transform .8s cubic-bezier(.2,.8,.2,1)",
            }}
          >
            {service.number}
          </span>
          <span
            className={`text-row font-bold transition-colors duration-500 ${
              hovered ? "text-crimson" : "text-navy"
            }`}
            style={{
              transform: `translateX(${hovered ? shift : 0}px)`,
              transition: "transform .8s cubic-bezier(.2,.8,.2,1), color .5s",
            }}
          >
            {service.title}
          </span>
          <p className="text-[17px] leading-[1.65] text-slate">{service.description}</p>
        </a>
      </div>
    </Reveal>
  );
}

function ChipRow({ chips, direction, hue }) {
  const [paused, setPaused] = useState(false);

  return (
    <Marquee direction={direction} duration={46} paused={paused} gapClassName="gap-4" className="py-2">
      {chips.map((chip, i) => (
        <a
          key={`${chip.label}-${i}`}
          href={chip.href}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={`shrink-0 whitespace-nowrap rounded-full px-9 py-[19px] text-sm font-semibold uppercase tracking-label transition-colors duration-300 ${
            hue === "outline"
              ? "border border-navy text-navy hover:bg-navy hover:text-white"
              : "bg-navy text-white hover:bg-crimson"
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
    <section className="bg-mist px-16 py-[104px]">
      <Reveal as="h2" className="text-section font-bold text-navy">
        Why Our Studio
      </Reveal>

      <div className="mt-16">
        {services.map((service, i) => (
          <ServiceRow key={service.number} service={service} index={i} />
        ))}
      </div>

      <div className="mt-16 space-y-6">
        <ChipRow chips={servicesChipsRowOne} direction="marquee" hue="outline" />
        <ChipRow chips={servicesChipsRowTwo} direction="marqueeBack" hue="solid" />
      </div>
    </section>
  );
}
