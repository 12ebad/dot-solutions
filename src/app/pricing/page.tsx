"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Fingerprint } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import PricingCards from "@/components/PricingCards";
import PriceCalculator from "@/components/PriceCalculator";
import MagneticButton from "@/components/MagneticButton";

const faqs = [
  {
    q: "Is there a setup or onboarding fee?",
    a: "No. Onboarding, data import and configuration are included in the monthly subscription. There is no setup fee.",
  },
  {
    q: "What happens if the student count grows?",
    a: "You can move to the next plan at any time. Core covers up to 300 students, Complete up to 800, and groups above 800 receive a custom quote.",
  },
  {
    q: "Can we start with only some modules?",
    a: "Yes. Start with the modules you need and switch on the rest when the school is ready. Every module shares the same students, classes and ledger.",
  },
  {
    q: "Is our school data shared with other schools?",
    a: "No. Each school connects its own Supabase project. There is no shared school database and no cross-school data.",
  },
  {
    q: "Is the biometric device required?",
    a: "No. The subscription works without it. The terminal is an optional one-time hardware add-on at PKR 8,999 per device.",
  },
  {
    q: "Do prices include taxes?",
    a: "Monthly prices are per school and exclude applicable taxes. Your final quote confirms the student band, modules and rollout plan.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className={`glass overflow-hidden rounded-2xl transition-colors ${
              isOpen ? "border-cyan/35" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              data-cursor="hover"
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-[15px] font-semibold text-paper">{f.q}</span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-cyan transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="px-5 pb-5 text-sm leading-relaxed text-mist">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="grid-bg absolute inset-x-0 top-0 h-[480px] opacity-50 [mask-image:linear-gradient(black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-80 w-[min(720px,140vw)] -translate-x-1/2 rounded-full bg-cyan/10 blur-[110px]" />
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10 lg:pt-16">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="A clear price for the whole school."
            description="One monthly subscription for your campus. No setup fee. Choose the plan that matches your student count today, then add modules as the school grows."
          />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <PricingCards />
        <p className="mt-8 text-center text-xs text-mist">
          Monthly prices are per school and exclude applicable taxes. The device is a
          one-time purchase. No setup or onboarding fee.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <PriceCalculator />
        </Reveal>
      </section>

      {/* Device */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cyan/10 text-cyan">
                <Fingerprint size={24} />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan">
                  Hardware add-on
                </p>
                <h3 className="mt-1 text-xl font-bold text-paper">
                  Biometric attendance terminal
                </h3>
                <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-mist">
                  Compact Wi-Fi terminal for staff check-in and check-out with offline
                  queue and heartbeat. Fingerprint templates never leave the device.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
              <span className="font-mono text-2xl font-bold text-paper">PKR 8,999</span>
              <span className="text-xs text-mist">one-time · per device</span>
              <Link
                href="/contact"
                data-cursor="hover"
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:text-cyan-soft"
              >
                Ask about the device <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title="Pricing and plans, answered."
          />
        </Reveal>
        <div className="mt-10">
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 text-center">
        <Reveal>
          <h2 className="text-2xl font-bold text-paper sm:text-3xl">
            Not sure which plan fits your school?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-mist">
            Tell us your student count and the modules you use today. We will confirm
            the right band and rollout plan.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <MagneticButton href="/contact">
              Book a live demo <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="https://wa.me/923192667912" variant="ghost">
              WhatsApp us
            </MagneticButton>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
