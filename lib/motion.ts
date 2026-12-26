/** True while the start-up sequence is playing, which is once per full page load. */
export const isBooting = () => document.body.classList.contains("boot");

export const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A timer that resolves to false once the signal is aborted. */
export const wait = (ms: number, signal: AbortSignal) =>
  new Promise<boolean>((resolve) => setTimeout(() => resolve(!signal.aborted), ms));
