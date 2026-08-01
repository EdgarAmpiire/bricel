import { picsum } from "../../data/content";

/**
 * Placeholder photography (picsum.photos, seeded so images stay stable
 * across renders). Sits on a navy-tint backdrop while it loads.
 */
export default function PhotoPlaceholder({
  seed,
  width = 800,
  height = 600,
  alt = "",
  className = "",
  imgClassName = "h-full w-full object-cover",
  loading = "lazy",
}) {
  return (
    <div className={`overflow-hidden bg-navy-tint ${className}`}>
      <img
        src={picsum(seed, width, height)}
        alt={alt}
        loading={loading}
        className={imgClassName}
      />
    </div>
  );
}
