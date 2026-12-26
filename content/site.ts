/**
 * All the text on the site lives in this file.
 *
 * Anything written as "[Add ...]" is a placeholder. The site shows it with a
 * dashed outline so it is never mistaken for a real detail. Replace the whole
 * string, brackets included, with the real text.
 *
 * Run `npm run placeholders` to list what is still missing.
 */

export type Project = {
  id: string;
  kind: "personal" | "company";
  /** Text before a colon is the short name, used on the cover when there is no image. */
  name: string;
  /** Where the project was built, if it was built at a company. */
  company?: string;
  summary: string;
  stack: string[];
  /** File in /public, for example "/projects/shop.png". null shows a
      placeholder on personal projects and a title cover on company projects. */
  image: string | null;
  /** Only personal projects show a link. */
  link?: string;
  /** Link text, if "Open project" does not fit. */
  linkLabel?: string;
};

export type Credential = { title: string; place: string; year?: string; note?: string };

export const site = {
  name: "Balaji B",
  role: "Full Stack Developer",
  /** The dashboard types the role, then these lines, in turn. */
  alsoTyped: ["React.js + Node.js", "NestJS + MongoDB"],
  experience: "2+ years of experience",
  objective:
    "Full stack developer with 2+ years of experience building production web apps, from NestJS and MongoDB APIs to responsive React interfaces.",

  /** Cutouts with a transparent background, so the theme colours show behind them. Files in /public. To swap a photo, replace the file or change its path and size here. */
  photos: {
    dashboard: { src: "/dashboard-cutout.webp", width: 836, height: 836 },
    profile: { src: "/profile-cutout.webp", width: 520, height: 650 },
  },

  contact: {
    linkedin: "https://linkedin.com/in/balaji-b-4674bb1a0",
  },

  /** The short list on the dashboard and profile. The skills page shows everything below. */
  topSkills: [
    "HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Node.js", "NestJS", "MongoDB",
    "Docker",
  ],

  skills: [
    {
      group: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3/SCSS"],
    },
    {
      group: "Frontend",
      items: [
        "React.js", "Vite", "Material UI", "Tailwind CSS", "Bootstrap", "shadcn/ui",
        "Zustand", "TanStack React Query", "React Hook Form", "React Flow", "Recharts",
        "Axios",
      ],
    },
    {
      group: "Backend",
      items: [
        "Node.js", "NestJS", "Express.js", "RESTful APIs", "JWT & Microsoft SSO", "RBAC",
        "BullMQ", "Event-driven design", "Nodemailer",
      ],
    },
    {
      group: "Databases",
      items: ["MongoDB", "Mongoose", "Aggregation Pipelines", "Indexing", "Redis", "MySQL"],
    },
    {
      group: "DevOps & Cloud",
      items: [
        "Docker", "Jenkins CI/CD", "Nginx", "AWS (S3, SES, Secrets Manager)", "Git",
        "GitHub",
      ],
    },
    {
      group: "Testing & Tools",
      items: [
        "Jest", "React Testing Library", "Supertest", "Postman", "Jira", "Winston",
        "ESLint", "Prettier", "Agile/Scrum",
      ],
    },
  ],

  /** A section with no entries is hidden on the profile page. */
  experienceHistory: [
    {
      title: "Full Stack Developer (Node.js / NestJS)",
      place: "DTskill",
      year: "January 2026 to present",
    },
    {
      title: "Frontend Developer (React.js)",
      place: "TechSubha Solution Pvt. Ltd.",
      year: "February 2024 to December 2025",
    },
  ] as Credential[],
  education: [
    { title: "B.Tech, Chemical Engineering", place: "Sethu Institute of Technology", year: "2020", note: "CGPA 7.5" },
  ] as Credential[],
  certifications: [
    { title: "Full Stack Web Development", place: "Coding Ninjas" },
    { title: "Front-end Development", place: "Coding Ninjas" },
  ] as Credential[],
  courses: [] as Credential[],
  achievements: ["National-level Karate fighter", "State-level Taekwondo champion"],

  projects: [
    {
      id: "personal-1",
      kind: "personal",
      name: "Asian Freight Solutions",
      company: "TechSubha",
      summary:
        "A responsive website for a freight forwarder, covering its services, branch offices and contact details, with navigation designed for mobile.",
      stack: ["React.js", "CSS", "Firebase Hosting"],
      image: "/projects/asian-freight-solutions.webp",
      link: "https://static-logistics-project.web.app/",
    },
    {
      id: "personal-2",
      kind: "personal",
      name: "Evenzo",
      company: "TechSubha",
      summary:
        "A responsive marketing site for an event technology company, built from reusable sections for services, testimonials and FAQs.",
      stack: ["React.js", "Material UI", "Tailwind CSS"],
      image: "/projects/evenzo.webp",
      link: "https://evenzo.co.in/",
    },
    {
      id: "personal-3",
      kind: "personal",
      name: "Bala Foodi",
      summary:
        "A responsive food delivery prototype with product listing, cart counter, delivery steps and a recipe carousel.",
      stack: ["React", "Bootstrap"],
      image: "/projects/bala-foodi-green.webp",
      link: "https://lionelbalaji.github.io/food-delivery-app-design/",
      linkLabel: "Open prototype",
    },
    {
      id: "company-1",
      kind: "company",
      name: "VAS: Workflow and Order Management Platform",
      company: "DTskill",
      summary:
        "Set up the backend from scratch and built its core modules, including role-based access, a formula engine for orders and bulk import and export.",
      stack: [
        "NestJS", "TypeScript", "MongoDB", "Redis", "BullMQ", "AWS SES", "Docker",
        "Jenkins", "Jest",
      ],
      image: null,
    },
    {
      id: "company-2",
      kind: "company",
      name: "Fluence & Upflo: No-Code Workflow Builder",
      company: "DTskill",
      summary:
        "Core backend contributor. Built the dynamic field engine, the workflow stage APIs behind a visual builder, and reporting APIs.",
      stack: [
        "NestJS", "MongoDB", "BullMQ", "Redis", "AWS S3", "React", "React Flow", "Docker",
        "Jenkins",
      ],
      image: null,
    },
    {
      id: "company-3",
      kind: "company",
      name: "Squirrel AI: Learning and Assessment Platform",
      company: "DTskill",
      summary:
        "Built REST APIs for question banks, datasets and student dashboards, with AI-assisted question generation.",
      stack: ["Node.js", "Express.js", "MongoDB", "OpenAI API", "AWS S3", "Docker"],
      image: null,
    },
    {
      id: "company-4",
      kind: "company",
      name: "TRIEC: Survey and Performance Analytics Dashboard",
      company: "DTskill",
      summary:
        "Built dashboard screens with interactive charts, report export, and OTP and email verification flows.",
      stack: ["React.js", "Material UI", "Recharts", "Axios"],
      image: null,
    },
    {
      id: "company-5",
      kind: "company",
      name: "Brokerage Billing Software",
      company: "TechSubha Solution Pvt. Ltd.",
      summary:
        "Built responsive billing screens and reduced page load time by optimising rendering and API calls.",
      stack: ["React.js", "TypeScript", "Material UI"],
      image: null,
    },
  ] as Project[],
};
