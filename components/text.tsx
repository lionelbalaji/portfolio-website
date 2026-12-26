import { isPlaceholder } from "@/lib/content";

/** Renders content text, with a dashed outline when it is still a placeholder. */
export function Text({ children }: { children: string }) {
  if (!isPlaceholder(children)) return children;
  return <span className="todo">{children.slice(1, -1)}</span>;
}
