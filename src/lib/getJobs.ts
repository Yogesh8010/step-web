import Papa from "papaparse";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  tags: string[];
  description?: string; // Optional: full JD from Google Sheet "Description" column
}

// Return empty list if Google Sheet isn't linked yet or fails so fake sample jobs are never shown
export async function getJobs(): Promise<Job[]> {
  const SHEET_CSV_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEET_CSV_URL;

  if (!SHEET_CSV_URL) {
    console.log("No Google Sheet CSV URL provided.");
    return [];
  }

  try {
    const res = await fetch(SHEET_CSV_URL, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error("Failed to fetch Google Sheet");

    const csvText = await res.text();

    return new Promise((resolve) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const parsedJobs = results.data.map((row: any, index) => ({
            id: String(index + 1),
            title: row.Title || "Untitled Job",
            company: row.Company || "Confidential",
            location: row.Location || "Remote",
            type: row.Type || "Full-Time",
            salary: row.Salary || "Not Disclosed",
            posted: row.Posted || "Just now",
            tags: row.Tags ? row.Tags.split(",").map((t: string) => t.trim()) : [],
            // Read Description column — empty string if column doesn't exist or is blank
            description: row.Description ? row.Description.trim() : "",
          }));
          resolve(parsedJobs);
        },
        error: () => resolve([]),
      });
    });
  } catch (error) {
    console.error("Error fetching jobs from sheet:", error);
    return [];
  }
}
