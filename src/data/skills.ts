export interface SkillEntry {
  group: string;
  items: string;
}

export const CV_SKILLS: SkillEntry[] = [
  { group: 'Technical', items: 'Python, SQL, Apache Airflow, Tableau, D3.js, ArcGIS, QGIS, Salesforce, n8n' },
  { group: 'Analytics & Methods', items: 'Data pipeline development, geospatial analysis, statistical forecasting, program evaluation, policy analysis, economic impact analysis' },
  { group: 'AI & Automation', items: 'LLM prompt design & optimization, AI agents & workflow automation' },
  { group: 'Professional', items: 'Stakeholder engagement, project management, legislative research, executive reporting' },
];
