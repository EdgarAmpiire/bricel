import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SiteFooter from "../components/SiteFooter";
import Reveal from "../components/primitives/Reveal";
import Mask from "../components/primitives/Mask";
import Drift from "../components/primitives/Drift";
import Marquee from "../components/primitives/Marquee";
import CursorFollow from "../components/primitives/CursorFollow";
import { picsum } from "../data/shared";
import { subscribeScrollTick } from "../hooks/useScrollTick";
import { hero, stats, KINDS, sections, orderedWorks, logos } from "../data/work";

const ARROW = (
  <svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
    <path d="M7.5 16.5 L16 8" />
    <path d="M8.4 8 L16 8 L16 15.6" />
  </svg>
);

// The 6-column dense grid only makes sense at laptop+; below that the grid
// itself has fewer columns (2 on phone, 3 on tablet) and each tile's span is
// remapped to roughly the same relative width it has at the full 6-column
// width, rather than staying a literal fraction of a much narrower track.
const SPAN_CLASSES = {
  2: "col-span-1 md:col-span-1 lg:col-span-2",
  3: "col-span-1 md:col-span-2 lg:col-span-3",
  4: "col-span-2 md:col-span-3 lg:col-span-4",
};

function WorkCard({ work, onOpen, onHover }) {
  const [hovered, setHovered] = useState(false);
  const mediaRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const tick = () => {
      const media = mediaRef.current;
      const img = imgRef.current;
      if (!media || !img) return;
      const rect = media.getBoundingClientRect();
      const mid = rect.top + rect.height / 2 - window.innerHeight / 2;
      const pan = (mid * 0.035).toFixed(1);
      img.style.transform = `scale(${hovered ? 1.2 : 1.14}) translate3d(0,${pan}px,0)`;
    };
    tick();
    return subscribeScrollTick(tick);
  }, [hovered]);

  return (
    <div
      className={`flex cursor-pointer flex-col gap-3.5 ${SPAN_CLASSES[work.span]}`}
      onClick={onOpen}
      onMouseEnter={() => {
        setHovered(true);
        onHover(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
        onHover(false);
      }}
    >
      <span ref={mediaRef} className="relative block overflow-hidden bg-placeholder" style={{ aspectRatio: work.ratio }}>
        <img
          ref={imgRef}
          src={picsum(work.seed, 1200, 1200)}
          alt={work.title}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ transition: "transform .35s ease-out, filter .6s ease" }}
        />
        <span
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(0,48,79,0) 34%, rgba(0,32,53,.86) 100%)" }}
        />
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background: "linear-gradient(180deg, rgba(0,48,79,.12) 0%, rgba(0,32,53,.92) 78%)",
            opacity: hovered ? 1 : 0,
            transition: "opacity .6s ease",
          }}
        />

        {work.cat === "film" && (
          <>
            <span
              className="absolute left-1/2 top-1/2 flex h-[78px] w-[78px] items-center justify-center rounded-full bg-crimson/[92%] text-white"
              style={{
                marginLeft: "-39px",
                marginTop: "-39px",
                transform: `scale(${hovered ? 1 : 0.9})`,
                opacity: 0.94,
                transition: "transform .6s cubic-bezier(.16,.84,.24,1)",
              }}
            >
              <span className="absolute inset-0 animate-ping rounded-full border border-crimson/60" />
              <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
                <path d="M8 5.5 L19 12 L8 18.5 Z" />
              </svg>
            </span>
            <span className="absolute right-[14px] top-[14px] rounded-full bg-navy-deep/[72%] px-3.5 py-2 text-[11px] font-semibold tracking-label text-white backdrop-blur-[6px]">
              {work.meta}
            </span>
          </>
        )}

        <span className="pointer-events-none absolute inset-x-0 bottom-0 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3.5 p-[22px]">
          <span className="flex min-w-0 flex-col gap-[7px]">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky">{work.client}</span>
            <span className="block text-[18px] font-bold leading-[1.2] tracking-[-0.025em] text-white">{work.title}</span>
            <span
              className="block overflow-hidden text-[13px] leading-[1.55] text-bone/[78%]"
              style={{
                maxHeight: hovered ? "160px" : "0px",
                opacity: hovered ? 1 : 0,
                marginTop: hovered ? "3px" : "0px",
                transition: "max-height .7s cubic-bezier(.16,.84,.24,1), opacity .5s ease",
              }}
            >
              {work.desc}
            </span>
          </span>
          <span
            className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full text-white"
            style={{
              background: hovered ? "#D02053" : "rgba(245,247,248,.14)",
              transform: hovered ? "translate(4px,-4px)" : "translate(0,0)",
              transition: "transform .6s cubic-bezier(.16,.84,.24,1), background .5s ease",
            }}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
              <path d="M7.5 16.5 L16 8" />
              <path d="M8.4 8 L16 8 L16 15.6" />
            </svg>
          </span>
        </span>
      </span>
    </div>
  );
}

