// One shared, rAF-throttled scroll+resize dispatcher for the whole page.
// Drift/parallax and the reveal/mask fallback sweeps all subscribe here
// instead of each adding their own scroll listener.
const listeners = new Set();
let ticking = false;
let inited = false;

function flush() {
  ticking = false;
  listeners.forEach((fn) => fn());
}

function onTick() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(flush);
  }
}

function ensureInit() {
  if (inited || typeof window === "undefined") return;
  inited = true;
  window.addEventListener("scroll", onTick, { passive: true });
  window.addEventListener("resize", onTick);
}

export function subscribeScrollTick(fn) {
  ensureInit();
  listeners.add(fn);
  return () => listeners.delete(fn);
}
