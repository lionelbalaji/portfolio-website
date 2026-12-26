import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "@fontsource-variable/orbitron";
import "@fontsource/chakra-petch/400.css";
import "@fontsource/chakra-petch/500.css";
import "@fontsource/chakra-petch/600.css";
import "./globals.css";
import { BootSequence } from "@/components/boot-sequence";
import { CircuitLights } from "@/components/circuit-lights";
import { SiteNav } from "@/components/site-nav";
import { SwipePages } from "@/components/swipe-pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { default: `${site.name}, ${site.role}`, template: `%s | ${site.name}` },
  description: site.objective,
};

export const viewport: Viewport = { themeColor: "#07110c", viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      {/* "boot" plays the start-up animation once; BootSequence removes it. */}
      <body className="boot">
        <CircuitLights />
        <BootSequence />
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
        <SwipePages />
      </body>
    </html>
  );
}
