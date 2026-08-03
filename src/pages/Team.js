import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SiteFooter from "../components/SiteFooter";
import Reveal from "../components/primitives/Reveal";
import Mask from "../components/primitives/Mask";
import Drift from "../components/primitives/Drift";
import Marquee from "../components/primitives/Marquee";
import ArcFillButton from "../components/primitives/ArcFillButton";
import CursorFollow from "../components/primitives/CursorFollow";
import { picsum } from "../data/shared";
import { hero, intro, stats, team, skills, openRolesSection, roles } from "../data/team";

const ARROW_44 = (
  <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
    <path d="M7.5 16.5 L16 8" />
    <path d="M8.4 8 L16 8 L16 15.6" />
  </svg>
);

const ARROW_34 = (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
    <path d="M7.5 16.5 L16 8" />
    <path d="M8.4 8 L16 8 L16 15.6" />
  </svg>
);

function PersonRow({ person, onHover }) {
  const [hovered, setHovered] = useState(false);
  const roleStyle = { color: hovered ? "#00416A" : "#7d8f9c" };
  return (
    <div
      className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-t border-navy/[.22] py-[30px] md:grid-cols-[auto_minmax(0,1fr)_minmax(0,0.85fr)_auto] md:gap-9"
      onMouseEnter={() => {
        setHovered(true);
        onHover(person);
      }}
      onMouseLeave={() => {
        setHovered(false);
        onHover(null);
      }}
    >
      <span
        className="text-[11px] font-semibold tracking-[0.16em] text-haze transition-transform duration-[700ms] ease-glide"
        style={{ transform: hovered ? "translateX(16px)" : "translateX(0)" }}
      >
        {person.num}
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span
          className="text-[clamp(20px,2.62vw,37px)] font-extrabold uppercase leading-[1.04] tracking-[-0.04em] transition-[transform,color] duration-[700ms] ease-glide"
          style={{ color: hovered ? "#D02053" : "#00416A", transform: hovered ? "translateX(16px)" : "translateX(0)" }}
        >
          {person.name}
        </span>
        <span className="text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 md:hidden" style={roleStyle}>
          {person.role}
        </span>
      </span>
      <span
        className="hidden text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 md:block"
        style={roleStyle}
      >
        {person.role}
      </span>
      <span
        className="flex h-11 w-11 items-center justify-center text-crimson transition-[opacity,transform] duration-500"
        style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateX(0)" : "translateX(-10px)" }}
      >
        {ARROW_44}
      </span>
    </div>
  );
}

function RoleRow({ role }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={openRolesSection.cta.href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-7 border-t border-navy/[.18] py-[30px] transition-[padding-left] duration-[600ms] ease-glide"
      style={{ paddingLeft: hovered ? "16px" : "0px" }}
    >
      <span className="flex min-w-0 flex-col gap-[9px]">
        <span
          className="text-[clamp(18px,1.8vw,26px)] font-bold leading-[1.15] tracking-[-0.03em] transition-colors duration-500"
          style={{ color: hovered ? "#D02053" : "#00416A" }}
        >
          {role.title}
        </span>
        <span className="text-xs font-semibold uppercase tracking-label text-slate-fog">{role.meta}</span>
      </span>
      <span
        className="flex h-[34px] w-[34px] items-center justify-center text-crimson transition-transform duration-[600ms] ease-glide"
        style={{ transform: hovered ? "translate(4px,-4px)" : "translate(0,0)" }}
      >
        {ARROW_34}
      </span>
    </a>
  );
}

export default function Team() {
  const [hoveredPerson, setHoveredPerson] = useState(null);

  return (
    <div id="top" className="bg-mist">
      <PageHeader current="team" />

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

      <div className="grid grid-cols-1 items-start gap-20 px-6 pb-[84px] pt-24 sm:px-8 md:px-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:px-16">
        <div className="flex flex-col gap-6">
          <Mask index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
            ({intro.eyebrow})
          </Mask>
          <Mask as="h2" index={1} className="m-0 text-[clamp(24px,2.79vw,41px)] font-bold leading-[1.06] tracking-[-0.035em] text-navy">
            {intro.heading}
          </Mask>
        </div>
        <div className="flex flex-col gap-[22px] pt-2">
          <Reveal index={1} as="p" className="m-0 text-[17px] leading-[1.7] text-slate">
            {intro.body}
          </Reveal>
          <Reveal index={2} className="grid grid-cols-3 gap-6 border-t border-navy/[.18] pt-1.5">
            {stats.map((s) => (
              <div key={s.k} className="flex flex-col gap-1.5 pt-[22px]">
                <span className="text-[clamp(26px,2.79vw,36px)] font-extrabold leading-none tracking-[-0.04em] text-navy">{s.n}</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-fog">{s.k}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <div className="relative px-6 pb-[110px] pt-5 sm:px-8 md:px-12 lg:px-16">
        <CursorFollow
          visible={Boolean(hoveredPerson)}
          width={240}
          height={300}
          scaleFrom={0.86}
          className="bg-placeholder"
        >
          {hoveredPerson && (
            <img
              src={hoveredPerson.src || picsum(hoveredPerson.seed, 800, 1000)}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </CursorFollow>

        {team.map((person) => (
          <PersonRow key={person.num} person={person} onHover={setHoveredPerson} />
        ))}
        <span className="block h-px bg-navy/[.22]" />
      </div>

      <div className="flex overflow-hidden bg-bone py-[86px]">
        <Marquee direction="marqueeLogos" duration={52} gapClassName="gap-[110px]">
          {skills.map((name, i) => (
            <span
              key={i}
              className="shrink-0 whitespace-nowrap text-[26px] font-bold tracking-[-0.03em] text-navy/45 transition-colors duration-[400ms] hover:text-navy"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </div>

      <div className="grid grid-cols-1 items-start gap-[72px] px-6 pb-10 pt-[110px] sm:px-8 md:px-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-16">
        <div className="flex flex-col gap-[22px] lg:sticky lg:top-10">
          <Mask index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
            ({openRolesSection.eyebrow})
          </Mask>
          <Mask
            as="h2"
            index={1}
            className="m-0 font-extrabold uppercase text-navy"
            style={{ fontSize: "clamp(26px,3.28vw,48px)", lineHeight: 1.02, letterSpacing: "-0.04em" }}
          >
            {openRolesSection.heading}
          </Mask>
          <Reveal index={2} as="p" className="m-0 max-w-[400px] text-[16px] leading-[1.7] text-slate">
            {openRolesSection.body}
          </Reveal>
          <Reveal index={3}>
            <ArcFillButton
              href={openRolesSection.cta.href}
              className="mt-2"
              padding="20px 36px"
              fontSize="12px"
              tracking="0.16em"
              dotSize={8}
            >
              {openRolesSection.cta.label}
            </ArcFillButton>
          </Reveal>
        </div>
        <div className="flex flex-col">
          {roles.map((role) => (
            <RoleRow key={role.title} role={role} />
          ))}
          <span className="block h-px bg-navy/[.18]" />
        </div>
      </div>

      <div className="h-[5px]" />

      <SiteFooter />
    </div>
  );
}
