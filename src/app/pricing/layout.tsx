import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple monthly pricing for Pakistani schools: Core from PKR 15,000/month, Complete from PKR 25,000/month, and custom Group plans. No setup fee. Estimate your bill with the price calculator.",
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
