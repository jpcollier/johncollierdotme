export interface SkillEntry {
  group: string;
  items: string;
}

export const CV_SKILLS: SkillEntry[] = [
  { group: 'Technical', items: 'Python, SQL, Apache Airflow, Tableau, D3.js, ArcGIS, QGIS, Salesforce, n8n' },
  { group: 'Methods', items: 'Data pipelines, geospatial analysis, statistical forecasting, program & policy evaluation, economic impact analysis' },
  { group: 'AI', items: 'LLM prompt design, AI agents & workflow automation' },
  { group: 'Professional', items: 'Stakeholder engagement, project management, legislative research, executive reporting' },
];
