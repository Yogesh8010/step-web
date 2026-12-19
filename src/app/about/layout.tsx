import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — AI Data Operations & Workforce Partner",
  description:
    "Learn about Step-Up Career, an MSME-registered partner delivering human-in-the-loop AI data operations and high-velocity workforce solutions across 20+ hubs in India.",
  alternates: { canonical: "https://stepup-career.in/about" },
  openGraph: {
    title: "About Step-Up Career | AI Data Operations & Workforce Solutions",
    description:
      "MSME-registered enterprise partner bridging human-powered AI data pipelines and specialized workforce recruitment across India.",
    url: "https://stepup-career.in/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
