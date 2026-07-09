import type {
  Stat,
  Job,
  Project,
  SkillGroup,
  Education,
  ContactLink,
} from "../types";

export const name = "Abhinav Singh";

export const heroCopy = {
  eyebrow: "Frontend Engineer · React / TypeScript",
  headline: "I build dashboards people can actually",
  headlineAccent: "read at a glance.",
  sub: "3+ years shipping data-heavy frontends — page templates, real-time collaboration UI, and performance dashboards used daily by hundreds of people. Just back from a planned sabbatical and taking on freelance frontend work.",
};

export const stats: Stat[] = [
  { target: 30, suffix: "%", label: "Faster page loads shipped" },
  { target: 25, suffix: "%", label: "Fewer dashboard support tickets" },
  { target: 3, suffix: "+", label: "Years in production React" },
  { target: 9.51, suffix: "", label: "CPI, B.Tech Computer Science", decimals: 2 },
];

export const jobs: Job[] = [
  {
    title: "Software Engineer",
    company: "Mindtickle",
    dateRange: "May 2024 – Jan 2026",
    bullets: [
      "Architected a reusable React + TypeScript page template system with Redux, standardizing UI/UX across 8+ product modules and cutting scaffolding time for new features.",
      "Shipped a responsive header component with scroll-based expand/collapse behavior, adopted platform-wide.",
      "Redesigned the performance dashboard for clearer layout hierarchy and chart interactions.",
      "Built in-dashboard task assignment workflows so managers could act directly on performance insights, cutting context-switching.",
      "Added Jest coverage for shared components and core dashboard flows to prevent layout regressions.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Tekion Corp.",
    dateRange: "Jul 2022 – Sep 2023",
    bullets: [
      "Built an edit-tracking system across collaborative form modules, giving contributors change history across 200+ active forms.",
      "Enhanced Webpack module federation for React micro frontends, reducing page load times.",
      "Integrated Pusher-based real-time notifications for collaborative form locking, cutting simultaneous edit conflicts by 50%.",
      "Built drag-and-drop reordering for dynamic form fields, adopted by 300+ internal users in its first month.",
    ],
  },
  {
    title: "SDE Intern",
    company: "Tekion Corp.",
    dateRange: "Jan – Jun 2022",
    bullets: [
      "Built a CRM-integrated calendar module from scratch for appointment and reminder management at scale.",
      "Optimized calendar components to stay responsive as scheduling volume grew to hundreds of appointments a month.",
    ],
  },
  {
    title: "SDE Intern",
    company: "Qualyval Consulting Ltd",
    dateRange: "Jan – Oct 2021",
    bullets: [
      "Built a Node.js + Puppeteer scraping pipeline that categorized 500+ daily purchase orders automatically, eliminating manual entry.",
      "Developed an Airtable automation bot for data retrieval, image uploads, and document generation, saving 20+ hours of manual work weekly.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Performance Dashboard System",
    kind: "work",
    kindLabel: "Work · Mindtickle",
    description:
      "Redesigned the core performance dashboard for clearer layout hierarchy and chart interactions, and built a reusable React + TypeScript page template system that standardized UI/UX across 8+ product modules, including in-dashboard task workflows triggered directly from performance insights.",
    tags: ["React", "TypeScript", "Redux"],
  },
  {
    title: "Real-Time Collaborative Forms",
    kind: "work",
    kindLabel: "Work · Tekion Corp.",
    description:
      "Built an edit-tracking and audit-history system across 200+ active collaborative forms, then added Pusher-based real-time locking so simultaneous editors don't overwrite each other's work — cutting edit conflicts by 50%. Also shipped drag-and-drop field reordering adopted by 300+ internal users in its first month.",
    tags: ["React", "TypeScript", "Pusher", "Webpack"],
  },
  {
    title: "Real Estate Adda",
    kind: "personal",
    kindLabel: "Personal",
    description:
      "A full-stack query platform for a real estate office, handling both client-facing search and agent-side listing management on top of a relational schema built from the ground up.",
    tags: ["Java", "SQL", "Full-stack"],
    link: "https://github.com/imabhinav-singh/Real-Estate-Adda",
    linkLabel: "View on GitHub →",
  },
  {
    title: "Login Flow Test Suite",
    kind: "personal",
    kindLabel: "Personal",
    description:
      "An end-to-end Cypress test suite covering validation rules, error states, and edge cases for a login flow — the kind of coverage that catches regressions before users do.",
    tags: ["JavaScript", "Cypress", "QA"],
    link: "https://github.com/imabhinav-singh/LoginPage-TestCases",
    linkLabel: "View on GitHub →",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    heading: "Technical",
    skills: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Redux",
      "React Query",
      "GraphQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    heading: "Tools",
    skills: [
      "Styled Components",
      "CSS Modules",
      "Jest",
      "React Testing Library",
      "Webpack",
      "Git",
      "Figma",
      "Jira",
    ],
  },
];

export const education: Education = {
  school: "Indian Institute of Information Technology, Guwahati",
  degree: "Bachelor of Technology, Computer Science — July 2022",
  cpi: "9.51",
};

export const contactLinks: ContactLink[] = [
  { label: "imabhinavsingh18@gmail.com", href: "mailto:imabhinavsingh18@gmail.com" },
  {
    label: "linkedin.com/in/abhinav-singh-6089571b5",
    href: "https://linkedin.com/in/abhinav-singh-6089571b5",
  },
  { label: "github.com/imabhinav-singh", href: "https://github.com/imabhinav-singh" },
];
