import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SiteFooter from "../components/SiteFooter";
import Reveal from "../components/primitives/Reveal";
import Mask from "../components/primitives/Mask";
import Drift from "../components/primitives/Drift";
import ArcFillButton from "../components/primitives/ArcFillButton";
import Marquee from "../components/primitives/Marquee";
import { unsplash, picsum } from "../data/shared";
import { isTouchDevice } from "../lib/isTouchDevice";
import {
  hero,
  teamPhoto,
  statement,
  mission,
  vision,
  valuesSection,
  values,
  processSection,
  steps,
  teamSection,
  team,
  logos,
} from "../data/about";

function ValueCard({ value, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal delayMs={140 + index * 130}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`relative flex min-h-[300px] flex-col gap-4 overflow-hidden px-[34px] pb-[52px] pt-11 transition-colors duration-[600ms] ${
          hovered ? "bg-[#e8edf0]" : "bg-mist"
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 h-[3px] w-full origin-left bg-crimson transition-transform duration-[900ms] ease-glide"
          style={{ transform: hovered ? "scaleX(1)" : "scaleX(0)" }}
        />
        <span
          className="text-xs font-semibold tracking-[0.16em] text-crimson transition-transform duration-[700ms] ease-glide"
          style={{ transform: hovered ? "translateY(-6px)" : "translateY(0)" }}
        >
          {value.num}
        </span>
        <h3 className="m-0 text-[clamp(19px,1.89vw,26px)] font-bold leading-[1.14] tracking-[-0.025em] text-navy">
          {value.title}
        </h3>
        <p className="m-0 text-[15px] leading-[1.65] text-slate">{value.body}</p>
      </div>
    </Reveal>
  );
}

function StepRow({ step, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal delayMs={140 + index * 130}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative grid grid-cols-[74px_minmax(0,1fr)] items-baseline gap-[22px] border-t border-white/[16%] py-[26px]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -top-px h-px origin-left bg-sky transition-transform duration-[900ms] ease-glide"
          style={{ transform: hovered ? "scaleX(1)" : "scaleX(0)" }}
        />
        <span
          className="text-[13px] font-semibold tracking-[0.1em] text-crimson transition-transform duration-[800ms] ease-glide"
          style={{ transform: hovered ? "translateX(18px)" : "translateX(0)" }}
        >
          {step.num}
        </span>
        <div
          className="flex flex-col gap-2 transition-transform duration-[800ms] ease-glide"
          style={{ transform: hovered ? "translateX(18px)" : "translateX(0)" }}
        >
          <span className="text-[20px] font-semibold tracking-[-0.02em] text-white">{step.title}</span>
          <span className="text-[15px] leading-[1.65] text-bone/[68%]">{step.body}</span>
        </div>
      </div>
    </Reveal>
  );
}

function TeamCard({ member, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    // Failsafe: guarantee the photo reveals even if the observer never fires.
    const failsafe = setTimeout(() => setVisible(true), 2000);
    return () => {
      observer.disconnect();
      clearTimeout(failsafe);
    };
  }, []);

  return (
    <Reveal delayMs={140 + index * 130} className="flex flex-col gap-[18px]">
      <span
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative block overflow-hidden bg-placeholder"
        style={{
          aspectRatio: "4 / 5",
          clipPath: visible ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          transition: "clip-path 1.2s cubic-bezier(.16,.84,.24,1)",
          transitionDelay: `${160 + index * 130}ms`,
        }}
      >
        <img
          src={member.src || picsum(member.seed, 800, 1000)}
          alt={member.role}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            filter: hovered || isTouchDevice() ? "grayscale(0)" : "grayscale(1)",
            transform: hovered ? "scale(1.05)" : "scale(1)",
            transition: "filter .6s ease, transform 1.1s cubic-bezier(.2,.7,.2,1)",
          }}
        />
      </span>
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">{member.role}</span>
        <span className="text-[19px] font-bold tracking-[-0.02em] text-navy">{member.name}</span>
      </div>
    </Reveal>
  );
}

export default function About() {
  const [logosPaused, setLogosPaused] = useState(false);

  return (
    <div id="top" className="bg-mist">
      <PageHeader current="about-us" />

      <div className="flex flex-col items-center gap-[18px] px-6 pb-32 pt-[118px] text-center sm:px-8 lg:px-11">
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

      <div className="relative h-[380px] overflow-hidden bg-navy-tint sm:h-[460px] md:h-[560px] lg:h-[640px]">
        <Drift k={0.05} className="absolute inset-x-0" style={{ inset: "-8% 0", width: "100%", height: "116%" }}>
          <img
            src={unsplash(teamPhoto.photoId, 1900, 1100)}
            alt={teamPhoto.alt}
            className="h-full w-full object-cover"
          />
        </Drift>
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(240,242,243,.55) 0%, rgba(240,242,243,0) 26%, rgba(240,242,243,.12) 42%, rgba(240,242,243,.45) 60%, rgba(240,242,243,.82) 78%, #F0F2F3 93%)",
          }}
        />
      </div>

      <div className="relative z-[1] mt-[-24px] grid grid-cols-1 items-start gap-20 px-6 pb-[118px] sm:px-8 md:grid-cols-2 md:px-12 lg:px-16">
        <div className="flex flex-col gap-[26px] md:sticky md:top-28">
          <Mask index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
            ({statement.eyebrow})
          </Mask>
          <Mask as="h2" index={1} className="m-0 text-[clamp(29px,3.77vw,56px)] font-bold leading-none tracking-[-0.04em] text-navy">
            {statement.heading}
          </Mask>
        </div>
        <div className="flex flex-col gap-6 pt-2">
          <Mask as="p" index={1} className="m-0 text-[clamp(18px,1.8vw,23px)] font-semibold leading-[1.45] tracking-[-0.02em] text-navy">
            {statement.lead}
          </Mask>
          {statement.paragraphs.map((p, i) => (
            <Reveal key={i} index={i + 2} as="p" className="m-0 text-[17px] leading-[1.7] text-slate">
              {p}
            </Reveal>
          ))}
          <Reveal index={4}>
            <ArcFillButton href={statement.cta.href} size="md" className="mt-2.5">
              {statement.cta.label}
            </ArcFillButton>
          </Reveal>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[2px] bg-navy/[.14] md:grid-cols-2">
        <div className="flex flex-col gap-[22px] bg-navy px-6 py-[88px] sm:px-8 md:px-12 lg:px-16">
          <span className="text-xs font-semibold uppercase tracking-eyebrow text-sky">({mission.eyebrow})</span>
          <p className="m-0 text-[clamp(22px,2.46vw,34px)] font-bold leading-[1.28] tracking-[-0.03em] text-white">
            {mission.text}
          </p>
        </div>
        <div className="flex flex-col gap-[22px] bg-navy-deep px-6 py-[88px] sm:px-8 md:px-12 lg:px-16">
          <span className="text-xs font-semibold uppercase tracking-eyebrow text-sky">({vision.eyebrow})</span>
          <p className="m-0 text-[clamp(22px,2.46vw,34px)] font-bold leading-[1.28] tracking-[-0.03em] text-white">
            {vision.text}
          </p>
        </div>
      </div>

      <div className="px-6 pb-[104px] pt-[118px] sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-12 pb-16">
          <div className="flex flex-col gap-5">
            <Reveal index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
              ({valuesSection.eyebrow})
            </Reveal>
            <Mask as="h2" index={1} className="m-0 text-[clamp(34px,4.92vw,62px)] font-bold leading-[0.98] text-navy">
              {valuesSection.heading}
            </Mask>
          </div>
          <Reveal index={1} as="p" className="m-0 max-w-[420px] text-[16px] leading-[1.7] text-slate">
            {valuesSection.lead}
          </Reveal>
        </div>
        <div className="grid grid-cols-1 gap-px bg-navy/[.16] sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <ValueCard key={value.num} value={value} index={i} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 bg-navy-deep md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="flex flex-col gap-11 px-6 py-[104px] sm:px-8 md:px-12 lg:px-16">
          <div className="flex flex-col gap-5">
            <Reveal index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-sky">
              ({processSection.eyebrow})
            </Reveal>
            <Mask as="h2" index={1} className="m-0 text-[clamp(31px,4.1vw,53px)] font-bold leading-[1.02] tracking-[-0.04em] text-white">
              {processSection.heading}
            </Mask>
          </div>
          <div className="flex flex-col">
            {steps.map((step, i) => (
              <StepRow key={step.num} step={step} index={i} />
            ))}
          </div>
        </div>
        <div className="relative min-h-[320px] overflow-hidden sm:min-h-[400px] md:min-h-[480px] lg:min-h-[640px]">
          <Drift k={-0.04} style={{ position: "absolute", inset: "-8% 0", width: "100%", height: "116%" }}>
            <img
              src={picsum(processSection.photoSeed, 1100, 1500)}
              alt="Bricel on location"
              className="h-full w-full object-cover"
            />
          </Drift>
        </div>
      </div>

      <div className="px-6 pb-[104px] pt-[118px] sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-12 pb-14">
          <div className="flex flex-col gap-5">
            <Reveal index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
              ({teamSection.eyebrow})
            </Reveal>
            <Mask as="h2" index={1} className="m-0 text-[clamp(34px,4.92vw,62px)] font-bold leading-[0.98] text-navy">
              {teamSection.heading}
            </Mask>
          </div>
          <Reveal index={1}>
            <ArcFillButton href={teamSection.cta.href} size="md">
              {teamSection.cta.label}
            </ArcFillButton>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <TeamCard key={member.role} member={member} index={i} />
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
