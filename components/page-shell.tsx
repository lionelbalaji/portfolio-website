import { ViewTransition, type ReactNode } from "react";

const slide = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
};

/** Wraps each page so navigation slides in the direction of the menu. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={slide} exit={slide} default="none">
      <main id="main" className="page">
        {children}
      </main>
    </ViewTransition>
  );
}
