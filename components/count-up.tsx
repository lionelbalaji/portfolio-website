"use client";

import { useEffect, useState } from "react";
import { isBooting, prefersStill, wait } from "@/lib/motion";

/** Counts up from zero during the start-up, in step with the project blocks. */
export function CountUp({ to }: { to: number }) {
  const [shown, setShown] = useState(to);

  useEffect(() => {
    if (prefersStill() || !isBooting()) return;
    const controller = new AbortController();

    (async () => {
      for (let value = 0; value <= to; value++) {
        setShown(value);
        if (!(await wait(value === 0 ? 1500 : 170, controller.signal))) return;
      }
    })();

    return () => controller.abort();
  }, [to]);

  return (
    <>
      <span className="sr-only">{to}</span>
      <span aria-hidden="true">{shown}</span>
    </>
  );
}
