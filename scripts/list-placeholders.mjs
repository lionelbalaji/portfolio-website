// Lists every "[Add ...]" placeholder and missing personal project image in content/site.ts.
import { site } from "../content/site.ts";

const missing = [];
const walk = (value, path) => {
  if (typeof value === "string" && value.startsWith("[Add ")) {
    missing.push(`${path}: ${value}`);
  } else if (value !== null && typeof value === "object") {
    if (value.kind === "personal" && value.image === null) missing.push(`${path}: no image yet`);
    for (const [key, child] of Object.entries(value)) {
      walk(child, path ? `${path}.${key}` : key);
    }
  }
};
walk(site, "");

console.log(missing.length ? missing.join("\n") : "No placeholders left.");
if (missing.length) console.log(`\n${missing.length} placeholders left in content/site.ts`);
