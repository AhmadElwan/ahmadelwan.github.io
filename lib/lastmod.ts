import { execSync } from "node:child_process";

/** Date of the latest commit at build time, so sitemap and structured data only change when the site does. */
export const lastModified: Date | undefined = (() => {
  try {
    const out = execSync("git log -1 --format=%cI", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
    const date = new Date(out);
    return Number.isNaN(date.getTime()) ? undefined : date;
  } catch {
    return undefined;
  }
})();
