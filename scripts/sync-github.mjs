#!/usr/bin/env node
/**
 * Refreshes src/data/github-snapshot.json from the public GitHub API.
 *
 *   npm run sync:github
 *
 * The snapshot is what the site shows instantly (and what search engines see);
 * the browser then refreshes it live from the API so newly published repos
 * appear automatically. Demo links ("homepage" on GitHub) are only marked as
 * verified here after they respond with HTTP 200 and are not a Vercel login wall.
 */
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const USER = "Mujahidali1232";
const API = `https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`;
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "github-snapshot.json");

async function verify(url) {
  if (!url) return false;
  try {
    const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15000) });
    if (!res.ok) return false;
    const html = await res.text();
    return !/log in to vercel/i.test(html);
  } catch {
    return false;
  }
}

const res = await fetch(API, { headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-sync" } });
if (!res.ok) {
  console.error(`GitHub API error ${res.status}: ${await res.text()}`);
  process.exit(1);
}
const repos = await res.json();

const out = [];
for (const r of repos) {
  const homepage = (r.homepage || "").trim() || null;
  const homepageVerified = await verify(homepage);
  out.push({
    name: r.name,
    description: r.description,
    language: r.language,
    stars: r.stargazers_count,
    url: r.html_url,
    homepage,
    homepageVerified,
    fork: r.fork,
    archived: r.archived,
    pushedAt: r.pushed_at,
    updatedAt: r.updated_at,
  });
  console.log(`${homepageVerified ? "✓" : homepage ? "✗" : "·"} ${r.name}${homepage ? `  ${homepage}` : ""}`);
}

await writeFile(OUT, JSON.stringify({ syncedAt: new Date().toISOString(), repos: out }, null, 2) + "\n");
console.log(`\nWrote ${out.length} repositories to ${path.relative(process.cwd(), OUT)}`);
