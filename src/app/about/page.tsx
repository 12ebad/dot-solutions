"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Database,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import MagneticButton from "@/components/MagneticButton";

const values = [
  {
    title: "Built for real school days",
    text: "Fee counters, exam desks and accounts offices work in messy, busy moments. Every screen is designed to be used at 9am on a Monday, not just in a demo.",
    icon: Building2,
  },
  {
    title: "Data belongs to the school",
    text: "Each school gets its own Supabase project. No shared database, no cross-school leakage, and a clean export whenever the school wants it.",
    icon: Database,
  },
  {
    title: "Numbers that tie out",
    text: "Finance is not an afterthought. Receipts, payroll and purchases post to a real double-entry ledger, and the trial balance always balances.",
    icon: ShieldCheck,
  },
  {
    title: "Support that answers",
    text: "A named team in Karachi, available Monday to Friday, 10am to 5pm PKT — by phone, WhatsApp or email.",
    icon: HeartHandshake,
  },
];

const timeline = [
  {
    year: "2024",
    title: "A spreadsheet problem",
    text: "Started after watching school offices reconcile registers, fee slips and payroll sheets by hand every month.",
  },
  {
    year: "2025",
    title: "First private deployments",
    text: "Built the core modules — students, attendance, fees and exams — and rolled them out to early partner campuses.",
  },
  {
    year: "2026",
    title: "One full operating system",
    text: "Payroll, double-entry finance, portals, reporting and white-label branding joined the same shared ledger.",
  },
  {
    year: "Next",
    title: "Groups and networks",
    text: "Multi-campus deployments, custom migrations and integrations for school groups across Pakistan.",
  },
];

const whys = [
  {
    n: "01",
    title: "One record per student",
    text: "Profile, guardians, class, attendance, fees, results and documents live together, from admission onwards.",
  },
  {
    n: "02",
    title: "One ledger for every rupee",
    text: "Fee receipts, payroll runs, purchases and bank movements post to a real double-entry ledger.",
  },
  {
    n: "03",
    title: "One place to see it",
    text: "Admin, finance, teachers, students and parents each get the view they need, and nothing more.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="grid-bg absolute inset-x-0 top-0 h-[520px] opacity-50 [mask-image:linear-gradient(black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-80 w-[min(720px,140vw)] -translate-x-1/2 rounded-full bg-cyan/10 blur-[110px]" />
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10 lg:pt-16">
        <Reveal>
          <SectionHeading
            eyebrow="About DOT Solutions"
            title="Built in Pakistan for Pakistani schools."
            description="DOT Solutions is a private, cloud hosted school management system that connects admissions, attendance, fees, exams, payroll and accounting in one place — under your school's own name and colours."
          />
        </Reveal>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="glass h-full rounded-[32px] p-8 sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">
                <Sparkles size={13} /> Our story
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-paper sm:text-3xl">
                A school is not four departments in four spreadsheets.
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-mist">
                <p>
                  The register, the fee counter, the exam desk and the accounts office
                  all hold a piece of the same truth. When they do not talk to each
                  other, the office spends its week reconciling instead of running the
                  school.
                </p>
                <p>
                  DOT Solutions connects the whole day. A student is enrolled once,
                  attendance is posted once, a fee receipt posts itself to the ledger,
                  and a result is published once to the right portal.
                </p>
                <p>
                  Every school runs its own isolated deployment — your data stays in
                  your own database, your identity follows every screen and printed
                  document, and modules switch on as the school grows.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton href="/contact">
                  Talk to the team <ArrowRight size={16} />
                </MagneticButton>
                <MagneticButton href="/demo" variant="ghost">
                  Try the live demo
                </MagneticButton>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="glass relative flex h-full flex-col justify-center overflow-hidden rounded-[32px] p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan/15 blur-3xl"
              />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-cyan/10 text-cyan">
                  <Target size={28} />
                </div>
                <p className="mt-6 text-sm uppercase tracking-wider text-mist">Mission</p>
                <p className="mt-2 text-xl font-bold leading-snug text-paper">
                  Give every school one trustworthy system for students, money and
                  records.
                </p>
                <div className="mt-7 space-y-3">
                  {[
                    "Private deployment for every school",
                    "Role based access by design",
                    "Cloud hosted and maintained",
                    "Support Mon–Fri, 10am–5pm PKT",
                  ].map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-2.5 text-[13px] text-paper/90"
                    >
                      <CheckCircle2 size={15} className="shrink-0 text-cyan" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <SectionHeading
            eyebrow="What we believe"
            title="Principles we build around."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <Reveal key={v.title} delay={i * 0.08}>
                <TiltCard className="h-full rounded-3xl" intensity={6}>
                  <div className="glass h-full rounded-3xl p-6">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan/10 text-cyan">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-5 text-base font-bold text-paper">{v.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-mist">{v.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Why one system */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <SectionHeading
            eyebrow="Why one system"
            title="One thread through the whole school."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {whys.map((w, i) => (
            <Reveal key={w.n} delay={i * 0.1}>
              <div className="glass relative h-full overflow-hidden rounded-3xl p-7">
                <span className="font-mono text-4xl font-bold text-cyan/20">{w.n}</span>
                <h3 className="mt-4 text-lg font-bold text-paper">{w.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mist">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <SectionHeading
            eyebrow="Journey"
            title="Where we started. Where we are going."
          />
        </Reveal>
        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent lg:block"
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.1}>
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.1, type: "spring", stiffness: 260 }}
                    className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl border border-cyan/40 bg-ink font-mono text-xs font-bold text-cyan shadow-glow-sm"
                  >
                    {t.year}
                  </motion.div>
                  <div className="glass mt-5 h-full rounded-3xl p-6">
                    <h3 className="text-base font-bold text-paper">{t.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-mist">{t.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <div className="glass grid grid-cols-1 gap-6 rounded-[32px] p-8 text-center sm:grid-cols-3 sm:p-10">
            {[
              { icon: Users, label: "Role-based portals", value: "5" },
              { icon: Sparkles, label: "Integrated modules", value: "9" },
              { icon: ShieldCheck, label: "Private databases", value: "100%" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label}>
                  <Icon size={22} className="mx-auto text-cyan" />
                  <p className="mt-3 font-mono text-3xl font-bold text-paper">{s.value}</p>
                  <p className="mt-1 text-sm text-mist">{s.label}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 text-center">
        <Reveal>
          <h2 className="text-2xl font-bold text-paper sm:text-3xl">
            Bring the whole school onto one page.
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
