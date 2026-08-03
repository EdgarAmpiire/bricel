/** tailwind.config.js — Bricel */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#00416A", deep: "#00304F", tint: "#0A3455" },
        crimson: "#D02053",
        sky: "#8DD8F8",
        bone: "#F5F7F8",
        mist: "#F0F2F3",
        panel: "#E6EAEC",
        placeholder: "#DBE6EE",
        slate: { DEFAULT: "#4B6579", light: "#6B8296", fog: "#7D8F9C" },
        haze: "#A8B6C0",
      },
      fontFamily: { sans: ["'Plus Jakarta Sans'", "Helvetica", "sans-serif"] },
      letterSpacing: { label: "0.14em", eyebrow: "0.18em" },
      transitionTimingFunction: {
        reveal: "cubic-bezier(.2,.7,.2,1)",
        glide: "cubic-bezier(.16,.84,.24,1)",
        unfold: "cubic-bezier(.2,.8,.2,1)",
        arc: "cubic-bezier(.3,.75,.25,1)",
        exit: "cubic-bezier(.5,0,.75,0)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        marqueeBack: { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
      },
      animation: {
        marquee: "marquee 46s linear infinite",
        marqueeBack: "marqueeBack 46s linear infinite",
        marqueeHero: "marquee 120s linear infinite",
        marqueeLogos: "marquee 52s linear infinite",
      },
    },
  },
  plugins: [],
};
