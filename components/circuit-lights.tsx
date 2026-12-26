"use client";

import { useEffect, useRef } from "react";
import { isBooting, prefersStill } from "@/lib/motion";

/** Matches the 3rem background grid in globals.css. */
const CELL = 48;
const TRAIL = 34;
/** Theme variables from globals.css. The main colour is listed twice, so it leads. */
const COLOURS = ["--main", "--main", "--company", "--personal"];
const DIRECTIONS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
] as const;

const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];

const createLight = (width: number, height: number) => ({
  x: Math.round((Math.random() * width) / CELL) * CELL,
  y: Math.round((Math.random() * height) / CELL) * CELL,
  direction: pick(DIRECTIONS) as readonly [number, number],
  travelled: 0,
  speed: 90 + Math.random() * 110,
  colour: getComputedStyle(document.documentElement).getPropertyValue(pick(COLOURS)),
  trail: [] as [number, number][],
});

/** Small lights that run along the background grid and turn at its corners. */
export function CircuitLights() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || prefersStill()) return;

    let width = 0;
    let height = 0;
    let lights: ReturnType<typeof createLight>[] = [];

    const fit = () => {
      // Phones resize the window when the address bar hides, so only a new width starts over.
      const restart = innerWidth !== width;
      const ratio = Math.min(devicePixelRatio, 2);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (restart) {
        const count = Math.max(7, Math.floor((width * height) / 70000));
        lights = Array.from({ length: count }, () => createLight(width, height));
      }
    };

    const draw = (seconds: number) => {
      context.clearRect(0, 0, width, height);
      lights = lights.map((light) => {
        const step = Math.min(light.speed * seconds, CELL - light.travelled);
        light.x += light.direction[0] * step;
        light.y += light.direction[1] * step;
        light.travelled += step;
        light.trail.push([light.x, light.y]);
        if (light.trail.length > TRAIL) light.trail.shift();

        if (light.travelled >= CELL - 0.01) {
          light.travelled = 0;
          light.x = Math.round(light.x / CELL) * CELL;
          light.y = Math.round(light.y / CELL) * CELL;
          if (Math.random() < 0.35) {
            const turn = pick([1, -1]);
            light.direction = light.direction[0] ? [0, turn] : [turn, 0];
          }
        }

        context.lineWidth = 1.6;
        context.strokeStyle = light.colour;
        context.fillStyle = light.colour;
        for (let i = 1; i < light.trail.length; i++) {
          context.globalAlpha = (i / light.trail.length) * 0.7;
          context.beginPath();
          context.moveTo(...light.trail[i - 1]);
          context.lineTo(...light.trail[i]);
          context.stroke();
        }
        context.globalAlpha = 0.25;
        context.beginPath();
        context.arc(light.x, light.y, 6, 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = 1;
        context.fillStyle = "white";
        context.beginPath();
        context.arc(light.x, light.y, 1.9, 0, Math.PI * 2);
        context.fill();

        const outside =
          light.x < -CELL || light.y < -CELL || light.x > width + CELL || light.y > height + CELL;
        return outside ? createLight(width, height) : light;
      });
    };

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      draw(Math.min((now - last) / 1000, 0.05));
      last = now;
      frame = requestAnimationFrame(tick);
    };

    fit();
    addEventListener("resize", fit);
    // During the start-up, wait until the scan line has passed.
    const start = setTimeout(
      () => {
        frame = requestAnimationFrame(tick);
      },
      isBooting() ? 1400 : 0,
    );

    return () => {
      clearTimeout(start);
      cancelAnimationFrame(frame);
      removeEventListener("resize", fit);
    };
  }, []);

  return <canvas ref={ref} className="circuit-lights" aria-hidden="true" />;
}
