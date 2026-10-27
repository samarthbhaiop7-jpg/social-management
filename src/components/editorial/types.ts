export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface Discipline {
  id: string;
  number: string;
  title: string;
  count: string;
  description: string;
  deliverables: string[];
  tag: string;
  imageSrc: string;
}

export interface ShowcaseTicket {
  id: string;
  category: string;
  title: string;
  type: string;
  year: string;
  status: string;
  imageSrc: string;
  accent?: boolean;
}

export interface StatMetric {
  id: string;
  metric: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  discipline: string;
  year: string;
  imageSrc: string;
  summary: string;
  tags: string[];
}
