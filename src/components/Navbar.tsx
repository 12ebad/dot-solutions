"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CalendarCheck,
  ChevronDown,
  GraduationCap,
  Menu,
  MessagesSquare,
  MonitorPlay,
  Search,
  Tags,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import Logo from "./Logo";

type MegaKey = "features" | "pricing" | "demo";

const links: { href: string; label: string; mega?: MegaKey }[] = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features", mega: "features" },
  { href: "/pricing", label: "Pricing", mega: "pricing" },
  { href: "/demo", label: "Live Demo", mega: "demo" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const megaMenus: Record<
  MegaKey,
  { icon: LucideIcon; title: string; desc: string; href: string }[]
> = {
  features: [
    {
      icon: GraduationCap,
      title: "Admissions",
      desc: "Enrol students, place classes and keep guardian details in one record.",
      href: "/features#students",
    },
    {
      icon: Wallet,
      title: "Fees",
      desc: "Invoices, receipts, concessions and reminders on a single ledger.",
      href: "/features#fees",
    },
    {
      icon: CalendarCheck,
      title: "Attendance",
      desc: "Daily and biometric attendance with instant parent updates.",
      href: "/features#attendance",
    },
  ],
  pricing: [
    {
      icon: Tags,
      title: "Plans",
      desc: "One monthly price per campus with every core module included.",
      href: "/pricing",
    },
    {
      icon: Calculator,
      title: "Price calculator",
      desc: "Estimate your monthly cost from your current student count.",
      href: "/pricing",
    },
    {
      icon: MessagesSquare,
      title: "Talk to sales",
      desc: "Get a quote for a school group or a custom deployment.",
      href: "/contact",
    },
  ],
  demo: [
    {
      icon: MonitorPlay,
      title: "School console",
      desc: "Explore the admin dashboard with realistic demo data.",
      href: "/demo",
    },
    {
      icon: Users,
      title: "Parent portal",
      desc: "See results, fees and attendance the way parents do.",
      href: "/login",
    },
    {
      icon: CalendarCheck,
      title: "Book a walkthrough",
      desc: "A guided tour built around your school's real fee structure.",
      href: "/contact",
    },
  ],
};

const commands: {
  icon: LucideIcon;
  label: string;
  hint: string;
  keywords: string;
  href: string;
}[] = [
  { icon: GraduationCap, label: "Admissions", hint: "Enrolment and student records", keywords: "admission admissions enrol enroll students", href: "/features#students" },
  { icon: Wallet, label: "Fees", hint: "Invoices, receipts and dues", keywords: "fees fee invoice receipts dues", href: "/features#fees" },
  { icon: CalendarCheck, label: "Attendance", hint: "Daily and biometric attendance", keywords: "attendance present absent biometric", href: "/features#attendance" },
  { icon: GraduationCap, label: "Exams & results", hint: "Exams, marks and report cards", keywords: "exams results marks report", href: "/features#exams" },
  { icon: Calculator, label: "Pricing", hint: "Plans and price calculator", keywords: "pricing price cost plans calculator", href: "/pricing" },
  { icon: MonitorPlay, label: "Live demo", hint: "Try the school console", keywords: "demo live try console", href: "/demo" },
  { icon: MessagesSquare, label: "Book a demo", hint: "Talk to the team", keywords: "demo book contact call", href: "/contact" },
];

function MagneticDemo() {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.16}px, ${y * 0.26}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  };

  return (
    <Link
      ref={ref}
      href="/contact"
      data-cursor="hover"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-flex items-center gap-1.5 rounded-full bg-cyan px-4 py-2 text-[13px] font-semibold text-white transition-transform duration-200 ease-out will-change-transform hover:bg-cyan/90"
    >
      Book a demo
      <ArrowRight size={14} />
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<MegaKey | null>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const closeTimer = useRef<number | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  const activeIndex = links.findIndex((link) =>
    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href),
  );

  const filtered = commands.filter((c) =>
    `${c.label} ${c.keywords}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAiOpen((v) => {
          const next = !v;
          if (next) {
            setQuery("");
            setSelected(0);
          }
          return next;
        });
      }
      if (e.key === "Escape") setAiOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openAi = () => {
    setQuery("");
    setSelected(0);
    setAiOpen(true);
  };

  const closeAi = () => setAiOpen(false);

  const openMega = (key: MegaKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMega(key);
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(null), 140);
  };

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  const runCommand = (href: string) => {
    setAiOpen(false);
    router.push(href);
  };

  return (
    <>
      <header className="fixed inset-x-4 top-4 z-50 mx-auto max-w-6xl">
        <nav
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          className="relative flex items-center justify-between rounded-[20px] border border-white/10 bg-navy/90 px-3 py-2 shadow-[0_14px_38px_-18px_rgba(10,42,74,0.65)] backdrop-blur-xl lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-2"
        >
          <Logo onClick={() => setOpen(false)} />

          <ul className="hidden items-center justify-center gap-0.5 lg:flex">
            {links.map((link, i) => {
              const isActive = i === activeIndex;
              const isMegaOpen = link.mega && mega === link.mega;
              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    data-cursor="hover"
                    aria-expanded={link.mega ? isMegaOpen : undefined}
                    onMouseEnter={() =>
                      link.mega ? openMega(link.mega) : setMega(null)
                    }
                    onFocus={() => (link.mega ? openMega(link.mega) : setMega(null))}
                    className={`flex items-center gap-1 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                      isActive || isMegaOpen
                        ? "text-cyan"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {link.mega && (
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          isMegaOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={openAi}
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70 transition-colors duration-200 hover:text-white"
            >
              <Search size={14} className="text-cyan" />
              <span>Ask DOT AI...</span>
              <kbd className="ml-1 rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white/60">
                ⌘K
              </kbd>
            </button>
            <MagneticDemo />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={openAi}
              aria-label="Ask DOT AI"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white"
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden rounded-b-[20px]"
          >
            <motion.span
              style={{ scaleX: progress }}
              className="block h-full w-full origin-left bg-cyan"
            />
          </span>
        </nav>

        <AnimatePresence>
          {mega && (
            <motion.div
              key={mega}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full mt-3 overflow-hidden rounded-[20px] border border-white/10 bg-navy/95 p-4 shadow-[0_28px_70px_-28px_rgba(10,42,74,0.8)] backdrop-blur-xl"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {megaMenus[mega].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setMega(null)}
                      data-cursor="hover"
                      className="group rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors duration-200 hover:border-cyan/50 hover:bg-cyan/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan/10 text-cyan">
                          <Icon size={18} />
                        </span>
                        <p className="text-sm font-semibold text-white">
                          {item.title}
                        </p>
                      </div>
                      <p className="mt-3 text-[13px] leading-relaxed text-white/60">
                        {item.desc}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-cyan">
                        Try Live
                        <ArrowRight
                          size={13}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -12, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-2 overflow-hidden rounded-[20px] border border-white/10 bg-navy/95 shadow-[0_24px_60px_-28px_rgba(10,42,74,0.8)] backdrop-blur-xl lg:hidden"
            >
              <ul className="flex flex-col gap-1 p-3">
                {links.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                          active
                            ? "bg-cyan/15 text-cyan"
                            : "text-white/80 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
                <li className="mt-1 flex gap-2 px-1 pb-1">
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        openAi();
                      }}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-white"
                    >
                    <Search size={15} className="text-cyan" /> Ask AI
                  </button>
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cyan px-4 py-3 text-sm font-semibold text-white"
                  >
                    Book a demo <ArrowRight size={14} />
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {aiOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-28"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              aria-label="Close AI search"
              onClick={closeAi}
              className="absolute inset-0 cursor-default bg-navy/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-navy shadow-[0_30px_90px_-30px_rgba(10,42,74,0.9)]"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <Search size={18} className="text-cyan" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelected(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setSelected((s) => Math.min(s + 1, filtered.length - 1));
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setSelected((s) => Math.max(s - 1, 0));
                    } else if (e.key === "Enter" && filtered[selected]) {
                      e.preventDefault();
                      runCommand(filtered[selected].href);
                    }
                  }}
                  placeholder="Ask DOT AI... try fees, attendance, admission, demo"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
                <kbd className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white/50">
                  esc
                </kbd>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="px-3 py-6 text-center text-sm text-white/50">
                    No matches. Try fees, attendance, admission or demo.
                  </p>
                ) : (
                  filtered.map((c, idx) => {
                    const Icon = c.icon;
                    const isSel = idx === selected;
                    return (
                      <button
                        key={c.label}
                        type="button"
                        onMouseEnter={() => setSelected(idx)}
                        onClick={() => runCommand(c.href)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ${
                          isSel ? "bg-cyan/15" : "hover:bg-white/5"
                        }`}
                      >
                        <Icon
                          size={16}
                          className={isSel ? "text-cyan" : "text-white/50"}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-white">
                            {c.label}
                          </span>
                          <span className="block truncate text-[11px] text-white/50">
                            {c.hint}
                          </span>
                        </span>
                        <ArrowUpRight size={14} className="text-white/40" />
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-[10px] text-white/40">
                <span>↑↓ navigate · ↵ open · esc close</span>
                <span>DOT AI</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
