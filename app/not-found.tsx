import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="page-head">
        <h1 className="tri">Page not found</h1>
        <p className="lead">This address does not match any page on the site.</p>
        <div className="actions">
          <Link className="button primary" href="/">
            Go to the dashboard
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
