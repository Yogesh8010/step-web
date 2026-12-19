import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Data Operations — Collection, Annotation & Dual-Pass QA",
  description:
    "Scalable human-in-the-loop AI data collection, CV/NLP annotation, data structuring, RLHF evaluation, and dual-pass QA validation across India.",
  alternates: { canonical: "https://stepup-career.in/ai-data" },
  openGraph: {
    title: "AI Data Operations | Step-Up Career",
    description:
      "Multimodal data collection, bounding box & polygon annotation, RLHF evaluation, and double-pass quality assurance.",
    url: "https://stepup-career.in/ai-data",
  },
};

export default function AiDataLayout({ children }: { children: React.ReactNode }) {
  return children;
}
