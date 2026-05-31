export interface WorkEntry {
  role: string;
  org: string;
  loc: string;
  years: string;
  bullets: string[];
}

export const CV_WORK: WorkEntry[] = [
  {
    role: 'Senior Data Systems Analyst',
    org: 'MTA Bridges & Tunnels',
    loc: 'New York, NY',
    years: 'May 2024 — present',
    bullets: [
      'Coordinated data inputs and key analyses for congestion pricing’s inaugural evaluation report, under significant public and political scrutiny.',
      'Lead development of public dashboards, open datasets, and reporting tools for congestion pricing on metrics.mta.info.',
      'Build and maintain Apache Airflow pipelines in the MTA Data Lake, aligning CBDTP reporting with MTA-wide standards.',
      'Coordinate cross-agency analytical work across B&T, MTA, NYC DOT, NYSDOT, and NYC Health tied to statutory reporting.',
    ],
  },
  {
    role: 'Data Solutions Analyst',
    org: 'Community Solutions',
    loc: 'New York, NY',
    years: 'Jan 2022 — May 2024',
    bullets: [
      'Partnered with homeless-response system leaders nationwide to scope analytical projects and deliver tailored data tools.',
      'Developed KPIs and reporting frameworks to evaluate program effectiveness against organizational goals.',
      'Owned a portfolio of web apps and data products end-to-end — development, maintenance, and documentation.',
    ],
  },
  {
    role: 'Analyst',
    org: 'What Works Cities',
    loc: 'New York, NY',
    years: 'Nov 2019 — Jan 2022',
    bullets: [
      'Led cities through WWC Certification, facilitating calls with mayors and leaders of prominent US cities.',
      'Coordinated the launch of the City Budgeting for Equity and Recovery program in the wake of COVID-19.',
      'Built Salesforce objects, flows, and reports to track city progress through certification pipelines.',
    ],
  },
  {
    role: 'Manager of Research',
    org: 'Greater Ohio Policy Center',
    loc: 'Columbus, OH',
    years: 'Jun 2018 — Aug 2019',
    bullets: [
      'Scoped and led research on urban revitalization and smart growth that led to concrete policy changes.',
      'Estimated the $180M economic impact of landbanking in Central Ohio through geospatial analysis.',
      'Served as evaluator of a $3M grant, tracking neighborhood change through data and on-the-ground interviews.',
    ],
  },
];
