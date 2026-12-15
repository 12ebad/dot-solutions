import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in",
  description:
    "Sign in to the DOT Solutions school console for admins, teachers and parents. Use the demo credentials to explore the live demo.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
