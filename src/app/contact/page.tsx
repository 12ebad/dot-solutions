"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { contact } from "@/lib/data";

const Globe3D = dynamic(() => import("@/components/Globe3D"), { ssr: false });

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  school: z.string().min(2, "Please enter your school name"),
  email: z.string().email("Please enter a valid email"),
  phone: z
    .string()
    .min(7, "Please enter a contact number")
    .regex(/^[+0-9\s()-]+$/, "Use digits, spaces, + or - only"),
  students: z.enum(["under-300", "300-800", "800-plus"]),
  message: z.string().min(10, "Tell us a little about your school (10+ characters)"),
});

type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState<FormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { students: "under-300" },
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 500));
    const body = [
      `Name: ${data.name}`,
      `School: ${data.school}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Students: ${data.students}`,
      "",
      data.message,
    ].join("\n");
    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Demo request — ${data.school}`,
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(data);
    window.open(mailto, "_self");
  };

  const whatsappText = submitted
    ? encodeURIComponent(
        `Assalam o Alaikum, I'm ${submitted.name} from ${submitted.school}. I'd like to book a DOT Solutions demo.`,
      )
    : "";

  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="grid-bg absolute inset-x-0 top-0 h-[480px] opacity-50 [mask-image:linear-gradient(black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-80 w-[min(720px,140vw)] -translate-x-1/2 rounded-full bg-cyan/10 blur-[110px]" />
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10 lg:pt-16">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="See it with your school."
            description="Bring a real fee structure, timetable or report and we will follow it in a live walkthrough. We usually reply within one working day."
          />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div className="glass relative overflow-hidden rounded-[32px] p-5 sm:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan/10 blur-3xl"
              />
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative"
                  >
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-cyan/15 text-cyan">
                      <CheckCircle2 size={28} />
                    </div>
                    <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-paper">
                      Thanks, {submitted.name.split(" ")[0]}!
                    </h2>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
                      Your email app should have opened with the demo request for{" "}
                      <span className="text-paper">{submitted.school}</span> ready to
                      send. If it did not open, use one of the buttons below.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <a
                        href={`mailto:${contact.email}?subject=${encodeURIComponent(
                          `Demo request — ${submitted.school}`,
                        )}`}
                        className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-navy shadow-glow transition-colors hover:bg-cyan-soft"
                      >
                        <Mail size={16} /> Email us
                      </a>
                      <a
                        href={`https://wa.me/${contact.whatsapp}?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line/80 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-cyan/50 hover:text-cyan"
                      >
                        <MessageCircle size={16} /> WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(null);
                          reset();
                        }}
                        className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-mist transition-colors hover:text-paper"
                      >
                        Send another request
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="relative space-y-5"
                    noValidate
                  >
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">
                        <Sparkles size={13} /> Book a live demo
                      </span>
                      <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-paper">
                        Tell us about your school
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-1.5 block text-[13px] font-medium text-paper">
                          Your name
                        </label>
                        <input
                          id="name"
                          {...register("name")}
                          placeholder="e.g. Ahmed Khan"
                          className={`w-full rounded-xl border bg-ink/60 px-4 py-3 text-sm text-paper outline-none transition-colors placeholder:text-mist/60 focus:border-cyan/70 ${
                            errors.name ? "border-cyan/70" : "border-line/80"
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-cyan">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="school" className="mb-1.5 block text-[13px] font-medium text-paper">
                          School name
                        </label>
                        <input
                          id="school"
                          {...register("school")}
                          placeholder="e.g. Northfield School"
                          className={`w-full rounded-xl border bg-ink/60 px-4 py-3 text-sm text-paper outline-none transition-colors placeholder:text-mist/60 focus:border-cyan/70 ${
                            errors.school ? "border-cyan/70" : "border-line/80"
                          }`}
                        />
                        {errors.school && (
                          <p className="mt-1.5 text-xs text-cyan">{errors.school.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-paper">
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          {...register("email")}
                          placeholder="you@school.edu.pk"
                          className={`w-full rounded-xl border bg-ink/60 px-4 py-3 text-sm text-paper outline-none transition-colors placeholder:text-mist/60 focus:border-cyan/70 ${
                            errors.email ? "border-cyan/70" : "border-line/80"
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-cyan">{errors.email.message}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="phone" className="mb-1.5 block text-[13px] font-medium text-paper">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="phone"
                          {...register("phone")}
                          placeholder="+92 300 0000000"
                          className={`w-full rounded-xl border bg-ink/60 px-4 py-3 text-sm text-paper outline-none transition-colors placeholder:text-mist/60 focus:border-cyan/70 ${
                            errors.phone ? "border-cyan/70" : "border-line/80"
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-cyan">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="students" className="mb-1.5 block text-[13px] font-medium text-paper">
                        Students on campus
                      </label>
                      <select
                        id="students"
                        {...register("students")}
                        className="w-full rounded-xl border border-line/80 bg-ink/60 px-4 py-3 text-sm text-paper outline-none transition-colors focus:border-cyan/70"
                      >
                        <option value="under-300">Up to 300 students</option>
                        <option value="300-800">300 to 800 students</option>
                        <option value="800-plus">800+ students or multiple campuses</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-1.5 block text-[13px] font-medium text-paper">
                        What would you like to see?
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        {...register("message")}
                        placeholder="Tell us about the modules you use today, your fee structure, or anything you want to cover in the demo."
                        className={`w-full resize-y rounded-xl border bg-ink/60 px-4 py-3 text-sm text-paper outline-none transition-colors placeholder:text-mist/60 focus:border-cyan/70 ${
                          errors.message ? "border-cyan/70" : "border-line/80"
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-cyan">{errors.message.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      data-cursor="hover"
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-7 py-3.5 text-sm font-semibold text-navy shadow-glow transition-all hover:bg-cyan-soft hover:shadow-[0_0_55px_rgba(27,160,176,0.45)] disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        "Preparing request..."
                      ) : (
                        <>
                          Request demo
                          <Send
                            size={15}
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        </>
                      )}
                    </button>
                    <p className="text-xs text-mist">
                      Prefer WhatsApp?{" "}
                      <a
                        href={`https://wa.me/${contact.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan hover:underline"
                      >
                        Message us directly
                      </a>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Contact info */}
          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: contact.email,
                  href: `mailto:${contact.email}`,
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: contact.phone,
                  href: `tel:${contact.phoneHref}`,
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp",
                  value: "Chat with us",
                  href: `https://wa.me/${contact.whatsapp}`,
                },
              ].map((c) => {
                const Icon = c.icon;
                const external = c.href.startsWith("http");
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="glass group flex items-center gap-3 rounded-3xl p-4 transition-colors hover:border-cyan/40 sm:gap-4 sm:p-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cyan/10 text-cyan transition-transform group-hover:scale-110">
                      <Icon size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] uppercase tracking-wider text-mist">
                        {c.label}
                      </span>
                      <span className="block break-words text-sm font-semibold text-paper group-hover:text-cyan">
                        {c.value}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      className="ml-auto shrink-0 text-mist transition-transform group-hover:translate-x-1 group-hover:text-cyan"
                    />
                  </a>
                );
              })}

              <div className="glass relative flex-1 overflow-hidden rounded-3xl p-5 sm:p-6">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-cyan/15 blur-3xl"
                />
                <div className="relative">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-cyan">
                    <MapPin size={14} /> Office
                  </div>
                  <p className="mt-3 text-lg font-bold text-paper">{contact.location}</p>
                  <div className="mt-2 flex items-center gap-2 text-sm text-mist">
                    <Clock size={14} className="text-cyan" />
                    {contact.hours}
                  </div>

                  <div className="relative mt-6 h-56 overflow-hidden rounded-2xl border border-line/70 bg-ink/60 sm:h-64">
                    <div className="grid-bg absolute inset-0 opacity-40" aria-hidden />
                    <div className="absolute inset-0">
                      <Globe3D />
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-ink/95 via-ink/50 to-transparent p-4">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-mist">
                          Located in
                        </p>
                        <p className="text-[13px] font-bold text-paper">
                          Karachi, Sindh · 24.8607° N, 67.0011° E
                        </p>
                      </div>
                      <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-cyan/10 px-2.5 py-1 text-[10px] font-medium text-cyan sm:inline-flex">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
                        Live 3D globe
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-[13px] leading-relaxed text-mist">
                    We work with schools across Pakistan — on-site visits in Karachi
                    and online walkthroughs everywhere else.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
