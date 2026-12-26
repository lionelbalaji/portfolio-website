import { site } from "@/content/site";
import { linkedinUrl } from "@/lib/content";
import { Text } from "./text";

export function ContactLinks() {
  return (
    <div className="actions">
      {linkedinUrl ? (
        <a className="button primary" href={linkedinUrl} target="_blank" rel="noreferrer">
          Contact me on LinkedIn
        </a>
      ) : (
        <Text>{site.contact.linkedin}</Text>
      )}
    </div>
  );
}
