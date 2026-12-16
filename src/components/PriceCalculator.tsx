"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, Fingerprint } from "lucide-react";

function formatPKR(n: number) {
  return `PKR ${n.toLocaleString("en-US")}`;
}

export default function PriceCalculator() {
  const [students, setStudents] = useState(240);
  const [device, setDevice] = useState(false);

  const result = useMemo(() => {
    if (students <= 300) {
      return { plan: "Core", price: 15000, custom: false };
    }
    if (students <= 800) {
      return { plan: "Complete", price: 25000, custom: false };
    }
    return { plan: "Group", price: 0, custom: true };
  }, [students]);

  const oneTime = device ? 8999 : 0;

  return (
    <div className="glass relative overflow-hidden rounded-[32px] p-5 sm:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan/10 blur-3xl"
      />
      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">
            <Calculator size={13} /> Price calculator
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-paper sm:text-3xl">
            Estimate your monthly plan
          </h2>
          <p className="mt-2 text-sm text-mist">
            Move the slider to match your student count. Your plan updates live.
          </p>

          <div className="mt-8">
            <div className="flex items-end justify-between">
              <label
                htmlFor="students"
                className="text-sm font-medium text-paper"
              >
                Students on campus
              </label>
              <span className="font-mono text-2xl font-bold text-cyan">
                {students.toLocaleString("en-US")}
                {students >= 1500 ? "+" : ""}
              </span>
            </div>
            <input
              id="students"
              type="range"
              min={50}
              max={1500}
              step={10}
              value={students}
              onChange={(e) => setStudents(Number(e.target.value))}
              className="mt-4 w-full accent-cyan"
              data-cursor="hover"
            />
            <div className="mt-2 flex justify-between font-mono text-[11px] text-mist">
              <span>50</span>
              <span>300</span>
              <span>800</span>
              <span>1500+</span>
            </div>
          </div>

          <label
            className="mt-7 flex cursor-pointer items-center justify-between rounded-2xl border border-line/70 bg-ink/40 px-4 py-3.5"
            data-cursor="hover"
          >
            <span className="flex items-center gap-3 text-sm text-paper">
              <Fingerprint size={18} className="text-cyan" />
              Add biometric attendance terminal
            </span>
            <input
              type="checkbox"
              checked={device}
              onChange={(e) => setDevice(e.target.checked)}
              className="h-5 w-5 accent-cyan"
            />
          </label>
          <p className="mt-2 text-xs text-mist">
            Optional one-time device purchase · PKR 8,999. The subscription works
            without it.
          </p>
        </div>

        <div className="flex flex-col justify-center rounded-3xl border border-cyan/25 bg-gradient-to-b from-cyan/[0.08] to-transparent p-5 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-mist">
            Recommended plan
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2 sm:gap-3">
            <motion.h3
              key={result.plan}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-extrabold tracking-tight text-paper"
            >
              {result.plan}
            </motion.h3>
            <span className="rounded-full border border-line/80 px-2.5 py-1 text-[11px] text-mist">
              {result.custom
                ? "800+ students or multiple campuses"
                : result.plan === "Core"
                  ? "Up to 300 students"
                  : "Up to 800 students"}
            </span>
          </div>

          <div className="mt-6">
            {result.custom ? (
              <p className="text-2xl font-bold text-paper">
                Custom quote{" "}
                <span className="block text-sm font-normal text-mist">
                  multiple campuses · staged rollout · custom migration
                </span>
              </p>
            ) : (
              <div className="flex flex-wrap items-end gap-x-2 gap-y-1">
                <motion.span
                  key={result.price}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-3xl font-bold tracking-tight text-cyan sm:text-4xl"
                >
                  {formatPKR(result.price)}
                </motion.span>
                <span className="pb-1 text-sm text-mist">/ month</span>
              </div>
            )}
            {oneTime > 0 && (
              <p className="mt-2 text-sm text-mist">
                + {formatPKR(oneTime)} one-time device purchase
              </p>
            )}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-mist">
            Monthly prices are per school and exclude applicable taxes. No setup or
            onboarding fee. Your final quote confirms the student band, modules and
            rollout plan.
          </p>

          <Link
            href="/contact"
            data-cursor="hover"
            className="group mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-6 py-3 text-sm font-semibold text-navy shadow-glow transition-colors hover:bg-cyan-soft"
          >
            {result.custom ? "Talk to us" : "Book a demo"}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
