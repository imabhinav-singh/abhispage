export interface Stat {
  target: number;
  suffix: string;
  label: string;
  decimals?: number;
}

export interface Job {
  title: string;
  company: string;
  dateRange: string;
  bullets: string[];
}

export interface Project {
  title: string;
  kind: "work" | "personal";
  kindLabel: string;
  description: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
}

export interface SkillGroup {
  heading: string;
  skills: string[];
}

export interface Education {
  school: string;
  degree: string;
  cpi: string;
}

export interface ContactLink {
  label: string;
  href: string;
}
