"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    document.documentElement.classList.add("has-custom-cursor");

    const dot = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { ...dot };
    const target = { ...dot };
    let hovering = false;
    let pressing = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const el = e.target as HTMLElement | null;
      hovering = Boolean(
        el?.closest('a, button, [data-cursor="hover"], input, textarea, select, label'),
      );
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "1";
    };
    const onDown = () => (pressing = true);
    const onUp = () => (pressing = false);
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const tick = () => {
      dot.x += (target.x - dot.x) * 0.55;
      dot.y += (target.y - dot.y) * 0.55;
      ring.x += (target.x - ring.x) * 0.16;
      ring.y += (target.y - ring.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.x - 4}px, ${dot.y - 4}px, 0)`;
      }
      if (ringRef.current) {
        const scale = hovering ? 2.2 : pressing ? 0.75 : 1;
        ringRef.current.style.transform = `translate3d(${ring.x - 18}px, ${ring.y - 18}px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = hovering
          ? "rgba(34,211,238,0.9)"
          : "rgba(148,163,184,0.55)";
        ringRef.current.style.backgroundColor = hovering
          ? "rgba(34,211,238,0.12)"
          : "transparent";
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_rgba(34,211,238,0.95)] opacity-0 transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-9 w-9 rounded-full border opacity-0 transition-[background-color,border-color] duration-200"
        style={{ borderColor: "rgba(148,163,184,0.55)" }}
      />
    </>
  );
}
