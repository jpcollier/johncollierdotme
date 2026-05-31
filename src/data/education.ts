export interface EducationEntry {
  role: string;
  org: string;
  loc: string;
  note: string;
  years: string;
}

export const CV_EDU: EducationEntry[] = [
  { role: 'M.S. Applied Urban Informatics', org: 'New York University', loc: 'New York, NY', note: '3.8 GPA', years: '2020' },
  { role: 'B.A. Economics', org: 'The Ohio State University', loc: 'Columbus, OH', note: 'cum laude', years: '2017' },
];
