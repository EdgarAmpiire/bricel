import { useEffect, useRef, useState } from "react";
import { testimonials, testimonialsEyebrow, testimonialPhotos, picsum } from "../data/content";
import Reveal from "./primitives/Reveal";

function ArrowIcon({ rotated }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width="72"
      height="72"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      style={rotated ? { transform: "rotate(180deg)" } : undefined}
    >
      <line x1="31" y1="31" x2="7" y2="7" />
      <polyline points="7,30 7,7 30,7" />
    </svg>
  );
}

function Arrow({ direction, onClick, disabled }) {
  const rotated = direction === "next";
  const nudge = rotated ? "hover:translate-x-2 hover:translate-y-2" : "hover:-translate-x-2 hover:-translate-y-2";
  return (
    <span className="flex h-[69px] items-center">
      <button
        type="button"
        aria-label={direction === "next" ? "Next testimonial" : "Previous testimonial"}
        onClick={onClick}
        disabled={disabled}
        className={`flex items-center justify-center text-white/70 transition-all duration-300 hover:text-crimson hover:opacity-100 ${nudge}`}
      >
        <ArrowIcon rotated={rotated} />
      </button>
    </span>
  );
}

function PhotoColumn({ seeds, align, baseOffset, parallax }) {
  return (
    <div
      className={`flex flex-col gap-[50px] ${align === "end" ? "items-end" : "items-start"}`}
      style={{ transform: `translateY(${baseOffset + parallax}px)`, transition: "transform 60ms linear" }}
    >
      {seeds.map((seed) => (
        <div key={seed} className="aspect-[5/10] w-full max-w-[180px] overflow-hidden rounded-full bg-navy-tint">
          <img src={picsum(seed, 360, 720)} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const panelRef = useRef(null);
  const [parallax, setParallax] = useState(0);

  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [phase, setPhase] = useState("idle"); // idle | exit | enter
  const [direction, setDirection] = useState("next");
  const timers = useRef([]);

  useEffect(() => {
    const onScroll = () => {
      const panel = panelRef.current;
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh + rect.height) - 0.5;
      const offset = Math.max(-1, Math.min(1, raw * 2)) * 240;
      setParallax(offset);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const goTo = (dir) => {
    if (isRolling) return;
    setIsRolling(true);
    setDirection(dir);
    setPhase("exit");

    timers.current.push(
      setTimeout(() => {
        setQuoteIndex((i) =>
          dir === "next" ? (i + 1) % testimonials.length : (i - 1 + testimonials.length) % testimonials.length
        );
        setPhase("enter-start");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setPhase("enter"));
        });

        timers.current.push(
          setTimeout(() => {
            setPhase("idle");
            setIsRolling(false);
          }, 600)
        );
      }, 420)
    );
  };

  const current = testimonials[quoteIndex];
  const next = testimonials[(quoteIndex + 1) % testimonials.length];

  const exitY = direction === "next" ? -70 : 70;
  const enterY = -exitY;

  let creditsStyle = { transform: "translateY(0)", opacity: 1, transition: "none" };
  if (phase === "exit") {
    creditsStyle = { transform: `translateY(${exitY}px)`, opacity: 0, transition: "transform .42s cubic-bezier(.5,0,.75,0), opacity .42s ease" };
  } else if (phase === "enter-start") {
    creditsStyle = { transform: `translateY(${enterY}px)`, opacity: 0, transition: "none" };
  } else if (phase === "enter") {
    creditsStyle = { transform: "translateY(0)", opacity: 1, transition: "transform .6s cubic-bezier(.16,.84,.24,1), opacity .6s ease" };
  }

  return (
    <section ref={panelRef} className="relative overflow-hidden bg-navy-deep lg:h-[760px]">
      <img
        src={picsum("bricel-testimonial", 1900, 1000)}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(100deg, rgba(0,48,79,.94), rgba(0,48,79,.88) 45%, rgba(0,48,79,.7) 75%, rgba(0,48,79,.62))",
        }}
      />

      <div className="relative grid grid-cols-1 gap-10 px-6 py-16 sm:px-8 md:px-12 lg:grid-cols-[minmax(0,1fr)_104px_minmax(300px,38%)] lg:gap-0 lg:px-0 lg:py-0">
        <div className="flex flex-col gap-10 lg:pl-16 lg:pr-12 lg:pt-24">
          <Reveal index={0}>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-bone/55">({testimonialsEyebrow})</p>
          </Reveal>

          <div className="flex items-start gap-[26px]" style={creditsStyle}>
            <span className="text-[62px] font-bold text-crimson" style={{ lineHeight: 0.7 }}>
              &ldquo;
            </span>
            <h2
              className="m-0 min-h-[207px] font-bold text-white"
              style={{ fontSize: "clamp(30px,3.06vw,44px)", lineHeight: 1.23, letterSpacing: "-0.04em" }}
            >
              {current.quote}
            </h2>
          </div>

          <div className="flex items-center gap-6" style={creditsStyle}>
            <img
              src={picsum(current.avatarSeed, 200, 200)}
              alt={current.author}
              className="h-[84px] w-[84px] rounded-full border border-white/35 object-cover"
            />
            <div className="flex flex-col gap-[10px]">
              <span className="text-[20px] font-bold tracking-[-0.02em] text-white">{current.author}</span>
              <span className="self-start rounded-full border border-white/45 px-[18px] py-[7px] text-[11px] font-semibold uppercase tracking-label text-white">
                {current.org}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-row items-center gap-4 lg:flex-col lg:items-start lg:gap-0 lg:pt-[151px]">
          <Arrow direction="back" onClick={() => goTo("back")} disabled={isRolling} />
          <Arrow direction="next" onClick={() => goTo("next")} disabled={isRolling} />
        </div>

        <div className="relative hidden lg:grid lg:grid-cols-2 lg:gap-[15px]">
          <PhotoColumn seeds={testimonialPhotos.up} align="end" baseOffset={-90} parallax={-parallax} />
          <PhotoColumn seeds={testimonialPhotos.down} align="start" baseOffset={-330} parallax={parallax} />
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-16 right-[44%] hidden items-start gap-[26px] opacity-[.28] lg:flex"
        aria-hidden="true"
      >
        <span className="text-[62px] font-bold text-crimson" style={{ lineHeight: 0.7 }}>
          &ldquo;
        </span>
        <span className="overflow-hidden whitespace-nowrap text-[50px] font-bold leading-[1.08] tracking-[-0.04em] text-white">
          {next.quote}
        </span>
      </div>
    </section>
  );
}
