import type { Metadata } from "next";
import Header from "@/components/Header";
import JobList from "@/components/JobList";
import { getJobs } from "@/lib/getJobs";

export const revalidate = 60; // Refresh live job postings every 60 seconds

export const metadata: Metadata = {
  title: "Explore Verified Jobs & Careers",
  description: "Discover and apply for verified job openings across India in IT, Sales, Operations, Retail, and Management with Step-Up Career. Zero candidate fees.",
  keywords: ["jobs in India", "IT recruitment", "hiring", "careers", "Step-Up Career", "sales jobs", "developer jobs"],
  alternates: { canonical: "https://stepup-career.in/jobs" },
  openGraph: {
    title: "Explore Verified Jobs & Careers | Step-Up Career",
    description: "Discover and apply for verified job openings across India with zero candidate fees.",
    url: "https://stepup-career.in/jobs",
  },
};

export default async function JobsPage(props: {
  searchParams?: Promise<{ id?: string }>;
}) {
  const jobs = await getJobs();
  const searchParams = props.searchParams ? await props.searchParams : undefined;
  const initialJobId = searchParams?.id;

  return (
    <>
      <Header />
      <main className="pt-28 pb-24 px-4 sm:px-6 bg-bg-main min-h-screen transition-colors">
        <JobList initialJobs={jobs} initialJobId={initialJobId} />
      </main>
    </>
  );
}
