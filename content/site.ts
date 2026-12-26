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
  name: string;
  summary: string;
  stack: string[];
  /** File in /public, for example "/projects/shop.png". null shows a placeholder. */
  image: string | null;
  /** Only personal projects show a link. */
  link?: string;
};

export type Credential = { title: string; place: string; year: string };

export const site = {
  name: "Balaji",
  role: "Full Stack Developer",
  yearsOfExperience: 2,
  objective:
    "I build web applications end to end, from the interface people use to the server code behind it.",

  /** Files in /public. To swap a photo, replace the file or change its path and size here. */
  photos: {
    dashboard: { src: "/dashboard-photo.webp", width: 1000, height: 1000 },
    profile: { src: "/profile-photo.webp", width: 600, height: 750 },
  },

  contact: {
    linkedin: "[Add LinkedIn link]",
    /** Country code first, digits only, for example "919876543210". This is public. */
    whatsapp: "[Add WhatsApp number]",
  },

  /** Every skill that is not a placeholder also shows on the dashboard and profile. */
  skills: [
    {
      group: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "[Add frontend skills]"],
    },
    { group: "Backend", items: ["[Add backend skills]"] },
    { group: "Databases", items: ["[Add databases]"] },
    { group: "Tools", items: ["[Add tools]"] },
  ],

  education: [
    { title: "[Add degree]", place: "[Add college]", year: "[Add year]" },
  ] as Credential[],
  certifications: [
    { title: "[Add certification]", place: "[Add issuer]", year: "[Add year]" },
  ] as Credential[],
  courses: [
    { title: "[Add course]", place: "[Add provider]", year: "[Add year]" },
  ] as Credential[],

  projects: [
    ...[1, 2, 3].map(
      (n): Project => ({
        id: `personal-${n}`,
        kind: "personal",
        name: `[Add personal project ${n} name]`,
        summary: "[Add one or two sentences: what it does and who it is for]",
        stack: ["[Add tech stack]"],
        image: null,
        link: "[Add project link]",
      }),
    ),
    ...[1, 2, 3, 4, 5].map(
      (n): Project => ({
        id: `company-${n}`,
        kind: "company",
        name: `[Add company project ${n} name]`,
        summary: "[Add one or two sentences: what it does and your part in it]",
        stack: ["[Add tech stack]"],
        image: null,
      }),
    ),
  ] as Project[],
};
