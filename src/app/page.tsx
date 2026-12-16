"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarCheck,
  CheckCircle2,
  Database,
  FileCheck2,
  GraduationCap,
  Layers,
  Lock,
  Play,
  Quote,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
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

type StatItem = {
  to: number;
  suffix: string;
  label: string;
  sub: string;
  icon: typeof Layers;
  spark: string;
  bg: string;
  bgHover: string;
  iconColor: string;
};

type JourneyItem = {
  step: string;
  title: string;
  text: string;
  icon: typeof GraduationCap;
  bg: string;
  bgHover: string;
  accent: string;
  soft: string;
};

function JourneyPreview({ title, accent, soft }: { title: string; accent: string; soft: string }) {
  if (title === "Enrol") {
    return (
      <div className="mt-4 rounded-2xl border border-white/80 bg-white/85 p-3 shadow-sm">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: accent }}>
          Admission form
        </p>
        <div className="mt-3 space-y-2">
          {[
            ["Student name", "Ayesha Khan"],
            ["Class", "Grade 6 - B"],
            ["Guardian", "Muhammad Khan"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-3 rounded-xl px-3 py-2" style={{ backgroundColor: soft }}>
              <span className="text-[10px] text-[#5A6B7C]">{k}</span>
              <span className="text-[10px] font-semibold text-[#0A2A4A]">{v}</span>
            </div>
          ))}
          <div className="mt-2 inline-flex rounded-full px-3 py-1.5 text-[10px] font-semibold text-white" style={{ backgroundColor: accent }}>
            Student ID issued
          </div>
        </div>
      </div>
    );
  }
  if (title === "Operate") {
    return (
      <div className="mt-4 rounded-2xl border border-white/80 bg-white/85 p-3 shadow-sm">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: accent }}>
          Today&apos;s attendance
        </p>
        <div className="mt-3 space-y-2">
          {[
            ["Grade 6-B", "Present", true],
            ["Grade 7-A", "Present", true],
            ["Grade 8-C", "Late", false],
          ].map(([cls, status, ok]) => (
            <div key={String(cls)} className="flex items-center justify-between rounded-xl px-3 py-2" style={{ backgroundColor: soft }}>
              <span className="text-[10px] font-medium text-[#0A2A4A]">{cls}</span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold" style={{ color: ok ? accent : "#0A2A4A" }}>
                <span className="grid h-4 w-4 place-items-center rounded-full text-white" style={{ backgroundColor: ok ? accent : "#8A9BA8", fontSize: 9 }}>
                  {ok ? "✓" : "•"}
                </span>
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (title === "Collect") {
    return (
      <div className="mt-4 rounded-2xl border border-white/80 bg-white/85 p-3 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: accent }}>
            Fee receipt
          </p>
          <span className="rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-[0.14em]" style={{ color: accent, borderColor: accent }}>
            PAID
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-xl px-3 py-2" style={{ backgroundColor: soft }}>
            <span className="text-[10px] text-[#5A6B7C]">Tuition (April)</span>
            <span className="font-mono text-[10px] font-semibold text-[#0A2A4A]">PKR 18,500</span>
          </div>
          <div className="flex items-center justify-between rounded-xl px-3 py-2" style={{ backgroundColor: soft }}>
            <span className="text-[10px] text-[#5A6B7C]">Concession</span>
            <span className="font-mono text-[10px] font-semibold text-[#0A2A4A]">- PKR 1,000</span>
          </div>
          <div className="flex items-center justify-between rounded-xl px-3 py-2 text-white" style={{ backgroundColor: accent }}>
            <span className="text-[10px] font-semibold">Received</span>
            <span className="font-mono text-[10px] font-bold">PKR 17,500</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-4 rounded-2xl border border-white/80 bg-white/85 p-3 shadow-sm">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: accent }}>
        Ledger snapshot
      </p>
      <div className="mt-3 flex items-end gap-2 rounded-xl px-3 py-3" style={{ backgroundColor: soft }}>
        {[28, 46, 38, 62, 54, 78, 70].map((h, i) => (
          <div key={i} className="flex-1 rounded-t-md" style={{ height: h * 0.55, backgroundColor: i === 6 ? accent : "rgba(10,42,74,0.16)" }} />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px]">
        <span className="text-[#5A6B7C]">Entries balanced</span>
        <span className="font-semibold" style={{ color: accent }}>100%</span>
      </div>
    </div>
  );
}

type RoleKey = "parent" | "teacher" | "admin";

type RoleConfig = {
  key: RoleKey;
  tab: string;
  role: string;
  title: string;
  accent: string;
  soft: string;
  softDeep: string;
  device: "phone" | "laptop";
  points: string[];
  screenTitle: string;
  screenRows: { label: string; value: string }[];
  deny: string;
};

function RoleSwitcher() {
  const roles: RoleConfig[] = [
    {
      key: "parent",
      tab: "Student & Parent",
      role: "Student & parent",
      title: "The school day, at home.",
      accent: "#1BA0B0",
      soft: "#E6F7F9",
      softDeep: "#D7EFF2",
      device: "phone",
      points: [
        "Published report cards and results",
        "Attendance and fee status",
        "Diary, syllabus and announcements",
      ],
      screenTitle: "Parent portal",
      screenRows: [
        { label: "Attendance This Term", value: "Present" },
        { label: "Latest Report", value: "Published" },
        { label: "Fee Balance", value: "Clear" },
      ],
      deny: "Payroll",
    },
    {
      key: "teacher",
      tab: "Teacher",
      role: "Teacher",
      title: "The class, without the paperwork.",
      accent: "#4A90E2",
      soft: "#EAF2FF",
      softDeep: "#DCE9FF",
      device: "phone",
      points: [
        "Mark attendance",
        "Publish diary",
        "View schedule and payslip",
      ],
      screenTitle: "Teacher portal",
      screenRows: [
        { label: "Class 7-B", value: "Attendance" },
        { label: "Diary", value: "Published" },
        { label: "Next period", value: "Mathematics" },
      ],
      deny: "Chart of Accounts",
    },
    {
      key: "admin",
      tab: "Admin & Finance",
      role: "Admin & finance",
      title: "The school, with the numbers attached.",
      accent: "#9B59B6",
      soft: "#F4EEFA",
      softDeep: "#EAE0F5",
      device: "laptop",
      points: [
        "Role based staff access",
        "Fee desk and receipt printing",
        "Statements and audit reports",
      ],
      screenTitle: "Admin console",
      screenRows: [
        { label: "Fee Desk", value: "Open" },
        { label: "Payroll", value: "Approved" },
        { label: "Ledger", value: "Balanced" },
      ],
      deny: "Payroll",
    },
  ];

  const [active, setActive] = useState<RoleKey>("parent");
  const [showLock, setShowLock] = useState(false);
  const role = roles.find((r) => r.key === active)!;

  return (
    <div
      className="mt-12 overflow-hidden rounded-[24px] border p-4 sm:p-6 lg:p-8"
      style={{
        backgroundColor: "#EEF2F6",
        borderColor: "rgba(10,42,74,0.08)",
        boxShadow: "0 1px 2px rgba(10,42,74,0.04), 0 24px 60px -28px rgba(10,42,74,0.2)",
      }}
    >
      <div className="flex flex-wrap justify-center gap-3">
        {roles.map((r) => {
          const isActive = r.key === active;
          return (
            <button
              key={r.key}
              type="button"
              onClick={() => {
                setActive(r.key);
                setShowLock(false);
              }}
              className="rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300"
              style={{
                backgroundColor: isActive ? r.accent : "#FFFFFF",
                color: isActive ? "#FFFFFF" : "#0A2A4A",
                boxShadow: isActive
                  ? `0 12px 28px -12px ${r.accent}99, 0 0 0 1px ${r.accent}`
                  : "0 1px 2px rgba(10,42,74,0.05)",
                transform: isActive ? "translateY(-1px)" : "translateY(0px)",
              }}
            >
              {r.tab}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={role.key + "-text"}
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 18 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ backgroundColor: "#FFFFFF", color: role.accent, boxShadow: "0 1px 2px rgba(10,42,74,0.06)" }}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: role.accent }} />
              {role.role}
            </span>
            <h3 className="mt-5 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl" style={{ color: "#0A2A4A" }}>
              {role.title}
            </h3>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed" style={{ color: "#5A6B7C" }}>
              {role.key === "parent"
                ? "Results, attendance, fees, timetable, syllabus and the daily diary, on a phone."
                : role.key === "teacher"
                  ? "Attendance, diary, schedule and payslip in one clean workspace built for the classroom."
                  : "Finance, payroll, reports and access controls, tied to the same school record."}
            </p>
            <ul className="mt-6 space-y-3">
              {role.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[14px]" style={{ color: "#0A2A4A" }}>
                  <span
                    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                    style={{ backgroundColor: role.softDeep, color: role.accent }}
                  >
                    <CheckCircle2 size={13} />
                  </span>
                  {pt}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setShowLock((v) => !v)}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
              style={{ color: role.accent }}
            >
              {showLock ? "Hide privacy demo" : "Try to see what Parent CANNOT see"}
              <ArrowRight size={15} className="transition-transform duration-200" style={{ transform: showLock ? "rotate(90deg)" : "none" }} />
            </button>

            <AnimatePresence initial={false}>
              {showLock && (
                <motion.div
                  initial={{ opacity: 0, y: 10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: 10, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div
                    className="mt-4 flex items-center gap-4 rounded-2xl border bg-white p-4"
                    style={{ borderColor: `${role.accent}33`, boxShadow: "0 10px 28px -18px rgba(10,42,74,0.25)" }}
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl" style={{ backgroundColor: role.soft, color: role.accent }}>
                      <Lock size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold" style={{ color: "#0A2A4A" }}>
                        {role.deny} — Locked for {role.role}
                      </p>
                      <p className="mt-1 text-[12px] leading-relaxed" style={{ color: "#5A6B7C" }}>
                        Access follows the role. A parent should not see payroll. A teacher should not see chart of accounts.
                      </p>
                    </div>
                    <span className="ml-auto hidden rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.1em] sm:inline-flex" style={{ backgroundColor: role.soft, color: role.accent }}>
                      LOCKED
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={role.key + "-device"}
            initial={{ opacity: 0, x: 24, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 justify-center"
          >
            <div
              className="w-full rounded-[32px] p-5 sm:p-7"
              style={{
                background: `linear-gradient(180deg, ${role.soft} 0%, #FFFFFF 100%)`,
                border: `1px solid ${role.accent}22`,
              }}
            >
              {role.device === "phone" ? (
                <div className="mx-auto max-w-[280px] rounded-[36px] border-[6px] border-[#0A2A4A] bg-white p-3 shadow-[0_24px_60px_-20px_rgba(10,42,74,0.35)]">
                  <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#0A2A4A]/15" />
                  <div className="flex items-center justify-between rounded-2xl px-3 py-2" style={{ backgroundColor: role.soft }}>
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.14em]" style={{ color: role.accent }}>{role.screenTitle}</p>
                      <p className="mt-0.5 text-[12px] font-bold text-[#0A2A4A]">Ayesha Khan</p>
                    </div>
                    <span className="grid h-8 w-8 place-items-center rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: role.accent }}>AK</span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {role.screenRows.map((row) => (
                      <div key={row.label} className="flex items-center justify-between rounded-2xl border border-[#EEF2F6] bg-white px-3 py-3">
                        <span className="text-[11px] text-[#5A6B7C]">{row.label}</span>
                        <span className="rounded-full px-2.5 py-1 text-[10px] font-semibold" style={{ backgroundColor: role.soft, color: role.accent }}>
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-2xl px-3 py-3 text-white" style={{ backgroundColor: role.accent }}>
                    <p className="text-[9px] uppercase tracking-[0.14em] text-white/80">Role access</p>
                    <p className="mt-1 text-[12px] font-semibold">Only what {role.role.toLowerCase()} needs</p>
                  </div>
                </div>
              ) : (
                <div className="mx-auto max-w-[520px]">
                  <div className="rounded-t-[20px] border border-b-0 border-[#0A2A4A]/15 bg-[#0A2A4A] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="ml-3 text-[10px] font-medium text-white/60">{role.screenTitle}</span>
                    </div>
                  </div>
                  <div className="rounded-b-[20px] border border-[#0A2A4A]/10 bg-white p-4 shadow-[0_24px_60px_-20px_rgba(10,42,74,0.28)] sm:p-5">
                    <div className="flex flex-wrap gap-3">
                      {role.screenRows.map((row) => (
                        <div key={row.label} className="min-w-[140px] flex-1 rounded-2xl border border-[#EEF2F6] p-4" style={{ backgroundColor: role.soft }}>
                          <p className="text-[11px] text-[#5A6B7C]">{row.label}</p>
                          <p className="mt-2 text-lg font-bold" style={{ color: "#0A2A4A" }}>{row.value}</p>
                          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white">
                            <div className="h-full w-[82%] rounded-full" style={{ backgroundColor: role.accent }} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between rounded-2xl px-4 py-3" style={{ backgroundColor: "#0A2A4A" }}>
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.14em] text-white/60">Access control</p>
                        <p className="mt-1 text-[12px] font-semibold text-white">Role based staff access</p>
                      </div>
                      <span className="rounded-full px-3 py-1 text-[10px] font-semibold" style={{ backgroundColor: `${role.accent}33`, color: "#FFFFFF" }}>
                        Active
                      </span>
                    </div>
                  </div>
                  <div className="mx-auto h-3 w-28 rounded-b-xl bg-[#0A2A4A]/15" />
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function SchoolJourney() {
  const items: JourneyItem[] = [
    {
      step: "01",
      title: "Enrol",
      text: "Admissions, class placement, guardian details and a student ID card, all from one record.",
      icon: GraduationCap,
      bg: "#EAF2FF",
      bgHover: "#DCE9FF",
      accent: "#4A7DFF",
      soft: "#F3F7FF",
    },
    {
      step: "02",
      title: "Operate",
      text: "Attendance, timetable, diary, lesson plans, assignments and announcements for the school day.",
      icon: CalendarCheck,
      bg: "#E6F7F9",
      bgHover: "#D8F0F3",
      accent: "#1BA0B0",
      soft: "#F1FBFC",
    },
    {
      step: "03",
      title: "Collect",
      text: "Invoices, fee desk receipts, concessions, refunds, reminders and collection reports.",
      icon: Wallet,
      bg: "#FFF3E0",
      bgHover: "#FFE9C8",
      accent: "#E38A1F",
      soft: "#FFF9F0",
    },
    {
      step: "04",
      title: "Account",
      text: "Balanced ledger entries, payroll, purchasing, bank reconciliation and the reports behind them.",
      icon: FileCheck2,
      bg: "#F1EFFA",
      bgHover: "#E7E3F4",
      accent: "#7A6AC8",
      soft: "#F7F6FC",
    },
  ];

  const [active, setActive] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const paused = hovered !== null;

  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-[10%] right-[10%] top-[74px] z-10 hidden h-6 lg:block">
        <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 border-t-2 border-dashed" style={{ borderColor: "rgba(27,160,176,0.45)" }} />
        <span
          className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full"
          style={{
            backgroundColor: "#1BA0B0",
            boxShadow: "0 0 0 6px rgba(27,160,176,0.14), 0 0 18px rgba(27,160,176,0.65)",
            animation: "journey-dot 5.5s linear infinite",
            animationPlayState: paused ? "paused" : "running",
          }}
        />
      </div>

      <div className="pointer-events-none absolute bottom-6 left-3 top-6 z-10 w-6 lg:hidden">
        <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 border-l-2 border-dashed" style={{ borderColor: "rgba(27,160,176,0.45)" }} />
        <span
          className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full"
          style={{
            backgroundColor: "#1BA0B0",
            boxShadow: "0 0 0 6px rgba(27,160,176,0.14), 0 0 18px rgba(27,160,176,0.65)",
            animation: "journey-dot-v 5.5s linear infinite",
            animationPlayState: paused ? "paused" : "running",
          }}
        />
      </div>

      <div className="flex flex-col gap-4 pl-8 lg:flex-row lg:items-stretch lg:pl-0">
        {items.map((item, i) => {
          const Icon = item.icon;
          const isActive = active === i;
          const isHovered = hovered === i;
          const dimmed = active !== null && !isActive;
          return (
            <motion.button
              key={item.step}
              type="button"
              layout
              onClick={() => setActive(isActive ? null : i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="group relative min-w-0 overflow-hidden rounded-[24px] border p-6 text-left"
              style={{
                flex: isActive ? "2 1 0%" : "1 1 0%",
                backgroundColor: isHovered || isActive ? item.bgHover : item.bg,
                borderColor: isHovered || isActive ? item.accent : "rgba(10,42,74,0.08)",
                boxShadow: isHovered || isActive
                  ? `0 24px 50px -24px ${item.accent}66, 0 0 0 1px ${item.accent}30`
                  : "0 1px 2px rgba(10,42,74,0.04), 0 14px 30px -20px rgba(10,42,74,0.16)",
                transform: isHovered ? "translateY(-10px)" : "translateY(0px)",
                opacity: dimmed ? 0.78 : 1,
                transition: "flex 400ms cubic-bezier(0.22,1,0.36,1), transform 300ms ease, box-shadow 300ms ease, background-color 300ms ease, border-color 300ms ease, opacity 300ms ease",
              }}
              aria-expanded={isActive}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className="grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-300"
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: item.accent,
                    boxShadow: "0 8px 18px -10px rgba(10,42,74,0.35)",
                    transform: isHovered ? "rotate(-8deg) scale(1.04)" : "rotate(0deg) scale(1)",
                  }}
                >
                  <Icon size={22} />
                </span>
                <span
                  className="grid h-9 w-9 place-items-center rounded-full font-mono text-[12px] font-bold"
                  style={{ backgroundColor: item.soft, color: item.accent, border: `1px solid ${item.accent}33` }}
                >
                  {item.step}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight" style={{ color: "#0A2A4A" }}>
                {item.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "#5A6B7C" }}>
                {item.text}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold" style={{ color: item.accent }}>
                <span>{isActive ? "Click to close" : "Click to preview"}</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300"
                  style={{ transform: isActive ? "rotate(90deg)" : "translateX(0)" }}
                />
              </div>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <JourneyPreview title={item.title} accent={item.accent} soft={item.soft} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StatCard({ item, delay }: { item: StatItem; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ x: (0.5 - py) * 14, y: (px - 0.5) * 14 });
  };

  const onLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const Icon = item.icon;

  return (
    <Reveal delay={delay} className="h-full">
      <div
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="group relative h-full rounded-[24px] border p-6"
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? -8 : 0}px)`,
          transition:
            "transform 300ms cubic-bezier(0.22,1,0.36,1), border-color 300ms, box-shadow 300ms, background-color 300ms",
          backgroundColor: hovered ? item.bgHover : item.bg,
          borderColor: hovered ? "#1BA0B0" : "#EEF2F6",
          boxShadow: hovered
            ? "0 20px 50px -20px rgba(27,160,176,0.35), 0 0 0 1px rgba(27,160,176,0.18)"
            : "0 1px 2px rgba(10,42,74,0.04), 0 14px 34px -20px rgba(10,42,74,0.18)",
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <span
            className="grid h-11 w-11 place-items-center rounded-full"
            style={{
              backgroundColor: "#FFFFFF",
              color: item.iconColor,
              boxShadow: "0 6px 16px -8px rgba(10,42,74,0.28), 0 1px 2px rgba(10,42,74,0.06)",
            }}
          >
            <Icon size={20} />
          </span>
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em]"
            style={{
              borderColor: "rgba(27,160,176,0.28)",
              color: "#1BA0B0",
              backgroundColor: "#FFFFFF",
            }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span
                className="absolute inline-flex h-full w-full rounded-full opacity-70"
                style={{ backgroundColor: "#1BA0B0", animation: "pulse-ring 1.8s ease-out infinite" }}
              />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#1BA0B0" }} />
            </span>
            LIVE
          </span>
        </div>

        <p
          className="mt-6 font-mono text-[48px] font-bold leading-none tracking-tight"
          style={{ color: "#0A2A4A" }}
        >
          <Counter to={item.to} suffix={item.suffix} />
        </p>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: "#FFFFFF" }}>
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: "#1BA0B0" }}
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay }}
          />
        </div>

        <p className="mt-5 text-[15px] font-semibold" style={{ color: "#0A2A4A" }}>
          {item.label}
        </p>
        <p className="mt-1.5 text-[12px] leading-relaxed" style={{ color: "#5A6B7C" }}>
          {item.sub}
        </p>

        <div className="mt-5 h-10">
          <svg viewBox="0 0 120 32" className="h-full w-full" fill="none" aria-hidden="true">
            <path
              d={item.spark}
              stroke="#1BA0B0"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 180,
                strokeDashoffset: hovered ? 0 : 180,
                transition: "stroke-dashoffset 650ms cubic-bezier(0.22,1,0.36,1)",
                opacity: hovered ? 1 : 0.55,
              }}
            />
            <path
              d={item.spark}
              stroke="#1BA0B0"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ opacity: 0.12 }}
            />
          </svg>
        </div>
      </div>
    </Reveal>
  );
}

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
          {(
            [
              {
                to: 9,
                suffix: "",
                label: "Integrated modules",
                sub: "One shared ledger",
                icon: Layers,
                spark: "M2 26 L18 20 L34 23 L52 14 L70 17 L90 8 L118 12",
                bg: "#E6F7F9",
                bgHover: "#D8F0F3",
                iconColor: "#1BA0B0",
              },
              {
                to: 5,
                suffix: "",
                label: "Role-based portals",
                sub: "Admin · Finance · Teacher · Student · Parent",
                icon: Users,
                spark: "M2 24 L20 24 L20 14 L38 14 L38 22 L58 22 L58 10 L78 10 L78 18 L98 18 L118 6",
                bg: "#EBF0F7",
                bgHover: "#DEE7F2",
                iconColor: "#0A2A4A",
              },
              {
                to: 100,
                suffix: "%",
                label: "Private databases",
                sub: "One Supabase project per school",
                icon: Database,
                spark: "M2 28 L22 24 L42 26 L58 18 L74 14 L92 10 L118 4",
                bg: "#EAF6F3",
                bgHover: "#DCEFEA",
                iconColor: "#1BA0B0",
              },
              {
                to: 0,
                suffix: "",
                label: "Setup fees",
                sub: "Onboarding included",
                icon: Rocket,
                spark: "M2 26 L24 20 L42 22 L60 12 L78 14 L96 6 L118 2",
                bg: "#F1EFFA",
                bgHover: "#E7E3F4",
                iconColor: "#0A2A4A",
              },
            ] satisfies StatItem[]
          ).map((item, i) => (
            <StatCard key={item.label} item={item} delay={i * 0.1} />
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

          <div className="mt-12">
            <SchoolJourney />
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

        <RoleSwitcher />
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
