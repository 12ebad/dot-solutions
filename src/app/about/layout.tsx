import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "DOT Solutions is a Karachi-based software studio building a private, cloud-hosted school management system for Pakistani schools — admissions, attendance, fees, exams, payroll and accounting in one place.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
