"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarCheck,
  CheckCircle2,
  Database,
  FileCheck2,
  GraduationCap,
  LayoutGrid,
  Lock,
  Play,
  Quote,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wallet,
  Zap,
} from "lucide-react";
import ParticleField from "@/components/ParticleField";
import Reveal from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";
import TiltCard from "@/components/TiltCard";
import Counter from "@/components/Counter";
import SectionHeading from "@/components/SectionHeading";
import ProductShowcase from "@/components/ProductShowcase";
import PricingCards from "@/components/PricingCards";
import AuroraShader from "@/components/AuroraShader";
import { modules } from "@/lib/data";

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });
const ModuleOrbit3D = dynamic(() => import("@/components/ModuleOrbit3D"), {
  ssr: false,
});

const marqueeItems = [
  "Admissions",
  "Attendance",
  "Fees & Receivables",
  "Exams & Results",
  "Payroll",
  "Double-entry Ledger",
  "Parent Portal",
  "Biometric Attendance",
  "Audit Trail",
  "White-label",
];

const lifecycle = [
  {
    step: "01",
    title: "Enrol",
    text: "Admissions, class placement, guardian details and a student ID card, all from one record.",
    icon: GraduationCap,
  },
  {
    step: "02",
    title: "Operate",
    text: "Attendance, timetable, diary, lesson plans, assignments and announcements for the school day.",
    icon: CalendarCheck,
  },
  {
    step: "03",
    title: "Collect",
    text: "Invoices, fee desk receipts, concessions, refunds, reminders and collection reports.",
    icon: Wallet,
  },
  {
    step: "04",
    title: "Account",
    text: "Balanced ledger entries, payroll, purchasing, bank reconciliation and the reports behind them.",
    icon: FileCheck2,
  },
];

const portals = [
  {
    role: "Student & parent",
    title: "The school day, at home.",
    text: "Results, attendance, fees, timetable, syllabus and the daily diary, on a phone.",
    points: [
      "Published report cards and results",
      "Attendance and fee status",
      "Diary, syllabus and announcements",
    ],
    chips: [
      { label: "Attendance this term", value: "Present" },
      { label: "Latest result", value: "Published" },
      { label: "Fee balance", value: "Clear" },
    ],
    icon: Smartphone,
  },
  {
    role: "Teacher",
    title: "The class, without the paperwork.",
    text: "Class lists, attendance, timetable, diary, lesson plans, assignments and payslips in one workspace.",
    points: [
      "Mark attendance from the class screen",
      "Publish diary, homework and syllabus",
      "View schedule and payslip",
    ],
    chips: [
      { label: "Class 7-B", value: "Attendance" },
      { label: "Diary", value: "Published" },
      { label: "Next period", value: "Mathematics" },
    ],
    icon: LayoutGrid,
  },
  {
    role: "Admin & finance",
    title: "The school, with the numbers attached.",
    text: "Fee desk, payroll, purchasing, ledger, budgets, close and the reports that answer the board's questions.",
    points: [
      "Role based staff access",
      "Fee desk and receipt printing",
      "Statements and audit reports",
    ],
    chips: [
      { label: "Fee desk", value: "Open" },
      { label: "Payroll run", value: "Approved" },
      { label: "Ledger", value: "Balanced" },
    ],
    icon: ShieldCheck,
  },
];

const security = [
  {
    title: "Your own database",
    text: "Each school connects its own Supabase project. There is no shared school database and no cross-school data to leak.",
    icon: Database,
  },
  {
    title: "Role based access",
    text: "Admin, finance, teacher, student and parent roles each see their own routes and their own records.",
    icon: Lock,
  },
  {
    title: "Sensitive data protected",
    text: "Payroll bank account details are encrypted, and database row level security is part of the design.",
    icon: ShieldCheck,
  },
  {
    title: "Every change logged",
    text: "Mutations write an audit log. Closed accounting periods cannot be edited in place, and corrections are posted as reversals.",
    icon: FileCheck2,
  },
];

