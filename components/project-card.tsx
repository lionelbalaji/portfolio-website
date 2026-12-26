import Image from "next/image";
import type { Project } from "@/content/site";
import { isPlaceholder, shortName } from "@/lib/content";
import { Text } from "./text";

export function ProjectCard({ project }: { project: Project }) {
  const { kind, name, company, summary, stack, image, link, linkLabel } = project;

  return (
    <article className={`card ${kind}`}>
      <div className="card-image">
        {image ? (
          <Image
            src={image}
            alt={`Preview of ${name}`}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1080px) 50vw, 380px"
          />
        ) : kind === "company" ? (
          <span className="cover" aria-hidden="true">
            {shortName(name)}
          </span>
        ) : (
          <span className="todo">Add screenshot</span>
        )}
      </div>
      <div className="card-body">
        <p className="kind">
          {kind === "personal" ? "Built solo" : "Company project"}
          {company && ` at ${company}`}
        </p>
        <h2>
          <Text>{name}</Text>
        </h2>
        <p>
          <Text>{summary}</Text>
        </p>
        <ul className="chips" aria-label="Tech stack">
          {stack.map((item) => (
            <li key={item}>
              <Text>{item}</Text>
            </li>
          ))}
        </ul>
        {link &&
          (isPlaceholder(link) ? (
            <p className="card-link">
              <Text>{link}</Text>
            </p>
          ) : (
            <a className="card-link" href={link} target="_blank" rel="noreferrer">
              {linkLabel ?? "Open project"}
              <span className="sr-only">: {name} (new tab)</span>
            </a>
          ))}
      </div>
    </article>
  );
}
