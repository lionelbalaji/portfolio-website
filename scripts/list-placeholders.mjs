// Lists every "[Add ...]" placeholder and missing project image in content/site.ts.
import { site } from "../content/site.ts";

const missing = [];
const walk = (value, path) => {
  if (typeof value === "string" && value.startsWith("[Add ")) {
    missing.push(`${path}: ${value}`);
  } else if (value === null) {
    missing.push(`${path}: no image yet`);
  } else if (typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      walk(child, path ? `${path}.${key}` : key);
    }
  }
};
walk(site, "");

console.log(missing.length ? missing.join("\n") : "No placeholders left.");
if (missing.length) console.log(`\n${missing.length} placeholders left in content/site.ts`);
