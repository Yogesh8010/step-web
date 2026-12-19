import { getJobs } from "@/lib/getJobs";
import HomeClient from "@/components/HomeClient";

export const revalidate = 60; // Refresh live job postings every 60 seconds

export default async function Home() {
  const jobs = await getJobs();

  return <HomeClient featuredJobs={jobs.slice(0, 6)} />;
}
