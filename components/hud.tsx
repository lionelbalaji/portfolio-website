import type { ReactNode } from "react";

/** A hexagon with its point at the top, as an SVG path. */
const hexagon = (radius: number, x = 300, y = 318) => {
  const corners = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i;
    return `${(x + radius * Math.sin(angle)).toFixed(1)} ${(y - radius * Math.cos(angle)).toFixed(1)}`;
  });
  return `M${corners.join(" ")}Z`;
};

/** Small hexagons around the frame: radius, x, y. */
const CELLS = [
  [30, 52, 96],
  [20, 104, 66],
  [34, 556, 470],
  [22, 500, 536],
  [18, 560, 120],
  [20, 40, 520],
];

/**
 * The hexagon frame around the dashboard photo. The lower edge is drawn again on top,
 * so the shoulders stay inside the frame while the head stands out of it.
 */
export function Hud({ children }: { children: ReactNode }) {
  return (
    <div className="hud">
      <svg className="hud-back" viewBox="0 0 600 600" aria-hidden="true">
        <path className="hud-fill" d={hexagon(240)} />
        <path className="hud-outer" d={hexagon(276)} />
        <path className="hud-trace" pathLength="100" d={hexagon(276)} />
        {CELLS.map(([radius, x, y], i) => (
          <path
            key={i}
            className="hud-cell"
            style={{ animationDelay: `${i * -0.7}s` }}
            d={hexagon(radius, x, y)}
          />
        ))}
        <path className="hud-edge" d={hexagon(240)} />
      </svg>
      {children}
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <path className="hud-edge" d="M92.2 380V438L300 558 507.8 438V380" />
      </svg>
    </div>
  );
}
