const SIZES = {
  lg: { padding: "28px 54px", fontSize: "15px", tracking: "0.16em", dot: 11, gap: "14px" },
  md: { padding: "24px 44px", fontSize: "13px", tracking: "0.16em", dot: 10, gap: "14px" },
  sm: { padding: "14px 26px", fontSize: "12px", tracking: "0.12em", dot: 0, gap: "14px" },
  xs: { padding: "16px 28px", fontSize: "12px", tracking: "0.14em", dot: 8, gap: "12px" },
};

/**
 * Pill button whose fill is a wide arc-topped mass that rises from
 * translateY(102%) to 0 over 1.5s on hover ("liquid" fill in the
 * reference). `variant="white"` is the footer's white-on-navy-deep
 * version; `size` mirrors the three button treatments in the design
 * (lg = primary CTA, md = secondary CTA, sm = footer/chip pill).
 */
export default function ArcFillButton({
  children,
  href,
  onClick,
  variant = "navy",
  size = "lg",
  showDot = size !== "sm",
  className = "",
  type,
  padding,
  fontSize,
  tracking,
  dotSize,
  gap,
}) {
  const isWhite = variant === "white";
  const Tag = href ? "a" : "button";
  const preset = SIZES[size];

  return (
    <Tag
      href={href}
      onClick={onClick}
      type={Tag === "button" ? type || "button" : undefined}
      className={`group relative inline-flex items-center overflow-hidden rounded-full border transition-[color,border-color] duration-[450ms] ease-[ease] ${
        isWhite
          ? "border-white/45 text-white hover:border-white hover:text-navy-deep"
          : "border-navy/35 text-navy hover:border-navy hover:text-white"
      } ${className}`}
      style={{
        padding: padding ?? preset.padding,
        fontSize: fontSize ?? preset.fontSize,
        letterSpacing: tracking ?? preset.tracking,
        gap: gap ?? preset.gap,
        fontWeight: 600,
        textTransform: "uppercase",
      }}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[240%] w-[220%] -translate-x-1/2 translate-y-[102%] transition-transform duration-[1.5s] ease-arc group-hover:translate-y-0 ${
          isWhite ? "bg-white" : "bg-navy"
        }`}
        style={{ borderRadius: "50% 50% 0 0 / 26% 26% 0 0" }}
      />
      <span className="relative">{children}</span>
      {showDot && (
        <span
          aria-hidden="true"
          className="relative shrink-0 rounded-full bg-crimson"
          style={{ width: dotSize ?? preset.dot, height: dotSize ?? preset.dot }}
        />
      )}
    </Tag>
  );
}
