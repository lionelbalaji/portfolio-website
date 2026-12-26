import type { ReactNode } from "react";

/** Dial marks and circuit lines drawn around the dashboard photo. */
export function Hud({ children }: { children: ReactNode }) {
  return (
    <div className="hud">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <circle className="hud-dial" cx="300" cy="300" r="272" pathLength="360" />
        <circle className="hud-dial major" cx="300" cy="300" r="272" pathLength="360" />
        <circle className="hud-arc" cx="300" cy="300" r="288" pathLength="360" />
        <g className="hud-circuit">
          <path d="M108 108 62 62H-60M92 492 48 536H-110" />
          <path className="pulse" pathLength="100" d="M108 108 62 62H-60" />
          <path className="pulse" pathLength="100" d="M92 492 48 536H-110" />
          <circle cx="-60" cy="62" r="5" />
          <circle cx="-110" cy="536" r="5" />
        </g>
      </svg>
      {children}
    </div>
  );
}
