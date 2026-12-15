import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Every module of DOT Solutions: fees and receivables, student records, attendance, exams and results, timetables, payroll, double-entry accounting, communication and reports.",
};

export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
