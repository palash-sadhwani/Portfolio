export function getDeviceTier() {
  if (typeof window === "undefined") return "desktop";

  const coarse = window.matchMedia?.("(pointer: coarse)")?.matches ?? false;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  // Chromium-based mostly; safe fallbacks.
  const mem = navigator.deviceMemory ?? 4; // in GB (approx)
  const cores = navigator.hardwareConcurrency ?? 4;

  if (reduced) return "low";
  if (coarse) return mem <= 4 ? "mobile" : "desktop";
  if (mem <= 4 || cores <= 4) return "low";
  return "desktop";
}

