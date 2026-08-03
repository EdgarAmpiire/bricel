import { useState } from "react";
import { featuredProjects, picsum } from "../data/content";

function FeaturedCard({ project, flexGrow, onCardEnter, onCardLeave }) {
  const [zoneHover, setZoneHover] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  return (
    <a
      href={project.href}
      className="relative flex min-w-0 flex-col gap-[18px] transition-[flex-grow] duration-[1.2s] ease-glide"
      style={{ flex: `${flexGrow} 1 0%` }}
      onMouseEnter={onCardEnter}
      onMouseLeave={onCardLeave}
    >
      <span
        className="relative block aspect-[4/5] overflow-hidden bg-[#dbe6ee] sm:aspect-[3/4] lg:aspect-auto lg:h-[520px]"
        style={{ cursor: "none" }}
        onMouseEnter={() => setZoneHover(true)}
        onMouseLeave={() => setZoneHover(false)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }}
      >
        <img
          src={picsum(project.seed, 1800, 1120)}
          alt={project.title}
          loading="lazy"
          className="absolute left-1/2 top-0 h-full -translate-x-1/2 object-cover"
          style={{ width: "900px", maxWidth: "none" }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 flex h-[150px] w-[150px] items-center justify-center rounded-full text-center text-[11px] font-semibold uppercase tracking-label text-white/[92%]"
          style={{
            left: cursor.x,
            top: cursor.y,
            opacity: zoneHover ? 0.82 : 0,
            transform: `translate(-50%,-50%) scale(${zoneHover ? 1 : 0.5})`,
            transition: "opacity .4s ease, transform .6s cubic-bezier(.2,.9,.25,1)",
            background:
              "linear-gradient(150deg, rgba(255,255,255,.26) 0%, rgba(255,255,255,.08) 45%, rgba(141,216,248,.14) 100%)",
            backdropFilter: "blur(12px) saturate(160%)",
            WebkitBackdropFilter: "blur(12px) saturate(160%)",
            border: "1px solid rgba(255,255,255,.34)",
            boxShadow: "0 18px 40px -18px rgba(0,48,79,.4), inset 0 1px 1px rgba(255,255,255,.5)",
            textShadow: "0 1px 8px rgba(0,48,79,.45)",
          }}
        >
          Show more
        </span>
      </span>
      <span className="pointer-events-none flex min-h-[112px] flex-col justify-start gap-[7px] px-[26px]">
        <span className="text-xs uppercase tracking-[0.16em] text-crimson">{project.tag}</span>
        <span className="line-clamp-2 text-[25px] font-bold leading-[1.15] tracking-[-0.025em] text-navy">{project.title}</span>
      </span>
    </a>
  );
}

export default function FeaturedProjects() {
  const [hovered, setHovered] = useState(null);

  return (
    <div
      className="grid grid-cols-1 gap-6 bg-mist px-6 pb-[78px] sm:grid-cols-2 sm:px-8 lg:flex lg:gap-[3px] lg:overflow-hidden lg:px-0"
      onMouseLeave={() => setHovered(null)}
    >
      {featuredProjects.map((project, i) => (
        <FeaturedCard
          key={project.id}
          project={project}
          flexGrow={hovered === null ? 1 : hovered === i ? 2.4 : 0.55}
          onCardEnter={() => setHovered(i)}
          onCardLeave={() => {}}
        />
      ))}
    </div>
  );
}