const testimonials = [
  {
    quote:
      "The fee desk used to take three people and a stack of registers. Now one receipt posts to the ledger and the day closes itself.",
    name: "Principal",
    school: "Secondary school, Karachi",
  },
  {
    quote:
      "Payroll for 80 staff takes an afternoon instead of a week. Tax bands and payslips are ready before the bell.",
    name: "Accounts Head",
    school: "School group, Lahore",
  },
  {
    quote:
      "Parents finally see attendance and results on their phones. The office gets fewer phone calls every week.",
    name: "Coordinator",
    school: "Campus, Islamabad",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="mesh-bg relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
          <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-cyan/10 blur-[120px]" />
          <div className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-navy/10 blur-[100px]" />
          <ParticleField className="opacity-70" />
        </div>

        <div className="relative mx-auto grid grid-cols-1 max-w-7xl items-center gap-12 px-6 pb-16 pt-10 lg:grid-cols-12 lg:pb-24 lg:pt-14">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan shadow-[0_10px_30px_-18px_rgba(27,160,176,0.7)] backdrop-blur">
                <Sparkles size={13} />
                School management, end to end
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-paper sm:text-5xl md:text-6xl lg:text-[4.5rem]"
            >
              Every part of your school,{" "}
              <span className="text-gradient">in one place.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg"
            >
              Admissions, attendance, fees, exams, payroll and accounting. DOT
              Solutions builds a private, cloud hosted school management system
              that keeps the whole institution on the same page.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="/contact">
                Book a live demo <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton href="/features" variant="ghost">
                <Play size={15} className="text-cyan" /> Explore the modules
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[13px] text-mist"
            >
              {["One school per deployment", "Your own database", "Support in PKT"].map(
                (t) => (
                  <span key={t} className="inline-flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-cyan" />
                    {t}
                  </span>
                ),
              )}
            </motion.div>
          </div>

          {/* 3D scene + floating cards */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto aspect-square w-full max-w-[540px]"
            >
              <div
                aria-hidden
                className="absolute inset-8 rounded-full bg-cyan/15 blur-[70px]"
              />
              <div
                aria-hidden
                className="absolute inset-4 rounded-full border border-cyan/20"
              />
              <div
                aria-hidden
                className="absolute inset-10 rounded-full border border-dashed border-cyan/20 animate-spin-slow"
              />
              <Hero3D />

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.7 }}
                className="animate-float glass absolute -left-2 bottom-2 w-[200px] rounded-2xl p-3.5 shadow-[0_18px_50px_rgba(10,42,74,0.6)] sm:left-0 sm:w-[220px]"
              >
                <div className="flex items-center justify-between text-[10px] text-mist">
                  <span className="font-semibold uppercase tracking-wider text-cyan">
                    Fee desk
                  </span>
                  <span>Tuesday, 10:42</span>
                </div>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-cyan/15 text-[10px] font-bold text-cyan">
                    AK
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold text-paper">Ayesha Khan</p>
                    <p className="text-[10px] text-mist">Class 7-B · Receipt</p>
                  </div>
                </div>
                <div className="mt-3 space-y-1 text-[11px]">
                  <div className="flex justify-between text-mist">
                    <span>Tuition fee</span>
                    <span className="font-mono text-paper">PKR 16,500</span>
                  </div>
                  <div className="flex justify-between text-mist">
                    <span>Transport</span>
                    <span className="font-mono text-paper">PKR 2,000</span>
                  </div>
                  <div className="flex justify-between border-t border-line/70 pt-1.5 font-semibold text-paper">
                    <span>Total received</span>
                    <span className="font-mono text-cyan">PKR 18,500</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="animate-float glass absolute -right-1 top-6 flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium text-paper shadow-glow-sm [animation-delay:-2s] sm:right-0"
              >
                <Zap size={13} className="text-cyan" />
                Ledger balanced
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95, duration: 0.6 }}
                className="animate-float glass absolute bottom-20 right-0 hidden items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium text-paper shadow-glow-sm [animation-delay:-4s] sm:flex"
              >
                <Bell size={13} className="text-cyan" />
                Attendance synced
              </motion.div>

              <span className="pointer-events-none absolute bottom-0 left-1/2 hidden -translate-x-1/2 items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-mist/60 sm:flex">
                Drag to rotate
              </span>
            </motion.div>
          </div>
        </div>

        {/* MARQUEE */}
        <div className="relative border-y border-line/60 bg-surface/30 py-4">
          <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="inline-flex items-center gap-3 whitespace-nowrap text-sm font-medium text-mist"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan/70" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { to: 9, suffix: "", label: "Integrated modules", sub: "One shared ledger" },
            { to: 5, suffix: "", label: "Role-based portals", sub: "Admin · Finance · Teacher · Student · Parent" },
            { to: 100, suffix: "%", label: "Private databases", sub: "One Supabase project per school" },
            { to: 0, suffix: "", label: "Setup fees", sub: "Onboarding included" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="glass rounded-2xl p-6">
                <p className="font-mono text-3xl font-bold tracking-tight text-paper">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-cyan">{s.label}</p>
                <p className="mt-1 text-xs text-mist">{s.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section id="tour" className="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Product tour"
            title="The system your office will actually use."
            description="Real screens from the school management system, shown with demo data. Switch modules below without booking a call first."
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <ProductShowcase />
        </Reveal>
      </section>

      {/* MODULES BENTO */}
      <section className="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="The system"
            title="The whole school, module by module."
            description="Start with the modules you need. Switch on the rest when the school is ready. Every module shares the same students, the same classes and the same ledger."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.slice(0, 6).map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.id} delay={i * 0.06} className={m.span}>
                <TiltCard className="h-full rounded-3xl">
                  <div className="glass group flex h-full flex-col rounded-3xl p-6 transition-colors duration-300 hover:border-cyan/40">
                    <div className="flex items-start justify-between">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan/10 text-cyan transition-transform duration-300 group-hover:scale-110">
                        <Icon size={20} />
                      </div>
                      <span className="font-mono text-xs text-mist/70">{m.number}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-paper">
                      {m.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan">{m.tagline}</p>
                    <p className="mt-3 text-[13px] leading-relaxed text-mist">
                      {m.description}
                    </p>
                    <Link
                      href={`/features#${m.id}`}
                      data-cursor="hover"
                      className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] font-semibold text-paper transition-colors hover:text-cyan"
                    >
                      See in detail
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8 text-center">
          <MagneticButton href="/features" variant="ghost">
            Explore all 9 modules <ArrowRight size={15} />
          </MagneticButton>
        </Reveal>
      </section>

      {/* 3D MODULE ORBIT */}
      <section className="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Interactive 3D"
            title="The whole system, in orbit."
            description="Drag the ring to spin the module orbit. Hover any cube to preview it, click to jump straight to that module."
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <ModuleOrbit3D />
        </Reveal>
      </section>

      {/* LIFECYCLE */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/20 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="One thread"
              title="From the school gate to the balance sheet."
              description="The value is not one clever screen. It is that each step leaves the next one with clean data, and nobody has to re-enter the same name, class or amount twice."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {lifecycle.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={i * 0.1}>
                  <div className="glass relative h-full rounded-3xl p-6">
                    {i < lifecycle.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute -right-2 top-10 hidden h-px w-4 bg-gradient-to-r from-cyan/60 to-transparent lg:block"
                      />
                    )}
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan/10 text-cyan">
                        <Icon size={20} />
                      </span>
                      <span className="font-mono text-2xl font-bold text-cyan/25">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-paper">{item.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-mist">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTALS */}
      <section className="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Portals"
            title="The right view for every person."
            description="A parent should not see the payroll. A teacher should not see the chart of accounts. Access follows the role, and the portal shows only what that person needs."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {portals.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.role} delay={i * 0.1}>
                <TiltCard className="h-full rounded-3xl" intensity={6}>
                  <div className="glass flex h-full flex-col rounded-3xl p-6">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-cyan">
                      <Icon size={14} /> {p.role}
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-paper">{p.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-mist">{p.text}</p>
                    <ul className="mt-4 space-y-2">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-[13px] text-paper/90">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-cyan" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 space-y-2 rounded-2xl border border-line/60 bg-ink/50 p-3.5">
                      {p.chips.map((c) => (
                        <div
                          key={c.label}
                          className="flex items-center justify-between rounded-lg bg-surface/70 px-3 py-2 text-[11px]"
                        >
                          <span className="text-mist">{c.label}</span>
                          <span className="font-medium text-cyan">{c.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* SECURITY */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/[0.07] blur-[110px]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Security and control"
              title="Built for the data you cannot afford to lose."
              description="School records are sensitive, and money records are unforgiving. The system is designed around isolation, permissions and an audit trail rather than around convenience alone."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {security.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.08}>
                  <div className="glass h-full rounded-3xl p-6">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan/10 text-cyan">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-5 text-base font-bold text-paper">{s.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-mist">{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="A clear price for the whole school."
            description="One monthly subscription for your campus. No setup fee. Choose the plan that matches your student count today, then add modules as the school grows."
          />
        </Reveal>

        <div className="mt-14">
          <PricingCards />
        </div>

        <Reveal className="mt-8 text-center">
          <p className="text-xs text-mist">
            Monthly prices are per school and exclude applicable taxes. No setup or
            onboarding fee.{" "}
            <Link href="/pricing" className="text-cyan underline-offset-4 hover:underline">
              See full pricing and questions
            </Link>
          </p>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="From the office"
            title="Less reconciling. More running the school."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="glass flex h-full flex-col rounded-3xl p-6">
                <Quote size={22} className="text-cyan" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-paper/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line/60 pt-5">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-cyan/15 text-sm font-bold text-cyan">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-paper">{t.name}</p>
                    <p className="text-xs text-mist">{t.school}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} size={12} className="fill-cyan text-cyan" />
                    ))}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[32px] px-6 py-14 text-center sm:px-12">
            <AuroraShader />
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="grid-bg absolute inset-0 opacity-25" />
              <div className="absolute inset-0 bg-gradient-to-b from-navy/30 via-transparent to-navy/60" />
            </div>
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">
                <Sparkles size={13} /> See it with your school
              </span>
              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                Bring the whole school <span className="text-cyan">onto one page.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75">
                A live walkthrough is the quickest way to see whether the system fits
                the way your school already works. Bring a real fee structure,
                timetable or report and we will follow it.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <MagneticButton href="/contact">
                  Book a live demo <ArrowRight size={16} />
                </MagneticButton>
                <MagneticButton href="tel:+923192667912" variant="ghost">
                  Call +92 319 2667912
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
