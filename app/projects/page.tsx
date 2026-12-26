import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { DecodeText } from "@/components/decode-text";
import { PageShell } from "@/components/page-shell";
import { ProjectCard } from "@/components/project-card";
import { site } from "@/content/site";
import { companyProjects, personalProjects } from "@/lib/content";

export const metadata: Metadata = { title: "Projects" };

const filters = [
  { type: "all", label: "All", href: "/projects", projects: site.projects },
  { type: "personal", label: "Personal", href: "/projects?type=personal", projects: personalProjects },
  { type: "company", label: "Company", href: "/projects?type=company", projects: companyProjects },
];

export default async function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  const { type } = await searchParams;
  const active = filters.find((filter) => filter.type === type) ?? filters[0];

  return (
    <PageShell>
      <div className="page-head">
        <h1>
          <DecodeText>Projects</DecodeText>
        </h1>
        <p className="lead">
          {personalProjects.length} I built solo, and {companyProjects.length} I worked on as a
          company developer.
        </p>
      </div>
      <nav className="filters" aria-label="Filter projects">
        {filters.map((filter) => (
          <Link
            key={filter.type}
            href={filter.href}
            scroll={false}
            className={filter.type}
            aria-current={filter === active ? "true" : undefined}
          >
            {filter.label} <span>{filter.projects.length}</span>
          </Link>
        ))}
      </nav>
      <ViewTransition key={active.type} name="project-list" share="auto" default="none">
        <div className="cards">
          {active.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </ViewTransition>
    </PageShell>
  );
}
