import { site } from "@/content/site";

export const isPlaceholder = (text: string) => text.startsWith("[Add ");

export const personalProjects = site.projects.filter((p) => p.kind === "personal");
export const companyProjects = site.projects.filter((p) => p.kind === "company");

export const linkedinUrl = isPlaceholder(site.contact.linkedin)
  ? null
  : site.contact.linkedin;

export const whatsappUrl = isPlaceholder(site.contact.whatsapp)
  ? null
  : `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`;
