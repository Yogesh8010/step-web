import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read Step-Up Career's Terms of Service, including our Zero Fee Policy for candidates and acceptable use guidelines.",
  alternates: { canonical: "https://stepup-career.in/terms" },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
