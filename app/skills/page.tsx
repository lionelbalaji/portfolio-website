import type { Metadata } from "next";
import { DecodeText } from "@/components/decode-text";
import { PageShell } from "@/components/page-shell";
import { Text } from "@/components/text";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <PageShell>
      <div className="page-head">
        <h1>
          <DecodeText>Skills</DecodeText>
        </h1>
        <p className="lead">What I use to build both sides of a web application.</p>
      </div>
      <div className="skill-groups">
        {site.skills.map(({ group, items }) => (
          <section key={group}>
            <h2>{group}</h2>
            <ul>
              {items.map((item) => (
                <li key={item}>
                  <Text>{item}</Text>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
