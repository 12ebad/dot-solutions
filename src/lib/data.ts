import {
  Banknote,
  BarChart3,
  CalendarCheck,
  GraduationCap,
  LayoutGrid,
  Palette,
  ShieldCheck,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type Module = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  icon: LucideIcon;
  span: string;
};

export const modules: Module[] = [
  {
    id: "fees",
    number: "01",
    title: "Fees & receivables",
    tagline: "Handled at one desk.",
    description:
      "Fee structures by class and head, invoices, partial payments, concessions, refunds, ageing, reminders and collection reports. A receipt is written once and posted to the ledger automatically.",
    bullets: [
      "Fee structures by class and head",
      "Partial payments, concessions & refunds",
      "Receivables ageing and reminders",
      "Auto posting to the general ledger",
    ],
    icon: Banknote,
    span: "lg:col-span-2",
  },
  {
    id: "students",
    number: "02",
    title: "Student records",
    tagline: "That stay whole.",
    description:
      "A single profile from admission to alumni: class, section, guardians, documents, ID cards and academic history.",
    bullets: [
      "Admission to alumni record",
      "Guardian & document links",
      "ID card generation",
      "Full academic history",
    ],
    icon: UserRound,
    span: "lg:col-span-1",
  },
  {
    id: "attendance",
    number: "03",
    title: "Attendance",
    tagline: "Without the register.",
    description:
      "Daily student and teacher attendance, with optional fingerprint device integration and a complete attendance log.",
    bullets: [
      "Daily student & teacher marking",
      "Optional biometric integration",
      "Complete attendance log",
      "Instant parent visibility",
    ],
    icon: CalendarCheck,
    span: "lg:col-span-1",
  },
  {
    id: "exams",
    number: "04",
    title: "Exams & results",
    tagline: "Published once.",
    description:
      "Exam timetables, grade entry, report cards, admit cards and secure publication to the student portal.",
    bullets: [
      "Timetables & grade entry",
      "Report cards and admit cards",
      "Secure portal publication",
      "Session-wise archives",
    ],
    icon: GraduationCap,
    span: "lg:col-span-1",
  },
  {
    id: "payroll",
    number: "05",
    title: "Payroll",
    tagline: "That knows the school.",
    description:
      "Salary structures, monthly runs, approvals, payslips, FBR tax bands, loans and reimbursements.",
    bullets: [
      "Salary structures & monthly runs",
      "Approval workflow",
      "FBR tax bands",
      "Loans, reimbursements & payslips",
    ],
    icon: Wallet,
    span: "lg:col-span-1",
  },
  {
    id: "finance",
    number: "06",
    title: "Finance & accounting",
    tagline: "That stands up to an audit.",
    description:
      "Chart of accounts, general ledger, cash and banking, procurement and payables, budgets, financial statements, monthly close and year end.",
    bullets: [
      "Double-entry general ledger",
      "Cash, banking & payables",
      "Budgets vs actual",
      "Monthly close & audit pack",
    ],
    icon: BarChart3,
    span: "lg:col-span-2",
  },
  {
    id: "portals",
    number: "07",
    title: "A portal for every role",
    tagline: "Student. Teacher. Parent.",
    description:
      "Students and parents see results, attendance, fees and diary. Teachers get classes, schedules and payslips.",
    bullets: [
      "Student & parent portal",
      "Teacher workspace",
      "Role-scoped views",
      "Works beautifully on mobile",
    ],
    icon: LayoutGrid,
    span: "lg:col-span-1",
  },
  {
    id: "reporting",
    number: "08",
    title: "Reports that reconcile",
    tagline: "Every number ties out.",
    description:
      "Fee collection, payroll cost, budget versus actual, financial statements, management accounts, day book, funds flow and audit reports.",
    bullets: [
      "Fee collection & payroll cost",
      "Budget vs actual",
      "Day book & funds flow",
      "Export anything",
    ],
    icon: ShieldCheck,
    span: "lg:col-span-1",
  },
  {
    id: "branding",
    number: "09",
    title: "Your school, your name",
    tagline: "White-label by default.",
    description:
      "Your logo, colours, fonts and contact details across the app and every printed document. Switch modules on or off as the school grows.",
    bullets: [
      "Logo, colours & fonts",
      "Branded receipts and cards",
      "Module switches",
      "Custom navigation labels",
    ],
    icon: Palette,
    span: "lg:col-span-1",
  },
];

export const plans = [
  {
    name: "Core",
    band: "Up to 300 students",
    price: 15000,
    period: "/ month",
    summary:
      "The daily essentials for a single campus: records, attendance, exams, fees and the parent portal.",
    features: [
      "Students, guardians and class records",
      "Attendance, exams and report cards",
      "Fees, receipts and reminders",
      "Student and parent portal",
      "Cloud hosting, updates and data import",
    ],
    highlighted: false,
    cta: "Book a demo",
  },
  {
    name: "Complete",
    band: "Up to 800 students",
    price: 25000,
    period: "/ month",
    summary:
      "The full operating system for a growing school, including payroll and double-entry finance.",
    features: [
      "Everything in Core",
      "Payroll, tax bands and payslips",
      "Double-entry finance and accounting",
      "Cash, purchasing and budgets",
      "Financial statements and audit pack",
      "Finance and payroll setup support",
    ],
    highlighted: true,
    cta: "Book a demo",
  },
  {
    name: "Group",
    band: "800+ students or multiple campuses",
    price: null,
    period: "custom quote",
    summary:
      "For school groups that need more than one deployment, a staged rollout or a custom migration.",
    features: [
      "Everything in Complete",
      "Multiple schools or campuses",
      "Dedicated deployment planning",
      "Custom migration and integrations",
      "Named support contact",
    ],
    highlighted: false,
    cta: "Talk to us",
  },
];

export const contact = {
  email: "ebad@talenteddevs.com",
  phone: "+92 319 2667912",
  phoneHref: "+923192667912",
  whatsapp: "923192667912",
  location: "Karachi, Pakistan",
  hours: "Monday to Friday, 10am to 5pm PKT",
};
