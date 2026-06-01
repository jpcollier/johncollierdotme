export interface ProjectEntry {
  title: string;
  blurb: string;
  year?: string;
  url?: string;
  disclaimer?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    title: "CRZ Entries Dashboard",
    blurb:
      "This dashboard visualizes MTA Congestion Relief Zone vehicle entry data, comparing 2026 to weekday-aligned 2025 totals. It includes systemwide daily entries, hourly profiles, detection group small multiples, and vehicle class detail views.",
    url: "https://crz-entires-dashboard.netlify.app",
    disclaimer: "Not affiliated with or endorsed by the MTA.",
  },
];
