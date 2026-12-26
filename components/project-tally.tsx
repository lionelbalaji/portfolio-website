import Link from "next/link";
import { companyProjects, personalProjects, shortName } from "@/lib/content";

const groups = [
  { kind: "personal", projects: personalProjects, label: "Personal projects", note: "Built solo" },
  { kind: "company", projects: companyProjects, label: "Company projects", note: "Worked on as a developer" },
];

/** One named block per project, so the counts always match the project list. */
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
          <span className="tally-blocks">
            {projects.map((project) => (
              <span key={project.id}>{shortName(project.name)}</span>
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
