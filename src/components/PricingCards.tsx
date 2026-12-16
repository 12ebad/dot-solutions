"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { plans } from "@/lib/data";
import TiltCard from "./TiltCard";

export default function PricingCards() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {plans.map((plan, i) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={plan.highlighted ? "lg:-mt-4" : ""}
        >
          <TiltCard
            intensity={6}
            className={`h-full rounded-[28px] transition-shadow duration-300 hover:shadow-lift ${
              plan.highlighted
                ? "bg-gradient-to-b from-cyan via-cyan/30 to-surface p-[1.5px] shadow-glow"
                : "border border-line/40 bg-white shadow-card"
            }`}
          >
            <div
              className={`relative flex h-full flex-col rounded-[27px] p-7 ${
                plan.highlighted ? "bg-gradient-to-b from-white to-surface/70" : "bg-white"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-cyan px-3 py-1 text-[11px] font-semibold text-navy shadow-glow-sm">
                  <Sparkles size={12} /> Most schools choose this
                </span>
              )}

              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-paper">{plan.name}</h3>
                <span className="rounded-full border border-line/80 px-2.5 py-1 text-[11px] text-mist">
                  {plan.band}
                </span>
              </div>

              <div className="mt-5 flex items-end gap-2">
                {plan.price ? (
                  <>
                    <span className="text-sm text-mist">From PKR</span>
                    <span className="font-mono text-4xl font-bold tracking-tight text-paper">
                      {plan.price.toLocaleString("en-US")}
                    </span>
                    <span className="pb-1 text-sm text-mist">{plan.period}</span>
                  </>
                ) : (
                  <>
                    <span className="pb-1 text-sm text-mist">Quoted for</span>
                    <span className="text-3xl font-bold tracking-tight text-paper">
                      Your group
                    </span>
                  </>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-mist">{plan.summary}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[13px] text-paper/90">
                    <Check
                      size={16}
                      className={`mt-0.5 shrink-0 ${plan.highlighted ? "text-cyan" : "text-cyan"}`}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                data-cursor="hover"
                className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-cyan text-navy shadow-glow hover:bg-cyan-soft"
                    : "border border-line/80 text-paper hover:border-cyan/60 hover:text-cyan"
                }`}
              >
                {plan.cta}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  );
}
