import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SiteFooter from "../components/SiteFooter";
import Reveal from "../components/primitives/Reveal";
import Mask from "../components/primitives/Mask";
import ArcFillButton from "../components/primitives/ArcFillButton";
import { footerVariants } from "../data/shared";
import { hero, intro, details, socials, wordmarkEmail, mapBand, brief } from "../data/contact";

function EmailWordmark() {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={`mailto:${wordmarkEmail}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative block overflow-hidden px-16 pb-24 pt-10"
    >
      <span
        className="relative block whitespace-nowrap font-extrabold uppercase leading-none tracking-[-0.05em] text-navy/[.16]"
        style={{ fontSize: "min(6.3vw, 112px)" }}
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
    "w-full border-0 border-b bg-transparent py-4 text-base text-navy transition-colors duration-[400ms] placeholder:text-[#8496a3] focus:outline-none";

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

      <ArcFillButton size="md" type="submit" className="mt-11" onClick={onSubmit}>
        {status === "sending" ? "Sending…" : brief.cta}
      </ArcFillButton>
    </>
  );
}

export default function Contact() {
  return (
    <div id="top" className="bg-mist">
      <PageHeader current="contact" />

      <div className="flex flex-col items-center gap-[18px] px-11 pb-[108px] pt-28 text-center">
        <Mask as="h1" index={0} className="m-0 text-pageTitle font-extrabold uppercase text-navy">
          {hero.title}
        </Mask>
        <Mask as="div" index={1} className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-label text-slate-fog">
          <span>
            (<Link to="/" className="text-slate-fog hover:text-crimson">
              {hero.breadcrumb.home}
            </Link>
            {"–"}
            <span className="text-navy">{hero.breadcrumb.current}</span>)
          </span>
        </Mask>
      </div>

      <div className="px-16">
        <span className="block h-px bg-navy/20" />
      </div>

      <div className="grid grid-cols-1 items-start gap-[72px] px-16 pb-[90px] pt-[110px] lg:grid-cols-2">
        <div className="flex flex-col gap-[22px]">
          <Mask index={0} className="text-xs font-semibold uppercase tracking-eyebrow text-slate-fog">
            ({intro.eyebrow})
          </Mask>
          <Mask as="h2" index={1} className="m-0 text-[clamp(38px,5.4vw,86px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-navy">
            Get in Touch
            <br />
            with Us
          </Mask>
        </div>

        <div className="flex flex-col">
          {details.map((d) => (
            <Reveal
              key={d.label}
              index={2}
              className="grid grid-cols-[minmax(0,0.5fr)_minmax(0,1fr)] items-start gap-8 border-b border-navy/[.16] py-[22px]"
            >
              <span className="text-right text-[15px] text-[#8496a3]">{d.label}</span>
              <span className="text-[clamp(17px,1.5vw,21px)] font-semibold leading-[1.45] tracking-[-0.02em] text-navy">
                {d.value}
              </span>
            </Reveal>
          ))}
          <Reveal index={3} className="flex flex-wrap justify-end gap-[10px] pt-[26px]">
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

      <div className="relative w-full overflow-hidden bg-placeholder" style={{ height: "clamp(320px,42vw,520px)" }}>
        <iframe
          title={mapBand.title}
          src={mapBand.embed}
          className="absolute inset-0 h-full w-full border-0 grayscale contrast-[1.05]"
        />
        <a
          href={mapBand.link}
          className="absolute left-16 top-[34px] inline-flex items-center gap-[10px] rounded-full bg-bone/[94%] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-label text-navy"
        >
          {mapBand.cta}
        </a>
      </div>

      <div id="brief" className="flex flex-col items-center gap-3.5 px-16 pb-[120px] pt-[110px]" style={{ scrollMarginTop: "80px" }}>
        <Mask as="h2" index={0} className="m-0 max-w-[900px] text-center text-[clamp(34px,5vw,78px)] font-extrabold leading-[1.04] tracking-[-0.045em] text-navy">
          {brief.heading}
        </Mask>
        <Reveal index={2} as="p" className="mb-[34px] mt-2 text-center text-[15px] text-slate-fog">
          {brief.note}
        </Reveal>
        <Reveal index={3} className="flex w-full flex-col items-center">
          <BriefForm />
        </Reveal>
      </div>

      <SiteFooter {...footerVariants.inner} />
    </div>
  );
}
