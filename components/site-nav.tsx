"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/", label: "Dashboard", icon: "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z" },
  { href: "/projects", label: "Projects", icon: "M3 6h6l2 2h10v11H3z" },
  { href: "/skills", label: "Skills", icon: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" },
  { href: "/profile", label: "Profile", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6" },
];

export function SiteNav() {
  const pathname = usePathname();
  const current = pages.findIndex((page) => page.href === pathname);

  return (
    <nav className="nav" aria-label="Main">
      {pages.map((page, index) => (
        <Link
          key={page.href}
          href={page.href}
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
