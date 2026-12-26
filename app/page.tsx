import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Portrait } from "@/components/portrait";
import { ProjectTally } from "@/components/project-tally";
import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/content";

export default function DashboardPage() {
  const skills = site.skills.flatMap((group) => group.items).filter((item) => !isPlaceholder(item));

  return (
    <PageShell>
      <section className="hero">
        <div className="hero-text">
          <h1>
            <span className="tri">{site.name}</span>
            <span className="role">{site.role}</span>
          </h1>
          <p className="experience">{site.yearsOfExperience} years of experience</p>
          <p className="lead">{site.objective}</p>
          <div className="actions">
            <Link className="button primary" href="/projects" transitionTypes={["nav-forward"]}>
              See my projects
            </Link>
            <Link className="button secondary" href="/profile" transitionTypes={["nav-forward"]}>
              Contact me
            </Link>
          </div>
        </div>
        <Portrait page="dashboard" />
      </section>

      <section aria-label="Project count">
        <ProjectTally direction="nav-forward" />
      </section>

      <section className="skill-strip" aria-labelledby="top-skills">
        <h2 id="top-skills">Skills</h2>
        <ul className="chips">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <Link href="/skills" className="text-link" transitionTypes={["nav-forward"]}>
          All skills
        </Link>
      </section>
    </PageShell>
  );
}
