"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type HoloKey = "school" | "hall" | "device";

type HoloState = {
  key: HoloKey;
  label: string;
  button: string;
  stat: string;
  statValue: string;
};

const STATES: HoloState[] = [
  { key: "school", label: "DOT SCHOOL", button: "School", stat: "Attendance", statValue: "94%" },
  { key: "hall", label: "DOT SHADI HALL", button: "Shadi Hall", stat: "Bookings", statValue: "12" },
  { key: "device", label: "ATTENDANCE DEVICE", button: "Device", stat: "Mode", statValue: "Face + Fingerprint" },
];

const PARTICLES = [
  { left: "8%", top: "72%", size: 2, delay: 0, dur: 7 },
  { left: "18%", top: "85%", size: 1.5, delay: 1.2, dur: 8 },
  { left: "28%", top: "65%", size: 2.5, delay: 0.6, dur: 6.5 },
  { left: "38%", top: "78%", size: 1.5, delay: 2.1, dur: 7.5 },
  { left: "62%", top: "82%", size: 2, delay: 0.3, dur: 8.5 },
  { left: "72%", top: "68%", size: 1.5, delay: 1.7, dur: 7 },
  { left: "82%", top: "88%", size: 2.5, delay: 0.9, dur: 6.8 },
  { left: "90%", top: "74%", size: 1.5, delay: 2.6, dur: 7.8 },
  { left: "14%", top: "40%", size: 1.5, delay: 1.4, dur: 9 },
  { left: "86%", top: "36%", size: 2, delay: 0.2, dur: 8.2 },
  { left: "50%", top: "90%", size: 1.5, delay: 1.9, dur: 7.2 },
  { left: "46%", top: "30%", size: 1.5, delay: 2.8, dur: 9.5 },
];

