import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import AIChatbot from "@/components/AIChatbot";
import DeviceTierClass from "@/components/DeviceTierClass";

export const metadata: Metadata = {
  title: {
    default: "DOT Solutions | School Management System for Pakistani Schools",
    template: "%s | DOT Solutions",
  },
  description:
    "DOT Solutions builds a private, cloud-hosted school management system for Pakistani schools: admissions, attendance, fees, exams, payroll and double-entry accounting. From PKR 15,000/month.",
  keywords: [
    "school management system",
    "school software Pakistan",
    "school ERP",
    "fee management",
    "payroll",
    "attendance",
    "DOT Solutions",
    "Karachi",
  ],
  openGraph: {
    title: "DOT Solutions | School Management System",
    description:
      "Every part of your school, in one place. Admissions, attendance, fees, exams, payroll and accounting.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A2A4A",
};

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-ink font-sans text-paper antialiased">
        <DeviceTierClass />
        <SmoothScroll />
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main className="relative z-10 pt-24">{children}</main>
        <Footer />
        <AIChatbot />
      </body>
    </html>
  );
}
