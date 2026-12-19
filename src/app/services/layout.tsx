import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workforce & Staffing Solutions Across 16+ Sectors",
  description:
    "Specialized technical recruitment, EMS & electronics assembly staffing, manufacturing plant hiring, EdTech inside sales, and bulk hiring drives across India.",
  alternates: { canonical: "https://stepup-career.in/services" },
  openGraph: {
    title: "Workforce & Staffing Solutions | Step-Up Career",
    description:
      "High-velocity recruitment across EMS, Manufacturing, IT, EdTech, Retail, BFSI, and Logistics with 48h turnaround SLA.",
    url: "https://stepup-career.in/services",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
