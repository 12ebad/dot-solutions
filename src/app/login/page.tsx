"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  LayoutGrid,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import ParticleField from "@/components/ParticleField";

const roles = [
  { id: "admin", label: "Admin", icon: ShieldCheck },
  { id: "teacher", label: "Teacher", icon: LayoutGrid },
  { id: "parent", label: "Parent", icon: UserRound },
] as const;

type RoleId = (typeof roles)[number]["id"];

export default function LoginPage() {
  const [role, setRole] = useState<RoleId>("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 900);
  };

  const fillDemo = () => {
    setEmail("admin@northfield.school");
    setPassword("demo1234");
    setError("");
  };

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
        <div className="absolute left-1/2 top-10 h-80 w-[min(720px,140vw)] -translate-x-1/2 rounded-full bg-cyan/10 blur-[110px]" />
        <ParticleField className="opacity-60" />
      </div>

      <section className="mx-auto grid grid-cols-1 max-w-6xl items-center gap-10 px-6 py-10 lg:grid-cols-2 lg:py-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">
            <Sparkles size={13} /> School console
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-paper sm:text-5xl">
            Welcome back to <span className="text-gradient">your school.</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-mist">
            Sign in to the DOT School Console. Admin, finance, teachers, students and
            parents each get the view they need — and nothing more.
          </p>

          <div className="mt-8 space-y-3">
            {[
              { icon: GraduationCap, text: "Students, fees, exams and attendance in one place" },
              { icon: Lock, text: "Your school's own isolated database" },
              { icon: ShieldCheck, text: "Role-based access with a full audit trail" },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.text} className="flex items-center gap-3 text-sm text-paper/90">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">
                    <Icon size={17} />
                  </span>
                  {f.text}
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              href="/demo"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-cyan-soft"
            >
              Or explore the interactive demo without signing in
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass relative overflow-hidden rounded-[32px] p-7 shadow-[0_28px_100px_rgba(10,42,74,0.65)] sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan/15 blur-3xl"
            />

            {done ? (
              <div className="relative text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-cyan/15 text-cyan">
                  <ShieldCheck size={32} />
                </div>
                <h2 className="mt-5 text-2xl font-extrabold text-paper">
                  Signed in — demo mode
                </h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-mist">
                  You are viewing the front-end demo as{" "}
                  <span className="capitalize text-cyan">{role}</span>. In production
                  this connects to Supabase Auth and loads your school&apos;s own
                  database.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/demo"
                    className="inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3 text-sm font-semibold text-navy shadow-glow transition-colors hover:bg-cyan-soft"
                  >
                    Open the demo console <ArrowRight size={15} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setDone(false);
                      setPassword("");
                    }}
                    className="rounded-full border border-line/80 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-cyan/50 hover:text-cyan"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="relative" noValidate>
                <h2 className="text-xl font-bold text-paper">Sign in to your console</h2>
                <p className="mt-1 text-[13px] text-mist">
                  Choose your role and enter your school account.
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-line/70 bg-ink/50 p-1.5">
                  {roles.map((r) => {
                    const Icon = r.icon;
                    const active = role === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRole(r.id)}
                        data-cursor="hover"
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors ${
                          active
                            ? "bg-cyan text-navy"
                            : "text-mist hover:text-paper"
                        }`}
                      >
                        <Icon size={15} />
                        {r.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="login-email" className="mb-1.5 block text-[13px] font-medium text-paper">
                      Email
                    </label>
                    <div className="relative">
                      <Mail
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mist"
                      />
                      <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@school.edu.pk"
                        className="w-full rounded-xl border border-line/80 bg-ink/60 py-3 pl-10 pr-4 text-sm text-paper outline-none transition-colors placeholder:text-mist/60 focus:border-cyan/70"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="login-password" className="mb-1.5 block text-[13px] font-medium text-paper">
                      Password
                    </label>
                    <div className="relative">
                      <Lock
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mist"
                      />
                      <input
                        id="login-password"
                        type={show ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full rounded-xl border border-line/80 bg-ink/60 py-3 pl-10 pr-11 text-sm text-paper outline-none transition-colors placeholder:text-mist/60 focus:border-cyan/70"
                      />
                      <button
                        type="button"
                        onClick={() => setShow((v) => !v)}
                        aria-label={show ? "Hide password" : "Show password"}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-mist transition-colors hover:text-paper"
                      >
                        {show ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                </div>

                {error && (
                  <p className="mt-4 rounded-xl border border-cyan/30 bg-cyan/10 px-3.5 py-2.5 text-[12px] text-cyan">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  data-cursor="hover"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan px-6 py-3.5 text-sm font-semibold text-navy shadow-glow transition-all hover:bg-cyan-soft disabled:opacity-60"
                >
                  {loading ? (
                    "Signing in..."
                  ) : (
                    <>
                      Sign in as {roles.find((r) => r.id === role)?.label}
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={fillDemo}
                  className="mt-3 w-full rounded-full border border-line/80 px-6 py-3 text-[13px] font-medium text-mist transition-colors hover:border-cyan/50 hover:text-cyan"
                >
                  Fill demo credentials
                </button>

                <p className="mt-5 text-center text-[11px] leading-relaxed text-mist">
                  Front-end demo — no real credentials are stored or sent. Production
                  sign-in uses Supabase Auth.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
