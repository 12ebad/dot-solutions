import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Demo",
  description:
    "Try the DOT Solutions school console: collect a fee, approve payroll, mark attendance and search students in an interactive demo — plus watch a 45-second product tour video.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
