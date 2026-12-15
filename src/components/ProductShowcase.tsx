"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  CircleDollarSign,
  Landmark,
  LayoutDashboard,
  Wallet,
} from "lucide-react";

const tabs = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "fees", label: "Fees", icon: CircleDollarSign },
  { id: "finance", label: "Finance", icon: Landmark },
  { id: "payroll", label: "Payroll", icon: Wallet },
] as const;

type TabId = (typeof tabs)[number]["id"];

const attendance = [
  { day: "Mon", value: 94 },
  { day: "Tue", value: 91 },
  { day: "Wed", value: 96 },
  { day: "Thu", value: 89 },
  { day: "Fri", value: 93 },
];

const ageing = [
  { label: "0–30 days", value: 72, tone: "bg-cyan" },
  { label: "31–60 days", value: 48, tone: "bg-sky-500" },
  { label: "61–90 days", value: 26, tone: "bg-amber-400" },
  { label: "90+ days", value: 12, tone: "bg-rose-400" },
];

const journal = [
  { entry: "Fee receipt", account: "Cash", status: "Posted" },
  { entry: "Payroll run", account: "Salaries", status: "Posted" },
  { entry: "Vendor bill", account: "Expense", status: "Posted" },
  { entry: "Bank transfer", account: "Bank", status: "Posted" },
];

const payrollRuns = [
  { month: "November 2026", staff: 86, net: "PKR 9.42M", status: "Approved" },
  { month: "October 2026", staff: 85, net: "PKR 9.18M", status: "Paid" },
  { month: "September 2026", staff: 84, net: "PKR 9.05M", status: "Paid" },
];

function Kpi({
  label,
  value,
  delta,
  positive = true,
}: {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-line/70 bg-ink/50 p-4">
      <p className="text-[11px] uppercase tracking-wider text-mist">{label}</p>
      <p className="mt-1.5 font-mono text-xl font-semibold text-paper">{value}</p>
      <p
        className={`mt-1 text-[11px] font-medium ${
          positive ? "text-emerald-400" : "text-amber-400"
        }`}
      >
        {delta}
      </p>
    </div>
  );
}

