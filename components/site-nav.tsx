"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pages } from "@/lib/pages";

export function SiteNav() {
  const pathname = usePathname();
  const current = pages.findIndex((page) => page.href === pathname);

  return (
    <nav className="nav" aria-label="Main">
      {pages.map((page, index) => (
        <Link
          key={page.href}
          href={page.href}
          prefetch
          aria-current={index === current ? "page" : undefined}
          transitionTypes={
            index === current ? undefined : [index > current ? "nav-forward" : "nav-back"]
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={page.icon} />
          </svg>
          {page.label}
        </Link>
      ))}
    </nav>
  );
}
