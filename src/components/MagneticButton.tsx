"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export default function MagneticButton({
  href,
  children,
  variant = "primary",
  className = "",
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0, 0)";
  };

  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[transform,background-color,box-shadow,border-color] duration-300 will-change-transform";
  const styles =
    variant === "primary"
      ? "bg-cyan text-navy shadow-glow hover:bg-cyan-soft hover:shadow-[0_0_55px_rgba(27,160,176,0.45)]"
      : "glass text-paper hover:border-cyan/50 hover:text-cyan";

  const inner = href.startsWith("/") ? (
    <Link ref={ref} href={href} className={`${base} ${styles} ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} data-cursor="hover">
      {children}
    </Link>
  ) : (
    <a ref={ref} href={href} className={`${base} ${styles} ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} data-cursor="hover">
      {children}
    </a>
  );

  return inner;
}
