import { useState } from "react";
import { featuredProjects, picsum } from "../data/content";

export default function FeaturedProjects() {
  const [hovered, setHovered] = useState(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  return (
    <section
      className="flex gap-[3px] bg-bone px-16 py-24"
      onMouseLeave={() => setHovered(null)}
    >
      {featuredProjects.map((project, i) => (
        <a
          key={project.id}
          href={project.href}
          className="flex flex-col transition-[flex-grow] duration-[1.2s] ease-glide"
          style={{ flexGrow: hovered === null ? 1 : hovered === i ? 2.4 : 0.55, flexBasis: 0 }}
          onMouseEnter={() => setHovered(i)}
        >
          <div
            className="relative h-[520px] overflow-hidden bg-navy-tint"
            style={{ cursor: hovered === i ? "none" : "pointer" }}
            onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
          >
            <img
              src={picsum(project.seed, 1200, 900)}
              alt=""
              loading="lazy"
              className="absolute left-1/2 top-0 h-full -translate-x-1/2 object-cover"
              style={{ width: "900px" }}
            />
            {hovered === i && (
              <div
                className="pointer-events-none fixed z-50 flex h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-semibold uppercase tracking-label text-white opacity-[.82]"
                style={{
                  left: cursor.x,
                  top: cursor.y,
                  backdropFilter: "blur(12px) saturate(160%)",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,.26), rgba(141,216,248,.14))",
                  border: "1px solid rgba(255,255,255,.34)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,.5)",
                }}
              >
                Show more
              </div>
            )}
          </div>
          <div className="flex h-[112px] flex-col justify-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-label text-crimson">
              {project.tag}
            </span>
            <span className="line-clamp-2 text-card font-bold text-navy">{project.title}</span>
          </div>
        </a>
      ))}
    </section>
  );
}
