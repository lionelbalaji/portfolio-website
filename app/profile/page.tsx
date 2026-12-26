import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { DecodeText } from "@/components/decode-text";
import { PageShell } from "@/components/page-shell";
import { Portrait } from "@/components/portrait";
import { ProjectTally } from "@/components/project-tally";
import { Text } from "@/components/text";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Profile" };

const sections = [
  { title: "Experience", entries: site.experienceHistory },
  { title: "Education", entries: site.education },
  { title: "Certifications", entries: site.certifications },
  { title: "Courses", entries: site.courses },
].filter((section) => section.entries.length > 0);

export default function ProfilePage() {
  return (
    <PageShell>
      <section className="profile-head">
        <div className="photo-frame">
          <Portrait page="profile" />
        </div>
        <div>
          <h1>
            <DecodeText>{site.name}</DecodeText>
          </h1>
          <p className="lead">
            {site.role} with {site.experience}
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
                  {entry.note && (
                    <p>
                      <Text>{entry.note}</Text>
                    </p>
                  )}
                  {entry.year && (
                    <p className="year">
                      <Text>{entry.year}</Text>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
        {site.achievements.length > 0 && (
          <section>
            <h2>Achievements</h2>
            <ul>
              {site.achievements.map((achievement) => (
                <li key={achievement}>
                  <h3>
                    <Text>{achievement}</Text>
                  </h3>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h2>Skills</h2>
          <div>
            <ul className="chips">
              {site.topSkills.map((skill) => (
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