function WorkSection({ section, isOpen, onToggle, onOpenLightbox, onCardHover }) {
  const active = isOpen;
  return (
    <div id={section.id} style={{ scrollMarginTop: "88px" }} className="border-t border-navy/[.22]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${section.id}-panel`}
        className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-8 py-[30px] text-left"
      >
        <span
          className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-fog transition-transform duration-[700ms] ease-glide"
          style={{ transform: active ? "translateX(16px)" : "translateX(0)" }}
        >
          {section.num}
        </span>
        <span
          className="flex min-w-0 items-baseline gap-5 transition-transform duration-[700ms] ease-glide"
          style={{ transform: active ? "translateX(16px)" : "translateX(0)" }}
        >
          <span
            className="text-[clamp(22px,2.95vw,42px)] font-extrabold uppercase leading-[1.04] tracking-[-0.04em] transition-colors duration-500"
            style={{ color: active ? "#D02053" : "#00416A" }}
          >
            {section.label}
          </span>
        </span>
        <span
          className="flex h-[52px] w-[52px] items-center justify-center text-crimson transition-transform duration-[700ms] ease-glide"
          style={{ transform: isOpen ? "rotate(90deg)" : "rotate(0deg)" }}
        >
          {ARROW}
        </span>
      </button>

      <div
        id={`${section.id}-panel`}
        className="grid overflow-hidden transition-[grid-template-rows] duration-1000 ease-glide"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="min-h-0">
          <div className="pb-[90px] pt-1.5">
            <p className="m-0 mb-[34px] max-w-[620px] text-[15px] leading-[1.7] text-slate">{section.blurb}</p>
            <div className="grid grid-cols-2 grid-flow-row-dense items-start gap-2 md:grid-cols-3 lg:grid-cols-6">
              {section.items.map((work) => (
                <WorkCard
                  key={work.id}
                  work={work}
                  onOpen={() => onOpenLightbox(work)}
                  onHover={onCardHover}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Lightbox({ index, list, onClose, onPrev, onNext }) {
  const open = index >= 0 && index < list.length;
  const closeRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "Tab") {
        const focusable = [closeRef.current, prevRef.current, nextRef.current].filter(Boolean);
        const current = focusable.indexOf(document.activeElement);
        e.preventDefault();
        const dir = e.shiftKey ? -1 : 1;
        const nextIndex = (current + dir + focusable.length) % focusable.length;
        focusable[nextIndex]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, onNext, onPrev]);

  if (!open) return null;
  const w = list[index];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 backdrop-blur-[10px] sm:p-11"
      style={{ background: "rgba(0,32,53,0.94)" }}
      role="dialog"
      aria-modal="true"
      aria-label={w.title}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute right-2 top-2 flex items-center gap-2 rounded-full border border-white/40 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-[400ms] hover:bg-white/[14%] sm:right-[34px] sm:top-[30px] sm:gap-3 sm:px-6 sm:py-3.5"
      >
        Close (Esc)
      </button>
      <button
        ref={prevRef}
        type="button"
        onClick={onPrev}
        aria-label="Previous"
        className="absolute left-1 top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-white/35 text-white transition-colors duration-[400ms] hover:bg-white/[14%] sm:left-[26px] sm:h-[58px] sm:w-[58px]"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M14 5 L7 12 L14 19" />
        </svg>
      </button>
      <button
        ref={nextRef}
        type="button"
        onClick={onNext}
        aria-label="Next"
        className="absolute right-1 top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-white/35 text-white transition-colors duration-[400ms] hover:bg-white/[14%] sm:right-[26px] sm:h-[58px] sm:w-[58px]"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M10 5 L17 12 L10 19" />
        </svg>
      </button>

      <div className="flex w-full max-w-[1180px] flex-col gap-[22px]" style={{ maxHeight: "100%" }}>
        <span className="relative block overflow-hidden bg-[#001f34]" style={{ aspectRatio: "16 / 9", maxHeight: "70vh" }}>
          <img src={picsum(w.seed, 1600, 900)} alt={w.title} className="absolute inset-0 h-full w-full object-contain" />
          {w.cat === "film" && (
            <span className="absolute left-1/2 top-1/2 flex h-[92px] w-[92px] items-center justify-center rounded-full bg-crimson/[94%] text-white" style={{ marginLeft: "-46px", marginTop: "-46px" }}>
              <span className="absolute inset-0 animate-ping rounded-full border border-crimson/60" />
              <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                <path d="M8 5.5 L19 12 L8 18.5 Z" />
              </svg>
            </span>
          )}
        </span>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-sky">
              {KINDS[w.cat].label}
              {w.meta ? ` · ${w.meta}` : ""}
            </span>
            <h3 className="m-0 text-[clamp(20px,2.46vw,32px)] font-extrabold uppercase leading-[1.1] tracking-[-0.035em] text-white">
              {w.title}
            </h3>
            <span className="text-[14px] text-bone/60">{w.client}</span>
            <span className="max-w-[640px] text-[14px] leading-[1.6] text-bone/[72%]">{w.desc}</span>
          </div>
          <span className="text-xs font-semibold tracking-[0.16em] text-bone/55">
            {String(index + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [openSection, setOpenSection] = useState(Object.keys(KINDS)[0]);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [logosPaused, setLogosPaused] = useState(false);
  const order = orderedWorks();

  const openLightbox = (work) => setLightboxIndex(order.findIndex((w) => w.id === work.id));

  return (
    <div id="top" className="bg-mist">
      <PageHeader current="work" />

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
            ({hero.eyebrow})
          </Mask>
          <Mask as="h2" index={1} className="m-0 text-[clamp(24px,2.79vw,41px)] font-bold leading-[1.06] tracking-[-0.035em] text-navy">
            {hero.heading}
          </Mask>
        </div>
        <div className="flex flex-col gap-[22px] pt-2">
          <Reveal index={1} as="p" className="m-0 text-[17px] leading-[1.7] text-slate">
            This is <strong className="font-semibold text-navy">{hero.introEmphasis}</strong> — documentaries, event coverage,
            portraiture, annual reports and identity systems produced across Uganda for NGOs, government programmes and growing
            businesses. Browse by section below, or open any piece to view it full frame.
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

      <div className="sticky top-0 z-40 border-y border-navy/[.14] bg-mist/[86%] backdrop-blur-[14px]">
        <div className="flex flex-wrap items-center justify-between gap-8 px-6 py-4 sm:px-8 md:px-12 lg:px-16">
          <div className="flex flex-wrap items-center gap-[26px]">
            <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-slate-fog">Jump to</span>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpenSection(s.id)}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-[#54718A] transition-colors duration-[400ms] hover:text-crimson"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative px-6 pb-[120px] pt-11 sm:px-8 md:px-12 lg:px-16">
        <CursorFollow
          visible={cursorVisible && lightboxIndex < 0}
          width={104}
          className="flex items-center justify-center rounded-full border border-white/40 bg-navy/[42%] text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-[9px]"
          style={{ zIndex: 60, transition: "opacity .35s ease, transform .45s cubic-bezier(.16,.84,.24,1)" }}
        >
          View
        </CursorFollow>

        {sections.map((section) => (
          <WorkSection
            key={section.id}
            section={section}
            isOpen={openSection === section.id}
            onToggle={() => setOpenSection((cur) => (cur === section.id ? null : section.id))}
            onOpenLightbox={openLightbox}
            onCardHover={setCursorVisible}
          />
        ))}
        <span className="block h-px bg-navy/[.22]" />
      </div>

      <Lightbox
        index={lightboxIndex}
        list={order}
        onClose={() => setLightboxIndex(-1)}
        onPrev={() => setLightboxIndex((i) => (i - 1 + order.length) % order.length)}
        onNext={() => setLightboxIndex((i) => (i + 1) % order.length)}
      />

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
