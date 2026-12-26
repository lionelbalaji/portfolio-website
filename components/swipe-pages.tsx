"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { pages } from "@/lib/pages";

/** Matches the phone layout in globals.css. */
const PHONE = "(max-width: 47.5rem)";
/** Browsers use the screen edges for their own back gesture. */
const EDGE = 24;
/** How far, or how fast in px per ms, a swipe must go to change the page. */
const DISTANCE = 0.25;
const SPEED = 0.35;

/**
 * On phones, a sideways swipe moves to the next or previous page in the menu. The page
 * follows the finger, and the name of the page that comes next shows at the side.
 */
export function SwipePages() {
  const router = useRouter();
  const pathname = usePathname();
  const hint = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = document.getElementById("main");
    const label = hint.current;
    const current = pages.findIndex((page) => page.href === pathname);
    if (!main || !label || current < 0) return;

    let start: { id: number; x: number; y: number; time: number } | null = null;
    let swiping = false;

    const move = (offset: number) => {
      const next = pages[current + (offset < 0 ? 1 : -1)];
      // The first and last page give a little, then hold.
      main.style.translate = `${next ? offset : offset * 0.2}px`;
      label.textContent = next?.label ?? "";
      label.dataset.side = offset < 0 ? "right" : "left";
      label.style.setProperty("--pull", `${Math.min(Math.abs(offset) / (innerWidth * DISTANCE), 1)}`);
    };

    const settle = () => {
      main.classList.add("swipe-settle");
      main.style.translate = "";
      label.style.setProperty("--pull", "0");
    };

    const down = (event: PointerEvent) => {
      document.documentElement.style.removeProperty("--swiped");
      if (!event.isPrimary) {
        // A second finger means a pinch, not a swipe.
        if (swiping) settle();
        start = null;
        swiping = false;
        return;
      }
      const zoomed = (visualViewport?.scale ?? 1) > 1.01;
      const atEdge = event.clientX < EDGE || event.clientX > innerWidth - EDGE;
      if (event.pointerType !== "touch" || !matchMedia(PHONE).matches || zoomed || atEdge) return;
      start = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
      main.classList.remove("swipe-settle");
    };

    const drag = (event: PointerEvent) => {
      if (event.pointerId !== start?.id) return;
      const x = event.clientX - start.x;
      if (!swiping && Math.abs(x) > 10 && Math.abs(x) > Math.abs(event.clientY - start.y) * 1.2) {
        swiping = true;
      }
      if (swiping) move(x);
    };

    const up = (event: PointerEvent) => {
      if (event.pointerId !== start?.id) return;
      const x = event.clientX - start.x;
      const speed = Math.abs(x) / Math.max(event.timeStamp - start.time, 1);
      const next = pages[current + (x < 0 ? 1 : -1)];
      const far = Math.abs(x) > innerWidth * DISTANCE || (speed > SPEED && Math.abs(x) > 40);
      const change = swiping && event.type === "pointerup" && next && far;
      if (change) {
        label.style.setProperty("--pull", "0");
        // The page transition carries on from where the finger let go.
        document.documentElement.style.setProperty("--swiped", `${Math.abs(x)}px`);
        router.push(next.href, { transitionTypes: [x < 0 ? "nav-forward" : "nav-back"] });
      } else if (swiping) {
        settle();
      }
      start = null;
      swiping = false;
    };

    addEventListener("pointerdown", down);
    addEventListener("pointermove", drag);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    return () => {
      removeEventListener("pointerdown", down);
      removeEventListener("pointermove", drag);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
  }, [pathname, router]);

  return <div ref={hint} className="swipe-hint" aria-hidden="true" />;
}
