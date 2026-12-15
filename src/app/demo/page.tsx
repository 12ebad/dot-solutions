"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  Banknote,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  CircleDollarSign,
  Clock,
  LayoutDashboard,
  Search,
  Users,
  Wallet,
} from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import DemoVideo from "@/components/DemoVideo";

type TabId = "overview" | "students" | "attendance" | "fees" | "payroll" | "finance";

const navItems: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "students", label: "Students", icon: Users },
  { id: "attendance", label: "Attendance", icon: CalendarCheck },
  { id: "fees", label: "Fees", icon: CircleDollarSign },
  { id: "payroll", label: "Payroll", icon: Wallet },
  { id: "finance", label: "Finance", icon: BarChart3 },
];

const collectionData = [
  { month: "Jun", collected: 3.2 },
  { month: "Jul", collected: 3.9 },
  { month: "Aug", collected: 4.1 },
  { month: "Sep", collected: 4.4 },
  { month: "Oct", collected: 4.6 },
  { month: "Nov", collected: 4.82 },
];

const attendanceData = [
  { day: "Mon", pct: 94 },
  { day: "Tue", pct: 91 },
  { day: "Wed", pct: 96 },
  { day: "Thu", pct: 89 },
  { day: "Fri", pct: 93 },
];

const initialStudents = [
  { id: 1, name: "Ayesha Khan", cls: "7-B", roll: "014", guardian: "Imran Khan", status: "Active" },
  { id: 2, name: "Hamza Ali", cls: "9-A", roll: "007", guardian: "Ali Raza", status: "Active" },
  { id: 3, name: "Zara Ahmed", cls: "6-A", roll: "021", guardian: "Ahmed Siddiqui", status: "Active" },
  { id: 4, name: "Bilal Raza", cls: "10-B", roll: "003", guardian: "Raza Khan", status: "Active" },
  { id: 5, name: "Fatima Noor", cls: "8-A", roll: "011", guardian: "Noor Muhammad", status: "Active" },
  { id: 6, name: "Usman Tariq", cls: "7-B", roll: "018", guardian: "Tariq Mehmood", status: "Active" },
  { id: 7, name: "Hira Shah", cls: "9-B", roll: "026", guardian: "Shahid Ali", status: "Active" },
  { id: 8, name: "Saad Iqbal", cls: "10-A", roll: "005", guardian: "Iqbal Hussain", status: "Active" },
];

const roster = [
  { id: 1, name: "Ayesha Khan", roll: "014" },
  { id: 2, name: "Usman Tariq", roll: "018" },
  { id: 3, name: "Fatima Noor", roll: "009" },
  { id: 4, name: "Ali Hassan", roll: "022" },
  { id: 5, name: "Sana Malik", roll: "027" },
  { id: 6, name: "Ahmed Raza", roll: "031" },
];

type Invoice = {
  id: string;
  student: string;
  head: string;
  amount: number;
  due: string;
  status: "Paid" | "Pending" | "Overdue";
};

const initialInvoices: Invoice[] = [
  { id: "INV-1042", student: "Ayesha Khan", head: "Tuition · Nov", amount: 16500, due: "10 Nov 2026", status: "Paid" },
  { id: "INV-1043", student: "Hamza Ali", head: "Tuition · Nov", amount: 21000, due: "10 Nov 2026", status: "Paid" },
  { id: "INV-1044", student: "Zara Ahmed", head: "Tuition · Nov", amount: 15000, due: "10 Nov 2026", status: "Paid" },
  { id: "INV-1045", student: "Bilal Raza", head: "Tuition · Nov", amount: 24500, due: "10 Nov 2026", status: "Pending" },
  { id: "INV-1046", student: "Fatima Noor", head: "Transport · Nov", amount: 2000, due: "12 Nov 2026", status: "Pending" },
  { id: "INV-1047", student: "Usman Tariq", head: "Tuition · Oct", amount: 16500, due: "10 Oct 2026", status: "Overdue" },
];

const initialPayroll = [
  { id: "PR-2026-11", month: "November 2026", staff: 86, net: 9420000, status: "Draft" as "Draft" | "Approved" | "Paid" },
  { id: "PR-2026-10", month: "October 2026", staff: 85, net: 9180000, status: "Paid" as const },
  { id: "PR-2026-09", month: "September 2026", staff: 84, net: 9050000, status: "Paid" as const },
];

