"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";

type Msg = { role: "assistant" | "user"; text: string };

const quickPrompts = [
  "What is DOT Solutions?",
  "Show me pricing",
  "What modules do you have?",
  "Book a demo",
];

const knowledge: { match: RegExp; reply: string }[] = [
  {
    match: /\b(price|pricing|cost|plan|fee|charge|kitna|rate|monthly)\b/i,
    reply:
      "Our plans start at PKR 15,000/month (Core, up to 300 students) and PKR 25,000/month (Complete, up to 800 students). Groups and multi-campus schools get a custom quote. There is no setup or onboarding fee. Want me to point you to the Pricing page?",
  },
  {
    match: /\b(demo|book|trial|show|meeting|call|visit)\b/i,
    reply:
      "You can book a live demo on the Contact page, call +92 319 2667912 (Mon–Fri, 10am–5pm PKT), or email ebad@talenteddevs.com. We'll walk through your real fee structure, timetable or reports.",
  },
  {
    match: /\b(module|feature|what can|kya|function|include)\b/i,
    reply:
      "DOT Solutions covers 9 modules: Students & Academics, Attendance, Fees & Receivables, Exams & Results, Payroll, Finance & Accounting, Portals (Student/Teacher/Parent), Reporting, and Branding & Deployment.",
  },
  {
    match: /\b(fee|fees|receipt|invoice|challan|payment)\b/i,
    reply:
      "The Fees module handles fee structures by class and head, invoices, partial payments, concessions, refunds, ageing, reminders and collection reports. Every receipt posts automatically to the double-entry ledger.",
  },
  {
    match: /\b(attendance|biometric|fingerprint|device|hazri)\b/i,
    reply:
      "Attendance supports daily student and teacher marking, an optional Wi-Fi biometric terminal (PKR 8,999 one-time), offline queuing and full attendance logs. Fingerprints stay on the device; only a hashed reference reaches the system.",
  },
  {
    match: /\b(payroll|salary|salaries|tankhwah|tax|payslip)\b/i,
    reply:
      "Payroll covers salary structures, monthly runs, approvals, payslips, FBR tax bands, loans, reimbursements and encrypted bank details.",
  },
  {
    match: /\b(finance|account|ledger|ledger|balance|budget|audit|payable)\b/i,
    reply:
      "Finance is a real double-entry system: chart of accounts, general ledger, cash & banking, procurement & payables, budgets, financial statements, monthly close and an audit pack. Debits always equal credits.",
  },
  {
    match: /\b(security|safe|data|database|supabase|privacy|password|backup)\b/i,
    reply:
      "Every school gets its own Supabase database — no shared data. Role-based access, encrypted payroll fields, row-level security, audit logs and closed accounting periods keep records safe.",
  },
  {
    match: /\b(price|pricing|plans?)\b/i,
    reply:
      "Core is PKR 15,000/month (up to 300 students). Complete is PKR 25,000/month (up to 800 students, includes payroll & finance). Group is custom-quoted. No setup fee.",
  },
  {
    match: /\b(contact|email|phone|number|whatsapp|address|location|karachi)\b/i,
    reply:
      "Reach us at ebad@talenteddevs.com or +92 319 2667912, Monday to Friday 10am–5pm PKT. We're based in Karachi, Pakistan.",
  },
  {
    match: /\b(what is|about|dot|school management|who)\b/i,
    reply:
      "DOT Solutions is a private, cloud-hosted school management system built in Pakistan. It connects admissions, attendance, fees, exams, payroll and accounting in one place, with your own school branding and database.",
  },
  {
    match: /\b(hello|hi|hey|salam|assalam|aoa)\b/i,
    reply:
      "Assalam o Alaikum! I'm DOT Assistant. Ask me about modules, pricing, security, or booking a demo.",
  },
];

function replyFor(input: string): string {
  for (const item of knowledge) {
    if (item.match.test(input)) return item.reply;
  }
  return "I can help with DOT Solutions modules, pricing, security, payroll, attendance and booking a demo. Try one of the quick questions below, or contact us at +92 319 2667912.";
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Assalam o Alaikum! I'm DOT Assistant. Ask me anything about the school management system, pricing or booking a demo.",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || typing) return;
    setMessages((m) => [...m, { role: "user", text: clean }]);
    setInput("");
    setTyping(true);
    timeoutRef.current = setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", text: replyFor(clean) }]);
      setTyping(false);
    }, 650);
  };

  return (
    <>
      <motion.button
        type="button"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close assistant" : "Open DOT Assistant"}
        data-cursor="hover"
        className="fixed bottom-5 right-5 z-[70] grid h-14 w-14 place-items-center rounded-2xl bg-cyan text-ink shadow-glow transition-transform hover:scale-105 active:scale-95"
      >
        <span className="absolute inset-0 -z-10 rounded-2xl bg-cyan/40 blur-xl" />
        {open ? <X size={22} /> : <Bot size={24} />}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-ink bg-emerald-400" />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass fixed bottom-24 right-4 z-[70] flex h-[min(560px,calc(100vh-130px))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl shadow-[0_24px_80px_rgba(2,6,23,0.7)]"
          >
            <div className="flex items-center justify-between border-b border-line/70 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan/15 text-cyan">
                  <Sparkles size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-paper">DOT Assistant</p>
                  <p className="flex items-center gap-1.5 text-[11px] text-mist">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Online · answers instantly
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="grid h-8 w-8 place-items-center rounded-lg text-mist hover:bg-white/5 hover:text-paper"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-md bg-cyan text-ink"
                        : "rounded-bl-md border border-line/70 bg-surface-2/80 text-paper"
                    }`}
                  >
                    {m.text}
                  </p>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-line/70 bg-surface-2/80 px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan"
                        style={{ animationDelay: `${d * 0.12}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-2 px-4 pb-2">
                {quickPrompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => send(p)}
                    className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1.5 text-[11px] font-medium text-cyan transition-colors hover:bg-cyan/15"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-line/70 p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about DOT Solutions..."
                aria-label="Message DOT Assistant"
                className="min-w-0 flex-1 rounded-xl border border-line/80 bg-ink/60 px-3.5 py-2.5 text-[13px] text-paper outline-none placeholder:text-mist/70 focus:border-cyan/60"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim() || typing}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan text-ink transition-opacity disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
