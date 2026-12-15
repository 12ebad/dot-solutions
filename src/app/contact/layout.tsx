import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a live DOT Solutions demo for your school. Email ebad@talenteddevs.com, call or WhatsApp +92 319 2667912, or send the demo request form — we usually reply within one working day.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
