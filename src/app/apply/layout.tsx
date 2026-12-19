import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apply for Jobs — 100% Free Candidate Application",
  description:
    "Submit your job application and resume to Step-Up Career for verified openings across India. Zero candidate fees guaranteed.",
  alternates: { canonical: "https://stepup-career.in/apply" },
  openGraph: {
    title: "Apply for Opportunities | Step-Up Career",
    description:
      "Quick, 100% free candidate application for verified openings across India.",
    url: "https://stepup-career.in/apply",
  },
};

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
