"use client";

import { useEffect } from "react";

/** Long enough for every start-up animation in globals.css to finish. */
const BOOT_MS = 4500;

/** The scan line, and the timer that ends the start-up so later page changes skip it. */
export function BootSequence() {
  useEffect(() => {
    const timer = setTimeout(() => document.body.classList.remove("boot"), BOOT_MS);
    return () => clearTimeout(timer);
  }, []);

  return <div className="scan" aria-hidden="true" />;
}