function HoloFigure({ kind }: { kind: HoloKey }) {
  const stroke = "#5FE3F0";
  const dim = "rgba(95,227,240,0.35)";
  const glow = "rgba(27,160,176,0.18)";
  return (
    <svg viewBox="0 0 260 220" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <filter id="holoGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="holoFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1BA0B0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1BA0B0" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {kind === "school" && (
        <g filter="url(#holoGlow)" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {/* base platform */}
          <path d="M30 188 L130 210 L230 188 L130 166 Z" fill={glow} stroke={dim} />
          {/* main building */}
          <path d="M70 168 L70 92 L130 62 L190 92 L190 168" fill="url(#holoFill)" />
          <path d="M130 62 L130 168" stroke={dim} />
          {/* roof */}
          <path d="M58 96 L130 52 L202 96" strokeWidth="1.8" />
          <path d="M130 52 L130 34" />
          <path d="M130 34 L150 42 L130 48" fill="rgba(27,160,176,0.25)" />
          {/* door */}
          <path d="M116 168 L116 132 L144 132 L144 168" fill="rgba(27,160,176,0.12)" />
          <path d="M130 132 L130 168" stroke={dim} />
          {/* windows left */}
          <rect x="82" y="104" width="16" height="14" rx="1.5" fill="rgba(95,227,240,0.08)" />
          <rect x="82" y="128" width="16" height="14" rx="1.5" fill="rgba(95,227,240,0.08)" />
          {/* windows right */}
          <rect x="162" y="104" width="16" height="14" rx="1.5" fill="rgba(95,227,240,0.08)" />
          <rect x="162" y="128" width="16" height="14" rx="1.5" fill="rgba(95,227,240,0.08)" />
          {/* steps */}
          <path d="M106 176 L154 176 M110 168 L150 168" stroke={dim} />
          {/* scan lines detail */}
          <path d="M75 150 L105 150 M155 150 L185 150" stroke={dim} strokeDasharray="3 3" />
        </g>
      )}

      {kind === "hall" && (
        <g filter="url(#holoGlow)" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {/* base platform */}
          <path d="M25 190 L130 212 L235 190 L130 168 Z" fill={glow} stroke={dim} />
          {/* hall body */}
          <path d="M55 172 L55 108 L205 108 L205 172" fill="url(#holoFill)" />
          {/* dome */}
          <path d="M78 108 C78 58 182 58 182 108" fill="rgba(27,160,176,0.10)" />
          <path d="M95 108 C95 72 165 72 165 108" stroke={dim} />
          <path d="M130 70 L130 42" />
          <circle cx="130" cy="39" r="3" fill="rgba(95,227,240,0.35)" />
          {/* pillars */}
          <path d="M75 172 L75 118 M105 172 L105 118 M155 172 L155 118 M185 172 L185 118" stroke={dim} />
          {/* entrance arch */}
          <path d="M112 172 L112 138 C112 122 148 122 148 138 L148 172" fill="rgba(27,160,176,0.14)" />
          {/* windows */}
          <path d="M64 132 C64 124 84 124 84 132 L84 148 L64 148 Z" fill="rgba(95,227,240,0.07)" />
          <path d="M176 132 C176 124 196 124 196 132 L196 148 L176 148 Z" fill="rgba(95,227,240,0.07)" />
          {/* decorative line */}
          <path d="M55 118 L205 118" stroke={dim} />
          <path d="M60 160 L100 160 M160 160 L200 160" stroke={dim} strokeDasharray="3 3" />
        </g>
      )}

      {kind === "device" && (
        <g filter="url(#holoGlow)" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {/* base platform */}
          <path d="M45 194 L130 212 L215 194 L130 176 Z" fill={glow} stroke={dim} />
          {/* device body */}
          <rect x="92" y="58" width="76" height="126" rx="10" fill="url(#holoFill)" />
          <rect x="98" y="66" width="64" height="88" rx="6" fill="rgba(10,42,74,0.35)" stroke={dim} />
          {/* screen content */}
          <circle cx="130" cy="102" r="20" stroke={stroke} />
          <circle cx="130" cy="102" r="13" stroke={dim} />
          <circle cx="130" cy="102" r="6" stroke={dim} />
          <path d="M130 82 L130 76 M130 128 L130 122 M110 102 L104 102 M156 102 L150 102" stroke={dim} />
          {/* fingerprint lines */}
          <path d="M121 96 C121 90 139 90 139 96 C139 104 125 106 125 112" stroke={stroke} strokeWidth="1" />
          <path d="M135 112 C135 106 145 104 143 96" stroke={stroke} strokeWidth="1" />
          {/* status lights */}
          <circle cx="118" cy="168" r="3" fill="#2FA86A" stroke="none" />
          <circle cx="130" cy="168" r="3" fill="rgba(95,227,240,0.35)" />
          <circle cx="142" cy="168" r="3" fill="rgba(95,227,240,0.2)" />
          {/* side mount */}
          <path d="M92 120 L80 126 L80 150 L92 156" fill="rgba(27,160,176,0.08)" />
          <path d="M168 120 L180 126 L180 150 L168 156" fill="rgba(27,160,176,0.08)" />
          {/* scan waves */}
          <path d="M62 92 C72 92 72 112 62 112" stroke={dim} />
          <path d="M54 86 C68 86 68 118 54 118" stroke={dim} opacity="0.6" />
          <path d="M198 92 C188 92 188 112 198 112" stroke={dim} />
          <path d="M206 86 C192 86 192 118 206 118" stroke={dim} opacity="0.6" />
        </g>
      )}
    </svg>
  );
}

