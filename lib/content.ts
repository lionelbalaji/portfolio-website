import { site } from "@/content/site";

export const isPlaceholder = (text: string) => text.startsWith("[Add ");

/** The text before a colon, for example "VAS" from "VAS: Workflow Platform". */
export const shortName = (name: string) => name.split(":")[0];

export const personalProjects = site.projects.filter((p) => p.kind === "personal");
export const companyProjects = site.projects.filter((p) => p.kind === "company");

export const linkedinUrl = isPlaceholder(site.contact.linkedin)
  ? null
  : site.contact.linkedin;
