import Link from "next/link";
import { companyProjects, personalProjects } from "@/lib/content";

const groups = [
  { kind: "personal", projects: personalProjects, label: "Personal projects", note: "Built by me alone" },
  { kind: "company", projects: companyProjects, label: "Company projects", note: "Worked on as a developer" },
];

/** One block per project, so the counts always match the project list. */
export function ProjectTally({ direction }: { direction: "nav-forward" | "nav-back" }) {
  return (
    <div className="tally">
      {groups.map(({ kind, projects, label, note }) => (
        <Link
          key={kind}
          href={`/projects?type=${kind}`}
          transitionTypes={[direction]}
          className={`tally-group ${kind}`}
          style={{ flexGrow: projects.length }}
        >
          <span className="tally-blocks" aria-hidden="true">
            {projects.map((project) => (
              <i key={project.id} />
            ))}
          </span>
          <span className="tally-count">{projects.length}</span>
          <span className="tally-label">
            {label}
            <small>{note}</small>
          </span>
        </Link>
      ))}
    </div>
  );
}
