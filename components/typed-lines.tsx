"use client";

import { useEffect, useState } from "react";
import { isBooting, prefersStill, wait } from "@/lib/motion";

/** Types each line in turn, for as long as the page is open. The first line is the real job title. */
export function TypedLines({ lines }: { lines: string[] }) {
  const [shown, setShown] = useState(lines[0]);

  useEffect(() => {
    if (prefersStill()) return;
    const controller = new AbortController();
    const { signal } = controller;

    const type = async (line: string) => {
      for (let end = 1; end <= line.length; end++) {
        setShown(line.slice(0, end));
        if (!(await wait(55, signal))) return false;
      }
      return true;
    };
    const erase = async (line: string) => {
      for (let end = line.length - 1; end >= 0; end--) {
        setShown(line.slice(0, end));
        if (!(await wait(26, signal))) return false;
      }
      return wait(250, signal);
    };

    (async () => {
      if (isBooting()) {
        setShown("");
        if (!(await wait(900, signal))) return;
        if (!(await type(lines[0]))) return;
      }
      for (let index = 0; ; index = (index + 1) % lines.length) {
        if (!(await wait(index === 0 ? 4000 : 2200, signal))) return;
        if (!(await erase(lines[index]))) return;
        if (!(await type(lines[(index + 1) % lines.length]))) return;
      }
    })();

    return () => controller.abort();
  }, [lines]);

  return (
    <>
      <span className="sr-only">{lines[0]}</span>
      <span className="typed" aria-hidden="true">
        {shown}
      </span>
    </>
  );
}
