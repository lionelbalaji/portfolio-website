import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { default: `${site.name}, ${site.role}`, template: `%s | ${site.name}` },
  description: site.objective,
};

export const viewport: Viewport = { themeColor: "#0e0918", viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <Link href="/" className="brand" transitionTypes={["nav-back"]}>
            {site.name}
          </Link>
          <SiteNav />
        </header>
        {children}
      </body>
    </html>
  );
}
