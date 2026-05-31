export interface ProjectEntry {
  title: string;
  blurb: string;
  year: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    title: 'Congestion pricing on metrics.mta.info',
    blurb:
      'Public dashboards and open datasets for the CBDTP program, built to make a politically scrutinized program legible to the public.',
    year: '2024 — present',
  },
  {
    title: 'CBDTP inaugural evaluation report',
    blurb:
      'Coordinated the data inputs and key analyses behind congestion pricing’s first official evaluation, across five agencies.',
    year: '2024',
  },
  {
    title: 'MTA Data Lake pipelines',
    blurb:
      'Apache Airflow workflows that modernized Bridges & Tunnels reporting and aligned it with MTA-wide infrastructure standards.',
    year: '2024',
  },
];
