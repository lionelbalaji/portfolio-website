import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { PageShell } from "@/components/page-shell";
import { Portrait } from "@/components/portrait";
import { ProjectTally } from "@/components/project-tally";
import { Text } from "@/components/text";
import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/content";

export const metadata: Metadata = { title: "Profile" };

const sections = [
  { title: "Education", entries: site.education },
  { title: "Certifications", entries: site.certifications },
  { title: "Courses", entries: site.courses },
];

export default function ProfilePage() {
  const skills = site.skills.flatMap((group) => group.items).filter((item) => !isPlaceholder(item));

  return (
    <PageShell>
      <section className="profile-head">
        <Portrait page="profile" />
        <div>
          <h1 className="tri">{site.name}</h1>
          <p className="lead">
            {site.role} with {site.yearsOfExperience} years of experience
          </p>
          <ContactLinks />
        </div>
      </section>

      <div className="record">
        {sections.map(({ title, entries }) => (
          <section key={title}>
            <h2>{title}</h2>
            <ul>
              {entries.map((entry) => (
                <li key={entry.title}>
                  <h3>
                    <Text>{entry.title}</Text>
                  </h3>
                  <p>
                    <Text>{entry.place}</Text>
                  </p>
                  <p className="year">
                    <Text>{entry.year}</Text>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section>
          <h2>Skills</h2>
          <div>
            <ul className="chips">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <Link href="/skills" className="text-link" transitionTypes={["nav-back"]}>
              All skills
            </Link>
          </div>
        </section>
      </div>

      <section aria-label="Project count">
        <ProjectTally direction="nav-back" />
      </section>
    </PageShell>
  );
}