function DashboardView() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Students" value="1,248" delta="+34 this session" />
        <Kpi label="Teachers" value="86" delta="2 on leave today" positive={false} />
        <Kpi label="Classes" value="42" delta="All sections active" />
        <Kpi label="Collected" value="PKR 4.8M" delta="+8.2% vs last month" />
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-paper">Attendance this week</p>
            <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
              Avg 92.6%
            </span>
          </div>
          <div className="mt-6 flex h-40 items-end gap-4">
            {attendance.map((a) => (
              <div key={a.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="relative flex h-32 w-full items-end overflow-hidden rounded-xl bg-white/5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${a.value}%` }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full rounded-xl bg-gradient-to-t from-cyan/40 to-cyan"
                  />
                  <span className="absolute inset-x-0 top-2 text-center font-mono text-[10px] text-paper">
                    {a.value}%
                  </span>
                </div>
                <span className="text-[11px] text-mist">{a.day}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-2">
          <p className="text-sm font-semibold text-paper">Batch strength</p>
          <ul className="mt-4 space-y-3">
            {[
              { name: "Class 6 – A", pct: 92 },
              { name: "Class 7 – B", pct: 86 },
              { name: "Class 9 – A", pct: 78 },
              { name: "Class 10 – B", pct: 70 },
            ].map((b) => (
              <li key={b.name}>
                <div className="flex justify-between text-[12px]">
                  <span className="text-mist">{b.name}</span>
                  <span className="font-mono text-paper">{b.pct}%</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-navy to-cyan"
                    style={{ width: `${b.pct}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function FeesView() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Kpi label="Collected" value="PKR 4.82M" delta="82% of invoiced" />
        <Kpi label="Pending" value="PKR 0.94M" delta="142 invoices open" positive={false} />
        <Kpi label="Overdue" value="PKR 0.21M" delta="38 reminders sent" positive={false} />
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-3">
          <p className="text-sm font-semibold text-paper">Receivables ageing</p>
          <ul className="mt-5 space-y-4">
            {ageing.map((row) => (
              <li key={row.label}>
                <div className="flex justify-between text-[12px]">
                  <span className="text-mist">{row.label}</span>
                  <span className="font-mono text-paper">PKR {(row.value / 10).toFixed(1)}M</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${row.value}%` }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className={`h-full rounded-full ${row.tone}`}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-2">
          <p className="text-sm font-semibold text-paper">Recent receipts</p>
          <ul className="mt-4 space-y-3">
            {[
              { name: "Ayesha Khan", cls: "7-B", amt: "18,500", paid: true },
              { name: "Hamza Ali", cls: "9-A", amt: "21,000", paid: true },
              { name: "Zara Ahmed", cls: "6-A", amt: "15,000", paid: true },
              { name: "Bilal Raza", cls: "10-B", amt: "24,500", paid: false },
            ].map((r) => (
              <li
                key={r.name}
                className="flex items-center justify-between rounded-xl border border-line/60 bg-white/[0.02] px-3 py-2.5"
              >
                <div>
                  <p className="text-[13px] font-medium text-paper">{r.name}</p>
                  <p className="text-[11px] text-mist">Class {r.cls}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[12px] text-paper">PKR {r.amt}</p>
                  <p
                    className={`text-[10px] font-medium ${
                      r.paid ? "text-emerald-400" : "text-amber-400"
                    }`}
                  >
                    {r.paid ? "Paid at desk" : "Pending"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function FinanceView() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Kpi label="Available cash" value="PKR 6.12M" delta="Ledger balanced" />
        <Kpi label="Fee receivables" value="PKR 1.15M" delta="Ageing tracked" positive={false} />
        <Kpi label="Payables" value="PKR 0.68M" delta="12 vendor bills" positive={false} />
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-paper">Journal entries</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
              <CheckCircle2 size={12} /> Balanced
            </span>
          </div>
          <div className="mt-4 overflow-hidden rounded-xl border border-line/60">
            <table className="w-full text-left text-[12px]">
              <thead className="bg-white/[0.03] text-[10px] uppercase tracking-wider text-mist">
                <tr>
                  <th className="px-3 py-2 font-medium">Entry</th>
                  <th className="px-3 py-2 font-medium">Account</th>
                  <th className="px-3 py-2 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {journal.map((j) => (
                  <tr key={j.entry} className="border-t border-line/50">
                    <td className="px-3 py-2.5 text-paper">{j.entry}</td>
                    <td className="px-3 py-2.5 text-mist">{j.account}</td>
                    <td className="px-3 py-2.5 text-right">
                      <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                        {j.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-2">
          <p className="text-sm font-semibold text-paper">Fee collection by period</p>
          <div className="mt-5 space-y-4">
            {[
              { label: "Jul", pct: 58 },
              { label: "Aug", pct: 74 },
              { label: "Sep", pct: 66 },
              { label: "Oct", pct: 88 },
              { label: "Nov", pct: 96 },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex justify-between text-[11px] text-mist">
                  <span>{m.label}</span>
                  <span className="font-mono text-paper">{m.pct}%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${m.pct}%` }}
                    transition={{ duration: 0.6 }}
                    className="h-full rounded-full bg-cyan"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PayrollView() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Kpi label="Staff on payroll" value="86" delta="All records complete" />
        <Kpi label="Net payroll" value="PKR 9.42M" delta="FBR bands applied" />
        <Kpi label="Bank details" value="Encrypted" delta="Field-level encryption" />
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="space-y-2.5 rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-2">
          <p className="mb-1 text-sm font-semibold text-paper">Readiness checks</p>
          {[
            "Salary structures approved",
            "Attendance deductions synced",
            "Loans & reimbursements posted",
            "Tax bands calculated",
          ].map((c) => (
            <div
              key={c}
              className="flex items-center gap-2.5 rounded-xl border border-line/60 bg-white/[0.02] px-3 py-2.5 text-[12px] text-paper"
            >
              <CheckCircle2 size={15} className="shrink-0 text-emerald-400" />
              {c}
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-line/70 bg-ink/50 p-5 lg:col-span-3">
          <p className="text-sm font-semibold text-paper">Recent payroll runs</p>
          <div className="mt-4 space-y-3">
            {payrollRuns.map((r) => (
              <div
                key={r.month}
                className="flex items-center justify-between rounded-xl border border-line/60 bg-white/[0.02] px-4 py-3"
              >
                <div>
                  <p className="text-[13px] font-medium text-paper">{r.month}</p>
                  <p className="text-[11px] text-mist">{r.staff} staff</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[12px] text-paper">{r.net}</p>
                  <p className="text-[10px] font-medium text-emerald-400">{r.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const [active, setActive] = useState<TabId>("dashboard");

  return (
    <div className="glass relative overflow-hidden rounded-[28px] p-4 shadow-[0_24px_90px_rgba(2,6,23,0.6)] sm:p-6">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan/10 blur-3xl"
      />
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="rounded-full border border-line/70 bg-ink/60 px-3 py-1 font-mono text-[11px] text-mist">
            app.northfield.school
          </span>
          <span className="hidden rounded-full bg-cyan/10 px-2.5 py-1 text-[10px] font-medium text-cyan sm:inline-flex">
            Live demo data
          </span>
        </div>
        <div className="flex flex-wrap gap-1 rounded-xl border border-line/70 bg-ink/50 p-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                data-cursor="hover"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-medium transition-colors ${
                  isActive ? "bg-cyan text-ink" : "text-mist hover:text-paper"
                }`}
              >
                <Icon size={14} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {active === "dashboard" && <DashboardView />}
          {active === "fees" && <FeesView />}
          {active === "finance" && <FinanceView />}
          {active === "payroll" && <PayrollView />}
        </motion.div>
      </AnimatePresence>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-mist">
        <span className="inline-flex items-center gap-1.5">
          <ArrowUpRight size={13} className="text-cyan" />
          Actual product screens · demo school data
        </span>
        <span>Sample school: Northfield School</span>
      </div>
    </div>
  );
}
