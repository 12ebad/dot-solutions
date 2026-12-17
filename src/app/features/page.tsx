"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Fingerprint,
  Palette,
  ShieldCheck,
  Sparkles,
  Upload,
  Wifi,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import MagneticButton from "@/components/MagneticButton";
import { modules } from "@/lib/data";

const onboarding = [
  {
    step: "01",
    title: "Your own deployment",
    text: "We provision a dedicated Supabase project for the school, then build the database from the current schema.",
    icon: ShieldCheck,
  },
  {
    step: "02",
    title: "Import the opening data",
    text: "Student and staff data is imported from Excel or CSV using a prepared template, so the first records are consistent.",
    icon: Upload,
  },
  {
    step: "03",
    title: "Configure and go live",
    text: "Logo, colours, classes, fee heads and user roles are set, then the school signs in to its own system.",
    icon: Sparkles,
  },
];

export default function FeaturesPage() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="grid-bg absolute inset-x-0 top-0 h-[520px] opacity-50 [mask-image:linear-gradient(black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-80 w-[min(720px,140vw)] -translate-x-1/2 rounded-full bg-cyan/10 blur-[110px]" />
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-10 pt-10 lg:pt-16">
        <Reveal>
          <SectionHeading
            eyebrow="Features"
            title="Every module shares the same students, classes and ledger."
            description="Start with the modules you need. Switch on the rest when the school is ready. Each one posts clean data into the next."
          />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {modules.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.id} delay={(i % 2) * 0.08}>
                <div id={m.id} className="scroll-mt-28">
                  <TiltCard className="h-full rounded-3xl" intensity={5}>
                    <div className="glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-7">
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-40"
                      />
                      <div className="relative flex items-start justify-between">
                        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan/10 text-cyan transition-transform duration-300 group-hover:scale-110">
                          <Icon size={22} />
                        </div>
                        <span className="font-mono text-xs text-mist/60">{m.number}</span>
                      </div>

                      <h2 className="relative mt-5 text-xl font-bold text-paper sm:text-2xl">
                        {m.title}
                      </h2>
                      <p className="relative mt-1 text-sm font-medium text-cyan">
                        {m.tagline}
                      </p>
                      <p className="relative mt-3 text-[14px] leading-relaxed text-mist">
                        {m.description}
                      </p>

                      <ul className="relative mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {m.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-[13px] text-paper/90"
                          >
                            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-cyan" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Customisation */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="glass grid grid-cols-1 gap-8 overflow-hidden rounded-[32px] p-5 sm:p-8 lg:grid-cols-2 lg:p-12">
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">
                <Palette size={13} /> Customisation
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-paper">
                Your school. Your name on it.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-mist">
                The system should look like the school, not like software the school
                happens to use. Set the identity once and it follows every screen,
                receipt, ID card and report.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Logo, colours and fonts across the app, sign-in pages and printed documents.",
                  "Module switches let the school advertise only the modules it uses.",
                  "Receipts, report cards, admit cards and ID cards carry the school's identity.",
                  "Navigation labels and sign-in text can match the school's own vocabulary.",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[14px] text-paper/90">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative rounded-3xl border border-line/70 bg-ink/60 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-mist">
                School identity
              </p>
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line/60 bg-surface/60 p-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-navy to-cyan/70 text-sm font-extrabold text-white">
                  YS
                </div>
                <div>
                  <p className="text-sm font-semibold text-paper">Your School</p>
                  <p className="text-[11px] text-mist">Logo &amp; identity preview</p>
                </div>
                <span className="ml-auto rounded-full bg-cyan/10 px-2.5 py-1 text-[10px] font-medium text-cyan">
                  Live
                </span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2">
                {[
                  { name: "Primary", color: "#0A2A4A" },
                  { name: "Accent", color: "#1BA0B0" },
                  { name: "Highlight", color: "#1BA0B0" },
                  { name: "Surface", color: "#2C4A63" },
                ].map((c) => (
                  <div key={c.name} className="rounded-xl border border-line/60 p-2">
                    <div
                      className="h-10 rounded-lg border border-white/10"
                      style={{ backgroundColor: c.color }}
                    />
                    <p className="mt-1.5 text-[10px] text-mist">{c.name}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2">
                {["Examinations module", "Parent access", "Biometric terminal"].map(
                  (mod, i) => (
                    <div
                      key={mod}
                      className="flex items-center justify-between rounded-xl border border-line/60 bg-surface/60 px-3.5 py-2.5 text-[12px]"
                    >
                      <span className="text-paper">{mod}</span>
                      <span
                        className={`relative h-5 w-9 rounded-full transition-colors ${
                          i !== 1 ? "bg-cyan" : "bg-line"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 h-4 w-4 rounded-full bg-ink transition-all ${
                            i !== 1 ? "left-4.5" : "left-0.5"
                          }`}
                        />
                      </span>
                    </div>
                  ),
                )}
              </div>

              <div className="mt-4 rounded-2xl border border-cyan/20 bg-cyan/[0.04] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan">
                    Fee receipt
                  </p>
                  <span className="rounded-full bg-cyan/15 px-2.5 py-0.5 text-[10px] font-semibold text-cyan">
                    PAID
                  </span>
                </div>
                <div className="mt-3 space-y-1.5 text-[12px]">
                  <div className="flex justify-between text-mist">
                    <span>Tuition fee</span>
                    <span className="font-mono text-paper">PKR 16,500</span>
                  </div>
                  <div className="flex justify-between text-mist">
                    <span>Transport</span>
                    <span className="font-mono text-paper">PKR 2,000</span>
                  </div>
                  <div className="flex justify-between border-t border-line/70 pt-2 font-semibold text-paper">
                    <span>Total</span>
                    <span className="font-mono text-cyan">PKR 18,500</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Onboarding */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <Reveal>
          <SectionHeading
            eyebrow="Onboarding"
            title="From your spreadsheet to a live system."
            description="We do not hand over a blank screen and a manual. The school's identity, classes, users and opening data are configured before the first real school day."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {onboarding.map((o, i) => {
            const Icon = o.icon;
            return (
              <Reveal key={o.step} delay={i * 0.1}>
                <div className="glass h-full rounded-3xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan/10 text-cyan">
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-2xl font-bold text-cyan/25">
                      {o.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-paper">{o.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-mist">{o.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Hardware */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <Reveal>
          <div className="glass grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[32px] p-5 sm:p-8 lg:grid-cols-2 lg:p-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">
                <Wifi size={13} /> Hardware add-on
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-paper">
                Biometric attendance terminal
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-mist">
                A compact Wi-Fi terminal for staff check-in and check-out. Fingerprint
                templates stay on the device; the system receives a hashed attendance
                reference, never the fingerprint itself.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  "Capacitive fingerprint sensor",
                  "1.44 inch status display",
                  "Offline queue and heartbeat",
                  "Posts to teacher attendance",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2 text-[13px] text-paper/90">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-cyan" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <p className="text-sm text-mist">
                  One-time price{" "}
                  <span className="font-mono text-xl font-bold text-paper">
                    PKR 8,999
                  </span>{" "}
                  per device
                </p>
                <MagneticButton href="/contact" variant="ghost">
                  Ask about the device
                </MagneticButton>
              </div>
              <p className="mt-3 text-xs text-mist">
                Optional. The subscription works without it.
              </p>
            </div>

            <div className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center">
              <div aria-hidden className="absolute h-48 w-48 rounded-full bg-cyan/20 blur-3xl" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex w-full max-w-[260px] flex-col items-center rounded-[28px] border border-cyan/30 bg-gradient-to-b from-surface-2 to-ink p-6 shadow-glow"
              >
                <div className="flex w-full items-center justify-between text-[10px] text-mist">
                  <span className="font-semibold text-cyan">DOT</span>
                  <span>Check-in ready</span>
                </div>
                <div className="mt-5 grid h-24 w-24 place-items-center rounded-2xl border border-cyan/25 bg-cyan/[0.06]">
                  <Fingerprint size={52} className="text-cyan" strokeWidth={1.2} />
                </div>
                <div className="shimmer mt-5 h-1.5 w-32 rounded-full" />
                <p className="mt-4 font-mono text-[11px] text-mist">
                  Ready · Scan to mark attendance
                </p>
              </motion.div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 text-center">
        <Reveal>
          <h2 className="text-2xl font-bold text-paper sm:text-3xl">
            Want to see these modules with your own data?
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <MagneticButton href="/contact">
              Book a live demo <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="/pricing" variant="ghost">
              See pricing
            </MagneticButton>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
