import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SiteFooter from "../components/SiteFooter";
import Reveal from "../components/primitives/Reveal";
import Mask from "../components/primitives/Mask";
import Drift from "../components/primitives/Drift";
import ArcFillButton from "../components/primitives/ArcFillButton";
import { isTouchDevice } from "../lib/isTouchDevice";
import { hero, intro, details, socials, wordmarkEmail, mapBand, brief } from "../data/contact";

function EmailWordmark() {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={`mailto:${wordmarkEmail}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative block overflow-hidden px-6 pb-24 pt-10 sm:px-8 md:px-12 lg:px-16"
    >
      <span
        className="relative block whitespace-nowrap font-extrabold uppercase leading-none tracking-[-0.05em] text-navy/[.16]"
        style={{ fontSize: "min(5.17vw, 81px)" }}
      >
        {wordmarkEmail}
        <span
          className="absolute left-0 top-0 block overflow-hidden whitespace-nowrap text-crimson"
          style={{ width: hovered ? "100%" : "22%", transition: "width 1.1s cubic-bezier(.16,.84,.24,1)" }}
        >
          {wordmarkEmail}
        </span>
      </span>
    </a>
  );
}

// Wheel-scrolling over the map zooms it by default, which hijacks the page
// scroll. Gate map zoom behind Ctrl/Cmd (desktop only — touch panning isn't
// affected) and show a brief hint when the user scrolls without it held.
function GuardedMapFrame({ title, src, className }) {
  const touch = isTouchDevice();
  const [unlocked, setUnlocked] = useState(touch);
  const [hintVisible, setHintVisible] = useState(false);
  const hintTimer = useRef(null);

  useEffect(() => () => clearTimeout(hintTimer.current), []);

  const onKeyDown = (e) => {
    if (e.key === "Control" || e.key === "Meta") setUnlocked(true);
  };
  const onKeyUp = (e) => {
    if (e.key === "Control" || e.key === "Meta") setUnlocked(false);
  };

  const onMouseEnter = () => {
    if (touch) return;
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
  };
  const onMouseLeave = () => {
    if (touch) return;
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    setUnlocked(false);
    setHintVisible(false);
    clearTimeout(hintTimer.current);
  };

  const onWheel = () => {
    setHintVisible(true);
    clearTimeout(hintTimer.current);
    hintTimer.current = setTimeout(() => setHintVisible(false), 1200);
  };

  return (
    <div className={className} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <iframe title={title} src={src} className="absolute inset-0 h-full w-full border-0 grayscale contrast-[1.05]" />
      {!touch && (
        <div className="absolute inset-0" style={{ pointerEvents: unlocked ? "none" : "auto" }} onWheel={onWheel} />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy-deep/40 text-xs font-semibold uppercase tracking-label text-white transition-opacity duration-300"
        style={{ opacity: hintVisible ? 1 : 0 }}
      >
        Press Ctrl + scroll to zoom the map
      </span>
    </div>
  );
}

function BriefForm() {
  const [values, setValues] = useState({ name: "", email: "", org: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Your name is required.";
    if (!values.email.trim()) next.email = "Your email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (!values.message.trim()) next.message = "Tell us about the project.";
    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 700);
  };

  if (status === "sent") {
    return (
      <div className="flex w-full max-w-[600px] flex-col items-center gap-3 py-8 text-center">
        <span className="text-2xl font-bold tracking-[-0.02em] text-navy">Thank you — brief received.</span>
        <p className="m-0 text-[15px] leading-[1.6] text-slate">We'll be in touch within one working day.</p>
      </div>
    );
  }

  const fieldClass =
    "w-full border-0 border-b bg-transparent py-4 text-[15px] text-navy transition-colors duration-[400ms] placeholder:text-[#8496a3] focus:outline-none";

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="grid w-full grid-cols-1 gap-x-8 gap-y-[26px] sm:grid-cols-2"
        style={{ maxWidth: "920px" }}
        noValidate
      >
        <div>
          <input
            type="text"
            placeholder="Your name *"
            value={values.name}
            onChange={set("name")}
            className={`${fieldClass} ${errors.name ? "border-crimson" : "border-navy/[32%] focus:border-navy"}`}
          />
          {errors.name && <span className="mt-1.5 block text-xs text-crimson">{errors.name}</span>}
        </div>
        <div>
          <input
            type="email"
            placeholder="Your email *"
            value={values.email}
            onChange={set("email")}
            className={`${fieldClass} ${errors.email ? "border-crimson" : "border-navy/[32%] focus:border-navy"}`}
          />
          {errors.email && <span className="mt-1.5 block text-xs text-crimson">{errors.email}</span>}
        </div>
        <input
          type="text"
          placeholder="Organisation"
          value={values.org}
          onChange={set("org")}
          className={`${fieldClass} border-navy/[32%] focus:border-navy sm:col-span-2`}
        />
        <div className="sm:col-span-2">
          <textarea
            rows={4}
            placeholder="Tell us about the project *"
            value={values.message}
            onChange={set("message")}
            className={`${fieldClass} resize-y ${errors.message ? "border-crimson" : "border-navy/[32%] focus:border-navy"}`}
          />
          {errors.message && <span className="mt-1.5 block text-xs text-crimson">{errors.message}</span>}
        </div>
      </form>

      <ArcFillButton type="submit" className="mt-11" onClick={onSubmit} padding="24px 46px" fontSize="13px" tracking="0.16em" dotSize={10}>
        {status === "sending" ? "Sending…" : brief.cta}
      </ArcFillButton>
    </>
  );
}

export default function Contact() {
  return (
    <div id="top" className="bg-mist">
      <PageHeader current="contact" />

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

      <div className="grid grid-cols-1 items-start gap-[72px] px-6 pb-[90px] pt-[110px] sm:px-8 md:px-12 lg:grid-cols-2 lg:px-16">
        <div className="flex flex-col gap-[22px]">
          <Mask index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
            ({intro.eyebrow})
          </Mask>
          <Mask as="h2" index={1} className="m-0 text-[clamp(32px,4.43vw,62px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-navy">
            Get in Touch
            <br />
            with Us
          </Mask>
        </div>

        <div className="flex flex-col">
          {details.map((d) => (
            <Reveal
              key={d.label}
              index={1}
              className="grid grid-cols-[minmax(0,0.5fr)_minmax(0,1fr)] items-start gap-8 border-b border-navy/[.16] py-[22px]"
            >
              <span className="text-right text-[14px] text-[#8496a3]">{d.label}</span>
              <span className="text-[clamp(16px,1.23vw,18px)] font-semibold leading-[1.45] tracking-[-0.02em] text-navy">
                {d.value}
              </span>
            </Reveal>
          ))}
          <Reveal index={2} className="flex flex-wrap justify-end gap-[10px] pt-[26px]">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="rounded-full border border-navy/30 px-6 py-[13px] text-[11px] font-semibold uppercase tracking-label text-navy transition-colors duration-[400ms] hover:bg-navy hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </Reveal>
        </div>
      </div>

      <EmailWordmark />

      <Reveal
        index={0}
        className="relative w-full overflow-hidden bg-placeholder"
        style={{ height: "clamp(320px,42vw,520px)" }}
      >
        <GuardedMapFrame title={mapBand.title} src={mapBand.embed} className="absolute inset-0 h-full w-full" />
        <a
          href={mapBand.link}
          className="absolute left-6 top-[34px] inline-flex items-center gap-[10px] rounded-full bg-bone/[94%] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-label text-navy sm:left-8 md:left-12 lg:left-16"
        >
          {mapBand.cta}
        </a>
      </Reveal>

      <div id="brief" className="flex flex-col items-center gap-3.5 px-6 pb-[120px] pt-[110px] sm:px-8 md:px-12 lg:px-16" style={{ scrollMarginTop: "80px" }}>
        <Mask as="h2" index={0} className="m-0 max-w-[900px] text-center text-[clamp(29px,4.1vw,61px)] font-extrabold leading-[1.04] tracking-[-0.045em] text-navy">
          {brief.heading}
        </Mask>
        <Reveal index={1} as="p" className="mb-[34px] mt-2 text-center text-[14px] text-slate-fog">
          {brief.note}
        </Reveal>
        <Reveal index={2} className="flex w-full flex-col items-center">
          <BriefForm />
        </Reveal>
      </div>

      <SiteFooter />
    </div>
  );
}
