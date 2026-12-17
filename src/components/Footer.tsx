import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";

const explore = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/demo", label: "Live Demo" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const modules = [
  { href: "/features#students", label: "Students and academics" },
  { href: "/features#attendance", label: "Attendance" },
  { href: "/features#fees", label: "Fees and receivables" },
  { href: "/features#exams", label: "Exams and results" },
  { href: "/features#payroll", label: "Payroll" },
  { href: "/features#finance", label: "Finance and accounting" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-24 overflow-hidden rounded-t-[36px] border-t border-white/10 bg-navy">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[min(720px,140vw)] -translate-x-1/2 rounded-full bg-cyan/15 blur-[100px]"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              A private school management system for admissions, attendance, fees,
              exams, payroll and accounting. Built and hosted by DOT Solutions in
              Pakistan.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-white/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              All systems operational
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/70 transition-colors hover:text-cyan"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Modules
            </h4>
            <ul className="mt-5 space-y-3">
              {modules.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/70 transition-colors hover:text-cyan"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li>
                <a
                  href="mailto:ebad@talenteddevs.com"
                  className="inline-flex items-center gap-3 transition-colors hover:text-cyan"
                >
                  <Mail size={16} className="text-cyan" />
                  ebad@talenteddevs.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923192667912"
                  className="inline-flex items-center gap-3 transition-colors hover:text-cyan"
                >
                  <Phone size={16} className="text-cyan" />
                  +92 319 2667912
                </a>
              </li>
              <li className="inline-flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-cyan" />
                <span>
                  Karachi, Pakistan
                  <br />
                  <span className="text-xs">Mon–Fri, 10am–5pm PKT</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/70 sm:flex-row">
          <p>© 2026 DOT Solutions. All rights reserved.</p>
          <p>School Management System · Built in Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
