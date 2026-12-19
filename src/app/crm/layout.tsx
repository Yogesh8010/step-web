import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recruitment OS — Enterprise CRM, ATS & HRMS Platform",
  description:
    "Unified Recruitment CRM, Applicant Tracking System (ATS), and HRMS payroll platform built for modern recruitment agencies and enterprise hiring teams.",
  alternates: { canonical: "https://stepup-career.in/crm" },
  openGraph: {
    title: "Step-Up Career Recruitment OS (CRM + ATS + HRMS)",
    description:
      "Manage corporate mandates, GST invoicing, deduplicated candidate pipelines, and attendance & payroll in one platform.",
    url: "https://stepup-career.in/crm",
  },
};

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return children;
}
