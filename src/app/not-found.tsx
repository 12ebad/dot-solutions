import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="grid-bg absolute inset-x-0 top-0 h-[480px] opacity-50 [mask-image:linear-gradient(black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-80 w-[min(720px,140vw)] -translate-x-1/2 rounded-full bg-cyan/10 blur-[110px]" />
      </div>
      <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center lg:py-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">
          <Compass size={13} /> Error 404
        </span>
        <p className="text-gradient mt-6 font-mono text-6xl font-bold tracking-tight sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-paper sm:text-4xl">
          This page is not on the timetable.
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-mist">
          The link may be old or mistyped. Head back to the homepage, or explore the modules and
          pricing while you are here.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-navy shadow-glow transition-colors hover:bg-cyan-soft"
          >
            <ArrowLeft size={16} /> Back to home
          </Link>
          <Link
            href="/features"
            className="inline-flex items-center gap-2 rounded-full border border-line/80 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-cyan/50 hover:text-cyan"
          >
            Explore features
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-line/80 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-cyan/50 hover:text-cyan"
          >
            Book a demo
          </Link>
        </div>
      </section>
    </div>
  );
}
