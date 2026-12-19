import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read Step-Up Career's Privacy Policy covering candidate application data, project contributor data, retention, and contact rights.",
  alternates: { canonical: "https://stepup-career.in/privacy" },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
