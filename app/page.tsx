import Link from "next/link";
import { DecodeText } from "@/components/decode-text";
import { Hud } from "@/components/hud";
import { PageShell } from "@/components/page-shell";
import { Portrait } from "@/components/portrait";
import { ProjectTally } from "@/components/project-tally";
import { TypedLines } from "@/components/typed-lines";
import { site } from "@/content/site";

const typedLines = [site.role, ...site.alsoTyped];

export default function DashboardPage() {
  return (
    <PageShell>
      <section className="hero">
        <div className="hero-text">
          <h1>
            <span className="name">
              <DecodeText>{site.name}</DecodeText>
            </span>
            <span className="role">
              <TypedLines lines={typedLines} />
            </span>
          </h1>
          <p className="experience">{site.experience}</p>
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
        <Hud>
          <Portrait page="dashboard" />
        </Hud>
      </section>

      <section aria-label="Project count">
        <ProjectTally direction="nav-forward" />
      </section>

      <section className="skill-strip" aria-labelledby="top-skills">
        <h2 id="top-skills">Skills</h2>
        <ul className="chips">
          {site.topSkills.map((skill) => (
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
