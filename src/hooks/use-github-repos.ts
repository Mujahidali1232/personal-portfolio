import { useEffect, useState } from "react";
import { GITHUB_API, SNAPSHOT, fromApi, selectMissingRepos, type Repo } from "@/data/github";

const CACHE_KEY = "gh-repos-v1";
const CACHE_TTL = 30 * 60 * 1000; // 30 min — keeps well inside the API's 60 req/hour limit

type Source = "snapshot" | "live";

function readCache(): Repo[] | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, repos } = JSON.parse(raw) as { at: number; repos: Repo[] };
    return Date.now() - at < CACHE_TTL ? repos : null;
  } catch {
    return null;
  }
}

/**
 * Returns public repos that are not already shown elsewhere on the site.
 * Starts from the bundled snapshot, then refreshes from the GitHub API.
 */
export function useGithubRepos() {
  const [repos, setRepos] = useState<Repo[]>(() => selectMissingRepos(readCache() ?? SNAPSHOT.repos));
  const [source, setSource] = useState<Source>(() => (readCache() ? "live" : "snapshot"));

  useEffect(() => {
    if (readCache()) return;
    const ctrl = new AbortController();

    fetch(GITHUB_API, { headers: { Accept: "application/vnd.github+json" }, signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`GitHub API ${res.status}`))))
      .then((data: unknown) => {
        if (!Array.isArray(data)) return;
        const all = data.map(fromApi);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos: all }));
        } catch {
          /* storage unavailable — fine */
        }
        setRepos(selectMissingRepos(all));
        setSource("live");
      })
      .catch(() => {
        /* offline or rate-limited: keep the snapshot */
      });

    return () => ctrl.abort();
  }, []);

  return { repos, source, syncedAt: SNAPSHOT.syncedAt };
}
