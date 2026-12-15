let cached: "low" | "high" | null = null;

export function getDeviceTier(): "low" | "high" {
  if (cached) return cached;
  if (typeof window === "undefined") return "high";

  let low = false;

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", {
      failIfMajorPerformanceCaveat: true,
    }) as WebGLRenderingContext | null;
    if (!gl) {
      low = true;
    } else {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  } catch {
    low = true;
  }

  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  if (cores <= 4 || memory <= 4) low = true;

  cached = low ? "low" : "high";
  return cached;
}
