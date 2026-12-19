import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Platform Architecture & Capabilities",
  description:
    "Explore Step-Up Career's recruitment platform capabilities including candidate normalization, ownership locking, client magic links, and workflow automation.",
  alternates: { canonical: "https://stepup-career.in/platform" },
  openGraph: {
    title: "Platform Architecture | Step-Up Career",
    description:
      "E.164 normalization, recruiter ownership locking, and real-time hiring analytics.",
    url: "https://stepup-career.in/platform",
  },
};

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return children;
}