export default function HeroHologram() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<HoloKey>("school");
  const [tiltEnabled, setTiltEnabled] = useState(false);
  const [auto, setAuto] = useState(true);

  // hooks at top - never inside JSX
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.8 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const glareX = useTransform(sx, [-0.5, 0.5], [25, 75]);
  const glareY = useTransform(sy, [-0.5, 0.5], [20, 80]);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) => `radial-gradient(circle at ${gx}% ${gy}%, rgba(95,227,240,0.10) 0%, rgba(95,227,240,0) 55%)`
  );

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setTiltEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      setActive((prev) => {
        const idx = STATES.findIndex((s) => s.key === prev);
        return STATES[(idx + 1) % STATES.length].key;
      });
    }, 4000);
    return () => window.clearInterval(id);
  }, [auto]);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!tiltEnabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function handleLeave() {
    mx.set(0);
    my.set(0);
  }
  function pick(key: HoloKey) {
    setActive(key);
    setAuto(false);
  }

  const current = STATES.find((s) => s.key === active)!;

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto w-full max-w-[860px]"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        style={{
          rotateX: tiltEnabled ? rotateX : 0,
          rotateY: tiltEnabled ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="relative max-h-[520px] w-full overflow-hidden rounded-3xl border border-[#1BA0B0]/25 shadow-[0_30px_100px_-30px_rgba(0,0,0,0.75),0_0_0_1px_rgba(27,160,176,0.12)]"
      >
        {/* background */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0A2A4A_0%,#081F38_45%,#061A30_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(27,160,176,0.18),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.18]" style={{ backgroundImage: "linear-gradient(rgba(95,227,240,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(95,227,240,0.12) 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-10" style={{ background: glareBg }} />

        {/* floating particles */}
        {PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute rounded-full bg-[#7EE8F2]"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size, boxShadow: "0 0 8px rgba(126,232,242,0.9)" }}
            animate={{ y: [0, -28, 0], opacity: [0.15, 0.75, 0.15] }}
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        {/* top bar */}
        <div className="relative z-20 flex items-start justify-between gap-4 px-5 pt-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1BA0B0]/30 bg-white/5 px-3 py-1.5 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2FA86A] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2FA86A]" />
            </span>
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#9FDCE3]">DOT AI CORE &bull; LIVE</span>
          </div>
          <div className="hidden text-right sm:block">
            <p className="text-[10px] tracking-[0.16em] text-[#6FAFBC]">HOLOGRAM INTERFACE</p>
            <p className="mt-1 font-mono text-[10px] text-[#4F8C98]">v2.0 / SECURE</p>
          </div>
        </div>

        {/* hologram stage */}
        <div className="relative z-20 mx-auto flex w-full max-w-[560px] origin-top scale-[0.8] flex-col items-center px-4 pt-1 sm:scale-[0.85] sm:pt-2">
          {/* floating label + stat */}
          <div className="mb-2 flex w-full items-end justify-between gap-4 px-2 sm:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key + "-label"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <p className="text-[10px] font-semibold tracking-[0.24em] text-[#5FD6E0]">{current.label}</p>
                <div className="mt-1 h-px w-24 bg-gradient-to-r from-[#1BA0B0] to-transparent" />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.key + "-stat"}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.35 }}
                className="rounded-xl border border-[#1BA0B0]/25 bg-[#0D314D]/70 px-3 py-2 backdrop-blur"
              >
                <p className="text-[9px] uppercase tracking-[0.14em] text-[#7EBCC6]">{current.stat}</p>
                <p className="mt-0.5 text-sm font-bold text-[#D9F8FB]">{current.statValue}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* beam + hologram */}
          <div className="relative mt-0 h-[270px] w-full sm:h-[290px]">
            {/* orbit rings */}
            <div className="pointer-events-none absolute left-1/2 top-[42%] h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 sm:h-[300px] sm:w-[300px]" style={{ transformStyle: "preserve-3d" }}>
              <motion.div
                className="absolute inset-0 rounded-full border border-[#1BA0B0]/30"
                style={{ transform: "rotateX(72deg) rotateZ(0deg)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5FE3F0]" style={{ boxShadow: "0 0 10px #5FE3F0, 0 0 20px #1BA0B0" }} />
                <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#5FE3F0]/70" style={{ boxShadow: "0 0 8px #5FE3F0" }} />
              </motion.div>
              <motion.div
                className="absolute inset-[18%] rounded-full border border-[#1BA0B0]/20"
                style={{ transform: "rotateX(68deg) rotateY(35deg)" }}
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#7EE8F2]" style={{ boxShadow: "0 0 10px #5FE3F0" }} />
              </motion.div>
            </div>

            {/* hologram figure */}
            <div className="absolute left-1/2 top-[2%] z-10 h-[210px] w-[min(260px,100%)] -translate-x-1/2 sm:h-[240px] sm:w-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.key}
                  initial={{ opacity: 0, scale: 0.88, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, scale: 1, y: [0, -8, 0], filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.92, y: -14, filter: "blur(6px)" }}
                  transition={{ opacity: { duration: 0.45 }, scale: { duration: 0.45 }, filter: { duration: 0.45 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
                  className="relative h-full w-full"
                >
                  <HoloFigure kind={current.key} />
                  {/* scan line */}
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute left-[10%] right-[10%] h-[2px] rounded-full"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(95,227,240,0.0) 10%, rgba(95,227,240,0.85) 50%, rgba(95,227,240,0.0) 90%, transparent)", boxShadow: "0 0 14px rgba(95,227,240,0.8), 0 0 30px rgba(27,160,176,0.5)" }}
                    animate={{ top: ["8%", "88%", "8%"] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* light beam */}
            <div className="pointer-events-none absolute bottom-[28px] left-1/2 h-[170px] w-[min(260px,92%)] -translate-x-1/2 sm:w-[320px]" style={{ background: "linear-gradient(180deg, rgba(95,227,240,0.16) 0%, rgba(27,160,176,0.22) 35%, rgba(27,160,176,0.06) 100%)", clipPath: "polygon(38% 0%, 62% 0%, 100% 100%, 0% 100%)", filter: "blur(1px)" }} />
            <div className="pointer-events-none absolute bottom-[28px] left-1/2 h-[170px] w-[120px] -translate-x-1/2" style={{ background: "linear-gradient(180deg, rgba(126,232,242,0.28) 0%, rgba(27,160,176,0.10) 60%, transparent 100%)", clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)" }} />

            {/* base */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-[70px] w-[min(300px,96%)] -translate-x-1/2 sm:w-[360px]">
              {/* glow pool */}
              <div className="absolute bottom-2 left-1/2 h-10 w-[80%] -translate-x-1/2 rounded-[100%] bg-[#1BA0B0]/30 blur-xl" />
              {/* ring 1 outer */}
              <motion.div className="absolute bottom-2 left-1/2 h-[58px] w-full -translate-x-1/2 rounded-[100%] border border-[#4EDBE8]/50" style={{ boxShadow: "0 0 18px rgba(27,160,176,0.45), inset 0 0 18px rgba(27,160,176,0.18)" }} animate={{ scale: [1, 1.03, 1], opacity: [0.85, 1, 0.85] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
              {/* ring 2 */}
              <motion.div className="absolute bottom-[16px] left-1/2 h-[40px] w-[72%] -translate-x-1/2 rounded-[100%] border border-[#6EEAF4]/60" style={{ boxShadow: "0 0 14px rgba(95,227,240,0.45)" }} animate={{ scale: [1.02, 0.98, 1.02], opacity: [0.9, 1, 0.9] }} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }} />
              {/* ring 3 inner */}
              <motion.div className="absolute bottom-[26px] left-1/2 h-[22px] w-[44%] -translate-x-1/2 rounded-[100%] border border-[#A6F6FC]/80 bg-[#1BA0B0]/20" style={{ boxShadow: "0 0 24px rgba(95,227,240,0.65), 0 0 50px rgba(27,160,176,0.35)" }} animate={{ scale: [0.98, 1.04, 0.98] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }} />
              {/* core */}
              <div className="absolute bottom-[31px] left-1/2 h-[10px] w-[20%] -translate-x-1/2 rounded-[100%] bg-[#BDFBFF]" style={{ boxShadow: "0 0 18px #7EE8F2, 0 0 40px #1BA0B0" }} />
            </div>
          </div>
        </div>

        {/* controls */}
        <div className="relative z-20 -mt-6 flex flex-col items-center gap-2 px-5 pb-4 sm:-mt-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {STATES.map((s) => {
              const isActive = s.key === active;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => pick(s.key)}
                  className="rounded-full border px-4 py-2 text-[11px] font-semibold tracking-wide transition-all duration-300"
                  style={{
                    color: isActive ? "#D9FAFD" : "#7FAEB8",
                    borderColor: isActive ? "rgba(95,227,240,0.7)" : "rgba(95,227,240,0.18)",
                    backgroundColor: isActive ? "rgba(27,160,176,0.20)" : "rgba(255,255,255,0.03)",
                    boxShadow: isActive ? "0 0 18px rgba(27,160,176,0.35), inset 0 0 0 1px rgba(95,227,240,0.25)" : "none",
                  }}
                >
                  {s.button}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] tracking-[0.12em] text-[#5E8E99]">
            {auto ? "Auto-cycling systems" : "Manual mode"} &middot; select a module
          </p>
        </div>
      </motion.div>
    </div>
  );
}