const journal = [
  { id: "JE-8841", entry: "Fee receipt", dr: "Cash", cr: "Fee income", amount: 18500, status: "Posted" },
  { id: "JE-8840", entry: "Payroll run", dr: "Salaries", cr: "Bank", amount: 9420000, status: "Posted" },
  { id: "JE-8839", entry: "Vendor bill", dr: "Expense", cr: "Payable", amount: 184000, status: "Posted" },
  { id: "JE-8838", entry: "Bank transfer", dr: "Bank", cr: "Receivable", amount: 320000, status: "Posted" },
];

function Kpi({
  label,
  value,
  hint,
  tone = "cyan",
}: {
  label: string;
  value: string;
  hint: string;
  tone?: "cyan" | "emerald" | "amber";
}) {
  const color =
    tone === "emerald" ? "text-emerald-400" : tone === "amber" ? "text-amber-400" : "text-cyan";
  return (
    <div className="rounded-2xl border border-line/70 bg-ink/50 p-4">
      <p className="text-[11px] uppercase tracking-wider text-mist">{label}</p>
      <p className="mt-1.5 font-mono text-xl font-semibold text-paper sm:text-2xl">{value}</p>
      <p className={`mt-1 text-[11px] font-medium ${color}`}>{hint}</p>
    </div>
  );
}

function Toast({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-cyan/40 bg-surface-2 px-4 py-2.5 text-[12px] font-medium text-paper shadow-glow"
    >
      <CheckCircle2 size={15} className="text-cyan" />
      {text}
    </motion.div>
  );
}

