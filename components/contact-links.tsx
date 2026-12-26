import { site } from "@/content/site";
import { linkedinUrl, whatsappUrl } from "@/lib/content";
import { Text } from "./text";

export function ContactLinks() {
  return (
    <div className="actions">
      {whatsappUrl ? (
        <a className="button primary" href={whatsappUrl} target="_blank" rel="noreferrer">
          Message on WhatsApp
        </a>
      ) : (
        <Text>{site.contact.whatsapp}</Text>
      )}
      {linkedinUrl ? (
        <a className="button secondary" href={linkedinUrl} target="_blank" rel="noreferrer">
          View LinkedIn
        </a>
      ) : (
        <Text>{site.contact.linkedin}</Text>
      )}
    </div>
  );
}
