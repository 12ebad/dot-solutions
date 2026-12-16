"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

const chapters = [
  { label: "Overview", t: 0 },
  { label: "Students", t: 8 },
  { label: "Attendance", t: 14.8 },
  { label: "Fees", t: 20.5 },
  { label: "Payroll", t: 26.7 },
  { label: "Finance", t: 33 },
];

function toTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function DemoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [active, setActive] = useState(0);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    setStarted(true);
    v.play().catch(() => {});
  };

  const seek = (index: number) => {
    const v = videoRef.current;
    if (!v) return;
    setActive(index);
    setStarted(true);
    v.currentTime = chapters[index].t;
    v.play().catch(() => {});
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    let idx = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (v.currentTime >= chapters[i].t - 0.05) idx = i;
    }
    setActive(idx);
  };

  const onEnded = () => {
    const v = videoRef.current;
    if (v) v.currentTime = 0;
    setStarted(false);
    setActive(0);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading
            eyebrow="Product tour"
            title="Watch the school app in action."
            description="A 45-second walkthrough of the Northfield School console — search a student, mark attendance, collect a fee, approve payroll and check the ledger. Silent, with captions on screen."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <div className="glass relative overflow-hidden rounded-[28px] p-2 shadow-[0_28px_100px_rgba(10,42,74,0.65)]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-ink">
              <video
                ref={videoRef}
                src="/video/demo-tour.mp4"
                poster="/video/demo-tour-poster.jpg"
                preload="metadata"
                playsInline
                controls={started}
                onTimeUpdate={onTimeUpdate}
                onEnded={onEnded}
                className="h-full w-full object-cover"
              />
              {!started && (
                <button
                  type="button"
                  onClick={start}
                  data-cursor="hover"
                  aria-label="Play the 45-second product tour"
                  className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-ink/90 via-ink/15 to-ink/10"
                >
                  <span className="relative grid h-20 w-20 place-items-center rounded-full bg-cyan text-navy shadow-glow transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
                    <span className="absolute inset-0 animate-ping rounded-full bg-cyan/35" />
                    <Play
                      size={30}
                      fill="currentColor"
                      className="relative translate-x-0.5"
                    />
                  </span>
                  <span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-ink/75 px-4 py-2 text-xs font-medium text-paper backdrop-blur sm:bottom-5 sm:text-[13px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                    Play the 45-second tour
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {chapters.map((c, i) => {
              const isActive = started && active === i;
              return (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => seek(i)}
                  data-cursor="hover"
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-medium transition-colors ${
                    isActive
                      ? "border-cyan/50 bg-cyan/15 text-cyan"
                      : "border-line/80 bg-surface/60 text-mist hover:border-cyan/40 hover:text-paper"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.label}
                  <span className="font-mono text-[10px] opacity-60">{toTime(c.t)}</span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