export default function DemoPage() {
  const [tab, setTab] = useState<TabId>("overview");
  const [query, setQuery] = useState("");
  const [invoices, setInvoices] = useState(initialInvoices);
  const [payroll, setPayroll] = useState(initialPayroll);
  const [present, setPresent] = useState<Record<number, boolean>>(
    Object.fromEntries(roster.map((r, i) => [r.id, i !== 3])),
  );
  const [toast, setToast] = useState<string | null>(null);

  const notify = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 2200);
  };

  const filteredStudents = useMemo(
    () =>
      initialStudents.filter(
        (s) =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.cls.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  const feeStats = useMemo(() => {
    const paid = invoices.filter((i) => i.status === "Paid");
    const pending = invoices.filter((i) => i.status !== "Paid");
    return {
      collected: paid.reduce((a, b) => a + b.amount, 0),
      collectedCount: paid.length,
      pending: pending.reduce((a, b) => a + b.amount, 0),
      pendingCount: pending.length,
    };
  }, [invoices]);

  const presentCount = roster.filter((r) => present[r.id]).length;
  const attendancePct = Math.round((presentCount / roster.length) * 100);

  const collect = (id: string) => {
    setInvoices((list) =>
      list.map((inv) => (inv.id === id ? { ...inv, status: "Paid" } : inv)),
    );
    const inv = invoices.find((i) => i.id === id);
    notify(`${inv?.student ?? "Invoice"} paid · receipt posted to ledger`);
  };

  const approvePayroll = (id: string) => {
    setPayroll((runs) =>
      runs.map((r) => (r.id === id ? { ...r, status: "Approved" } : r)),
    );
    notify("Payroll run approved · journal entries posted");
  };

  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="grid-bg absolute inset-x-0 top-0 h-[460px] opacity-40 [mask-image:linear-gradient(black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-72 w-[680px] -translate-x-1/2 rounded-full bg-cyan/10 blur-[110px]" />
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-8 pt-6 text-center lg:pt-10">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan"
        >
          <Sparkle /> Interactive demo · no login required
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-paper sm:text-4xl md:text-5xl"
        >
          Try the school console <span className="text-gradient">with live demo data.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.12 }}
          className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base"
        >
          Sample school: Northfield School. Click around, collect a fee, mark attendance
          or approve payroll — it is all safe to play with.
        </motion.p>
      </section>

      {/* Demo app */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="glass overflow-hidden rounded-[28px] shadow-[0_28px_100px_rgba(2,6,23,0.65)]">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan/15 text-sm font-extrabold text-cyan">
                N
              </div>
              <div>
                <p className="text-sm font-semibold text-paper">Northfield School</p>
                <p className="text-[11px] text-mist">Session 2026–27 · Admin console</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden rounded-full border border-line/70 bg-ink/60 px-3 py-1 font-mono text-[11px] text-mist sm:inline">
                app.northfield.school
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Demo mode
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* Sidebar */}
            <aside className="border-b border-line/70 p-3 lg:w-56 lg:shrink-0 lg:border-b-0 lg:border-r">
              <div className="flex gap-1 overflow-x-auto lg:flex-col">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      data-cursor="hover"
                      className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] font-medium transition-colors lg:w-full ${
                        active
                          ? "bg-cyan/15 text-cyan ring-1 ring-cyan/25"
                          : "text-mist hover:bg-white/5 hover:text-paper"
                      }`}
                    >
                      <Icon size={16} />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Content */}
            <div className="min-w-0 flex-1 p-4 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {tab === "overview" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                        <Kpi label="Students" value="1,248" hint="+34 this session" />
                        <Kpi label="Teachers" value="86" hint="2 on leave today" tone="amber" />
                        <Kpi label="Collected" value="PKR 4.82M" hint="82% of invoiced" tone="emerald" />
                        <Kpi label="Outstanding" value="PKR 1.15M" hint="142 invoices open" tone="amber" />
                      </div>
                      <div className="grid gap-4 lg:grid-cols-5">
                        <div className="rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-3">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-paper">
                              Fee collection (PKR millions)
                            </p>
                            <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                              +8.2% MoM
                            </span>
                          </div>
                          <div className="mt-4 h-56">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={collectionData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                                <defs>
                                  <linearGradient id="fillCyan" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.45} />
                                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                                  </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                                <Tooltip
                                  contentStyle={{
                                    background: "#0b1220",
                                    border: "1px solid #1e293b",
                                    borderRadius: 12,
                                    fontSize: 12,
                                  }}
                                  labelStyle={{ color: "#f8fafc" }}
                                />
                                <Area
                                  type="monotone"
                                  dataKey="collected"
                                  stroke="#22d3ee"
                                  strokeWidth={2.5}
                                  fill="url(#fillCyan)"
                                  isAnimationActive={false}
                                />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                        <div className="rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-2">
                          <p className="text-sm font-semibold text-paper">Attendance this week</p>
                          <div className="mt-4 h-56">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={attendanceData} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="day" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                                <YAxis domain={[70, 100]} tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                                <Tooltip
                                  contentStyle={{
                                    background: "#0b1220",
                                    border: "1px solid #1e293b",
                                    borderRadius: 12,
                                    fontSize: 12,
                                  }}
                                  cursor={{ fill: "rgba(34,211,238,0.06)" }}
                                />
                                <Bar
                                  dataKey="pct"
                                  radius={[8, 8, 0, 0]}
                                  isAnimationActive={false}
                                >
                                  {attendanceData.map((_, i) => (
                                    <Cell key={i} fill={i === 3 ? "#38bdf8" : "#22d3ee"} />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-2xl border border-line/70 bg-ink/50 p-5">
                        <p className="text-sm font-semibold text-paper">Latest activity</p>
                        <ul className="mt-3 space-y-2">
                          {journal.slice(0, 3).map((j) => (
                            <li
                              key={j.id}
                              className="flex items-center justify-between rounded-xl border border-line/60 bg-white/[0.02] px-3.5 py-2.5 text-[12px]"
                            >
                              <span className="flex items-center gap-2.5 text-paper">
                                <CheckCircle2 size={14} className="text-emerald-400" />
                                {j.entry}
                              </span>
                              <span className="font-mono text-mist">
                                PKR {j.amount.toLocaleString("en-US")}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {tab === "students" && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h2 className="text-lg font-bold text-paper">Students</h2>
                          <p className="text-[12px] text-mist">
                            1,248 enrolled · showing {filteredStudents.length} sample records
                          </p>
                        </div>
                        <div className="relative w-full sm:w-64">
                          <Search
                            size={15}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mist"
                          />
                          <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by name or class..."
                            aria-label="Search students"
                            className="w-full rounded-xl border border-line/70 bg-ink/60 py-2.5 pl-9 pr-3 text-[13px] text-paper outline-none placeholder:text-mist/70 focus:border-cyan/60"
                          />
                        </div>
                      </div>
                      <div className="overflow-x-auto rounded-2xl border border-line/70">
                        <table className="w-full min-w-[560px] text-left text-[12px]">
                          <thead className="bg-white/[0.03] text-[10px] uppercase tracking-wider text-mist">
                            <tr>
                              <th className="px-4 py-3 font-medium">Student</th>
                              <th className="px-4 py-3 font-medium">Class</th>
                              <th className="px-4 py-3 font-medium">Roll</th>
                              <th className="px-4 py-3 font-medium">Guardian</th>
                              <th className="px-4 py-3 text-right font-medium">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredStudents.map((s) => (
                              <tr key={s.id} className="border-t border-line/50">
                                <td className="px-4 py-3 text-paper">
                                  <span className="inline-flex items-center gap-2.5">
                                    <span className="grid h-7 w-7 place-items-center rounded-full bg-cyan/15 text-[10px] font-bold text-cyan">
                                      {s.name.split(" ").map((n) => n[0]).join("")}
                                    </span>
                                    {s.name}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-mist">{s.cls}</td>
                                <td className="px-4 py-3 font-mono text-mist">{s.roll}</td>
                                <td className="px-4 py-3 text-mist">{s.guardian}</td>
                                <td className="px-4 py-3 text-right">
                                  <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                                    {s.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                            {filteredStudents.length === 0 && (
                              <tr>
                                <td colSpan={5} className="px-4 py-8 text-center text-mist">
                                  No students match “{query}”.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {tab === "attendance" && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h2 className="text-lg font-bold text-paper">Class 7-B · Attendance</h2>
                          <p className="text-[12px] text-mist">
                            Tuesday · mark each student present or absent
                          </p>
                        </div>
                        <div className="flex items-center gap-3 rounded-2xl border border-line/70 bg-ink/50 px-4 py-2.5">
                          <span className="text-[11px] text-mist">Present</span>
                          <span className="font-mono text-lg font-bold text-cyan">
                            {attendancePct}%
                          </span>
                        </div>
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {roster.map((r) => {
                          const isPresent = present[r.id];
                          return (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() =>
                                setPresent((p) => ({ ...p, [r.id]: !p[r.id] }))
                              }
                              data-cursor="hover"
                              className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors ${
                                isPresent
                                  ? "border-emerald-400/30 bg-emerald-400/[0.06]"
                                  : "border-rose-400/30 bg-rose-400/[0.05]"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/5 text-[10px] font-bold text-paper">
                                  {r.name.split(" ").map((n) => n[0]).join("")}
                                </span>
                                <span>
                                  <span className="block text-[13px] font-medium text-paper">
                                    {r.name}
                                  </span>
                                  <span className="block font-mono text-[11px] text-mist">
                                    Roll {r.roll}
                                  </span>
                                </span>
                              </span>
                              <span
                                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                                  isPresent
                                    ? "bg-emerald-400/15 text-emerald-400"
                                    : "bg-rose-400/15 text-rose-400"
                                }`}
                              >
                                {isPresent ? "Present" : "Absent"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-[11px] text-mist">
                        Click any student to toggle attendance — the percentage updates live.
                      </p>
                    </div>
                  )}

                  {tab === "fees" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <Kpi
                          label="Collected (sample)"
                          value={`PKR ${feeStats.collected.toLocaleString("en-US")}`}
                          hint={`${feeStats.collectedCount} receipts posted`}
                          tone="emerald"
                        />
                        <Kpi
                          label="Outstanding (sample)"
                          value={`PKR ${feeStats.pending.toLocaleString("en-US")}`}
                          hint={`${feeStats.pendingCount} invoices open`}
                          tone="amber"
                        />
                        <Kpi label="Ledger" value="Balanced" hint="Auto-posted on receipt" />
                      </div>
                      <div className="overflow-x-auto rounded-2xl border border-line/70">
                        <table className="w-full min-w-[640px] text-left text-[12px]">
                          <thead className="bg-white/[0.03] text-[10px] uppercase tracking-wider text-mist">
                            <tr>
                              <th className="px-4 py-3 font-medium">Invoice</th>
                              <th className="px-4 py-3 font-medium">Student</th>
                              <th className="px-4 py-3 font-medium">Head</th>
                              <th className="px-4 py-3 text-right font-medium">Amount</th>
                              <th className="px-4 py-3 font-medium">Due</th>
                              <th className="px-4 py-3 text-right font-medium">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {invoices.map((inv) => (
                              <tr key={inv.id} className="border-t border-line/50">
                                <td className="px-4 py-3 font-mono text-mist">{inv.id}</td>
                                <td className="px-4 py-3 text-paper">{inv.student}</td>
                                <td className="px-4 py-3 text-mist">{inv.head}</td>
                                <td className="px-4 py-3 text-right font-mono text-paper">
                                  {inv.amount.toLocaleString("en-US")}
                                </td>
                                <td className="px-4 py-3 text-mist">{inv.due}</td>
                                <td className="px-4 py-3 text-right">
                                  {inv.status === "Paid" ? (
                                    <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-400">
                                      Paid
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => collect(inv.id)}
                                      data-cursor="hover"
                                      className="inline-flex items-center gap-1.5 rounded-full bg-cyan px-3 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:bg-cyan-soft"
                                    >
                                      <Banknote size={12} /> Collect
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-[11px] text-mist">
                        Click “Collect” to simulate a fee desk receipt — it marks the invoice paid
                        and posts to the ledger.
                      </p>
                    </div>
                  )}

                  {tab === "payroll" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <Kpi label="Staff on payroll" value="86" hint="All records complete" />
                        <Kpi
                          label="Net payroll (Nov)"
                          value="PKR 9.42M"
                          hint="FBR tax bands applied"
                        />
                        <Kpi label="Bank details" value="Encrypted" hint="Field-level encryption" />
                      </div>
                      <div className="space-y-2.5 rounded-2xl border border-line/70 bg-ink/50 p-5">
                        <p className="text-sm font-semibold text-paper">Payroll runs</p>
                        {payroll.map((run) => (
                          <div
                            key={run.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line/60 bg-white/[0.02] px-4 py-3"
                          >
                            <div>
                              <p className="text-[13px] font-medium text-paper">{run.month}</p>
                              <p className="font-mono text-[11px] text-mist">
                                {run.id} · {run.staff} staff
                              </p>
                            </div>
                            <div className="flex items-center gap-4">
                              <p className="font-mono text-[13px] text-paper">
                                PKR {run.net.toLocaleString("en-US")}
                              </p>
                              {run.status === "Draft" ? (
                                <button
                                  type="button"
                                  onClick={() => approvePayroll(run.id)}
                                  data-cursor="hover"
                                  className="rounded-full bg-cyan px-3.5 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:bg-cyan-soft"
                                >
                                  Approve run
                                </button>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-400">
                                  <CheckCircle2 size={12} /> {run.status}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                        <p className="pt-1 text-[11px] text-mist">
                          Approve the draft November run to simulate posting salaries to the
                          ledger.
                        </p>
                      </div>
                    </div>
                  )}

                  {tab === "finance" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <Kpi label="Available cash" value="PKR 6.12M" hint="Ledger balanced" tone="emerald" />
                        <Kpi label="Fee receivables" value="PKR 1.15M" hint="Ageing tracked" tone="amber" />
                        <Kpi label="Payables" value="PKR 0.68M" hint="12 vendor bills" tone="amber" />
                      </div>
                      <div className="overflow-x-auto rounded-2xl border border-line/70">
                        <table className="w-full min-w-[620px] text-left text-[12px]">
                          <thead className="bg-white/[0.03] text-[10px] uppercase tracking-wider text-mist">
                            <tr>
                              <th className="px-4 py-3 font-medium">Entry</th>
                              <th className="px-4 py-3 font-medium">Type</th>
                              <th className="px-4 py-3 font-medium">Debit</th>
                              <th className="px-4 py-3 font-medium">Credit</th>
                              <th className="px-4 py-3 text-right font-medium">Amount</th>
                              <th className="px-4 py-3 text-right font-medium">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {journal.map((j) => (
                              <tr key={j.id} className="border-t border-line/50">
                                <td className="px-4 py-3 font-mono text-mist">{j.id}</td>
                                <td className="px-4 py-3 text-paper">{j.entry}</td>
                                <td className="px-4 py-3 text-mist">{j.dr}</td>
                                <td className="px-4 py-3 text-mist">{j.cr}</td>
                                <td className="px-4 py-3 text-right font-mono text-paper">
                                  {j.amount.toLocaleString("en-US")}
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-400">
                                    {j.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-cyan/25 bg-cyan/[0.04] px-4 py-3 text-[12px] text-mist">
                        <span className="inline-flex items-center gap-2 text-paper">
                          <Clock size={14} className="text-cyan" /> Audit trail on
                        </span>
                        <span>Debits equal credits, enforced in the database</span>
                        <span className="ml-auto inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                          <CheckCircle2 size={14} /> Trial balance balanced
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-line/70 bg-surface/50 px-6 py-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-base font-semibold text-paper">
              Want this with your real classes, fees and staff?
            </p>
            <p className="mt-1 text-sm text-mist">
              We configure your identity, classes, users and opening data before day one.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <MagneticButton href="/contact">
              Book a live demo <ArrowRight size={16} />
            </MagneticButton>
            <Link
              href="/features"
              className="inline-flex items-center gap-2 rounded-full border border-line/80 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-cyan/50 hover:text-cyan"
            >
              Explore modules
            </Link>
          </div>
        </div>
      </section>

      <DemoVideo />

      <AnimatePresence>{toast && <Toast text={toast} />}</AnimatePresence>
    </div>
  );
}

function Sparkle() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7L12 2z"
        fill="currentColor"
      />
    </svg>
  );
}
