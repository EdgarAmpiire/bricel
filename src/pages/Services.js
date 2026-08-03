import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SiteFooter from "../components/SiteFooter";
import Reveal from "../components/primitives/Reveal";
import Mask from "../components/primitives/Mask";
import Drift from "../components/primitives/Drift";
import ArcFillButton from "../components/primitives/ArcFillButton";
import Marquee from "../components/primitives/Marquee";
import { picsum } from "../data/shared";
import {
  hero,
  statement,
  approach,
  capabilitiesSection,
  services,
  showcaseHeading,
  showcaseCta,
  teasers,
  logos,
} from "../data/services";

function AccordionRow({ service, isOpen, onToggle }) {
  const [hovered, setHovered] = useState(false);
  const active = isOpen || hovered;

  return (
    <div className="border-t border-navy/20">
      <button
        type="button"
        onClick={onToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-expanded={isOpen}
        aria-controls={`service-${service.num}-panel`}
        className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-7 py-[30px] text-left"
      >
        <span
          className="text-xs font-semibold tracking-[0.12em] text-crimson transition-transform duration-[700ms] ease-glide"
          style={{ transform: active ? "translateX(14px)" : "translateX(0)" }}
        >
          {service.num}
        </span>
        <h3
          className="m-0 text-[clamp(18px,2.05vw,30px)] font-extrabold uppercase leading-[1.06] tracking-[-0.035em] transition-[transform,color] duration-[700ms] ease-glide"
          style={{ color: active ? "#D02053" : "#00416A", transform: active ? "translateX(14px)" : "translateX(0)" }}
        >
          {service.title}
        </h3>
        <span
          className="flex h-11 w-11 items-center justify-center text-crimson transition-transform duration-[700ms] ease-glide"
          style={{ transform: isOpen ? "rotate(90deg)" : "rotate(0deg)" }}
        >
          <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
            <path d="M7.5 16.5 L16 8" />
            <path d="M8.4 8 L16 8 L16 15.6" />
          </svg>
        </span>
      </button>

      <div
        id={`service-${service.num}-panel`}
        className="grid overflow-hidden transition-[grid-template-rows] duration-1000 ease-glide"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="min-h-0">
          <div className="grid grid-cols-1 gap-11 pb-[52px] pt-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,0.5fr)]">
            <p className="m-0 text-[16px] leading-[1.7] text-slate">{service.body}</p>
            <div className="flex flex-col gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-fog">{service.listLabel}</span>
              <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {service.items.map((item) => (
                  <span key={item} className="grid grid-cols-[5px_minmax(0,1fr)] items-start gap-3 text-[15px] leading-[1.5] text-[#3f5a70]">
                    <span className="mt-[0.55em] h-[5px] w-[5px] rounded-full bg-sky" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
            <span className="relative block overflow-hidden bg-placeholder" style={{ aspectRatio: "4 / 3" }}>
              <img src={picsum(service.seed, 1000, 760)} alt={service.title} className="absolute inset-0 h-full w-full object-cover" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeaserRow({ teaser, index, hoveredIndex, onEnter, onLeave }) {
  const isHovered = hoveredIndex === index;
  const dimmed = hoveredIndex !== null && !isHovered;

  return (
    <Link
      to="/work"
      onMouseEnter={() => onEnter(index)}
      onMouseLeave={onLeave}
      className="relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-7 border-t border-white/[22%] py-[34px]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -top-px h-px origin-left bg-crimson transition-transform duration-[900ms] ease-glide"
        style={{ transform: isHovered ? "scaleX(1)" : "scaleX(0)" }}
      />
      <span
        className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky transition-transform duration-[800ms] ease-glide"
        style={{ transform: isHovered ? "translateX(16px)" : "translateX(0)" }}
      >
        {teaser.tag}
      </span>
      <span
        className="text-[clamp(18px,2.05vw,30px)] font-extrabold uppercase leading-[1.06] tracking-[-0.035em] transition-[transform,color] duration-[800ms] ease-glide"
        style={{
          transform: isHovered ? "translateX(16px)" : "translateX(0)",
          color: dimmed ? "rgba(255,255,255,.42)" : "#fff",
        }}
      >
        {teaser.label}
      </span>
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center text-crimson transition-transform duration-[700ms] ease-glide"
        style={{ transform: isHovered ? "translate(6px,-6px)" : "translate(0,0)" }}
      >
        <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
          <path d="M7.5 16.5 L16 8" />
          <path d="M8.4 8 L16 8 L16 15.6" />
        </svg>
      </span>
    </Link>
  );
}

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0);
  const [hoveredTeaser, setHoveredTeaser] = useState(null);
  const [logosPaused, setLogosPaused] = useState(false);
  const activeTeaser = hoveredTeaser ?? 0;

  return (
    <div id="top" className="bg-mist">
      <PageHeader current="services" />

      <div className="flex flex-col items-center gap-[18px] px-6 pb-[108px] pt-28 text-center sm:px-8 lg:px-11">
        <Drift k={0.045}>
          <Mask
            as="h1"
            index={0}
            className="m-0 font-extrabold uppercase text-navy"
            style={{ fontSize: "clamp(44px,9.02vw,121px)", lineHeight: 0.92, letterSpacing: "-0.05em" }}
          >
            {hero.title}
          </Mask>
        </Drift>
        <Mask as="div" index={1} className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-slate-fog">
          <span>
            (<Link to="/" className="text-slate-fog hover:text-crimson">
              {hero.breadcrumb.home}
            </Link>
            {"–"}
            <span className="text-navy">{hero.breadcrumb.current}</span>)
          </span>
        </Mask>
      </div>

      <div className="px-6 sm:px-8 md:px-12 lg:px-16">
        <span className="block h-px bg-navy/20" />
      </div>

      <div className="grid grid-cols-1 items-start gap-20 px-6 pb-28 pt-[104px] sm:px-8 md:px-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:px-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28">
          <Mask index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
            ({statement.eyebrow})
          </Mask>
          <Mask as="h2" index={1} className="m-0 text-[clamp(24px,2.79vw,41px)] font-bold leading-[1.06] tracking-[-0.035em] text-navy">
            {statement.heading}
          </Mask>
        </div>
        <div className="flex flex-col gap-6 pt-2">
          <Mask as="p" index={1} className="m-0 text-[clamp(18px,1.72vw,22px)] font-semibold leading-[1.5] tracking-[-0.02em] text-navy">
            {statement.lead}
          </Mask>
          <Reveal index={2} as="p" className="m-0 text-[17px] leading-[1.7] text-slate">
            At Bricel Enterprise Ltd, we provide integrated solutions tailored to your unique goals and challenges. Our approach is{" "}
            <strong className="font-semibold text-navy">{statement.emphasis}</strong> — ensuring every project delivers measurable
            results and an outstanding client experience.
          </Reveal>
          <Reveal index={3} className="mt-2 flex flex-wrap gap-[10px]">
            {approach.map((a) => (
              <span key={a} className="rounded-full border border-navy/30 px-6 py-[13px] text-xs font-semibold uppercase tracking-[0.12em] text-navy">
                {a}
              </span>
            ))}
          </Reveal>
        </div>
      </div>

      <div className="px-6 pb-[120px] sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-12 pb-14">
          <div className="flex flex-col gap-5">
            <Mask index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
              ({capabilitiesSection.eyebrow})
            </Mask>
            <Mask as="h2" index={1} className="m-0 text-[clamp(24px,2.79vw,41px)] font-bold leading-[1.06] tracking-[-0.035em] text-navy">
              {capabilitiesSection.heading}
            </Mask>
          </div>
          <ArcFillButton href={capabilitiesSection.cta.href} size="md">
            {capabilitiesSection.cta.label}
          </ArcFillButton>
        </div>

        <div className="flex flex-col">
          {services.map((service, i) => (
            <AccordionRow
              key={service.num}
              service={service}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex((cur) => (cur === i ? -1 : i))}
            />
          ))}
          <span className="block h-px bg-navy/[.18]" />
        </div>
      </div>

      <div className="relative flex min-h-[500px] flex-col justify-between overflow-hidden bg-navy-deep sm:min-h-[600px] lg:min-h-[760px]">
        {teasers.map((t, i) => (
          <img
            key={t.seed}
            src={picsum(t.seed, 1800, 1100)}
            alt={t.label}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: activeTeaser === i ? 1 : 0,
              transform: activeTeaser === i ? "scale(1)" : "scale(1.06)",
              transition: "opacity 1.1s ease, transform 2.2s cubic-bezier(.16,.84,.24,1)",
            }}
          />
        ))}
        <span
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(115deg, rgba(0,48,79,.94) 0%, rgba(0,48,79,.7) 46%, rgba(0,48,79,.42) 100%)" }}
        />

        <div className="relative flex flex-wrap items-start justify-between gap-14 px-6 pt-[104px] sm:px-8 md:px-12 lg:px-16">
          <Mask as="h2" index={1} className="m-0 max-w-[620px] text-[clamp(24px,2.79vw,41px)] font-bold leading-[1.06] tracking-[-0.035em] text-white">
            {showcaseHeading}
          </Mask>
          <ArcFillButton href={showcaseCta.href} variant="white" size="md">
            {showcaseCta.label}
          </ArcFillButton>
        </div>

        <div className="relative flex flex-col px-6 pb-10 sm:px-8 md:px-12 lg:px-16">
          {teasers.map((t, i) => (
            <TeaserRow
              key={t.seed}
              teaser={t}
              index={i}
              hoveredIndex={hoveredTeaser}
              onEnter={setHoveredTeaser}
              onLeave={() => setHoveredTeaser(null)}
            />
          ))}
        </div>
      </div>

      <div
        className="flex overflow-hidden bg-bone py-[86px]"
        onMouseEnter={() => setLogosPaused(true)}
        onMouseLeave={() => setLogosPaused(false)}
      >
        <Marquee direction="marqueeLogos" duration={52} paused={logosPaused} gapClassName="gap-[110px]">
          {logos.map((name, i) => (
            <span
              key={i}
              className="shrink-0 whitespace-nowrap text-[26px] font-bold tracking-[-0.03em] text-navy/45 transition-colors duration-[400ms] hover:text-navy"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </div>

      <SiteFooter />
    </div>
  );
}
