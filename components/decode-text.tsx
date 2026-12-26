"use client";

import { useEffect, useState } from "react";
import { isBooting, prefersStill, wait } from "@/lib/motion";

const MARKS = "01<>/{}#$%&*+=";

const scramble = (text: string, settled: number) =>
  [...text]
    .map((char, index) =>
      char === " " || index < settled ? char : MARKS[Math.floor(Math.random() * MARKS.length)],
    )
    .join("");

/** Text that decodes itself from random symbols. Screen readers get the plain text. */
export function DecodeText({ children }: { children: string }) {
  const [shown, setShown] = useState(children);

  useEffect(() => {
    if (prefersStill()) return;
    const controller = new AbortController();
    const steps = isBooting() ? 26 : 14;

    (async () => {
      for (let step = 0; step <= steps; step++) {
        setShown(scramble(children, (step / steps) * children.length));
        if (!(await wait(45, controller.signal))) return;
      }
    })();

    return () => controller.abort();
  }, [children]);

  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">{shown}</span>
    </>
  );
}
