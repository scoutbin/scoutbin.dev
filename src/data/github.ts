import { createHash } from "node:crypto";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { org } from "./site.ts";

const API = `https://api.github.com/repos${new URL(org).pathname}`;
const ATTEMPTS = 2;
// The unauthenticated API allows 60 requests an hour and a build makes about
// 16, so responses are reused for 30 minutes. When GitHub refuses a request,
// an older copy is used instead of failing the build.
const CACHE_DIR = "node_modules/.cache/github";
const CACHE_TTL_MS = 30 * 60 * 1000;

export type RepoInfo = {
  stars: number;
  version: string | null;
};

const JSON_TYPE = "application/vnd.github+json";
const RAW_TYPE = "application/vnd.github.raw+json";

const headers: Record<string, string> = {
  "User-Agent": "scoutbin.dev-build",
};
if (process.env.GITHUB_TOKEN)
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

type Cached = { body: string; fresh: boolean };

async function readCache(file: string): Promise<Cached | undefined> {
  try {
    const { mtimeMs } = await stat(file);
    const body = await readFile(file, "utf8");
    return { body, fresh: Date.now() - mtimeMs < CACHE_TTL_MS };
  } catch {
    return undefined;
  }
}

async function request(path: string, accept: string): Promise<string> {
  const url = `${API}/${path}`;
  const file = join(
    CACHE_DIR,
    createHash("sha256").update(`${accept} ${url}`).digest("hex"),
  );
  const cached = await readCache(file);
  if (cached?.fresh) return cached.body;
  let failure: Error | undefined;
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { ...headers, Accept: accept },
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) {
        const body = await res.text();
        await mkdir(CACHE_DIR, { recursive: true });
        await writeFile(file, body);
        return body;
      }
      failure = new Error(
        `GitHub request failed: ${url} returned ${res.status}`,
      );
      if (res.status < 500) break;
    } catch (error) {
      failure = new Error(`GitHub request failed: ${url}`, { cause: error });
    }
  }
  if (cached) {
    console.warn(`${failure?.message}; using a cached copy`);
    return cached.body;
  }
  throw failure;
}

async function get<T>(path: string): Promise<T> {
  return JSON.parse(await request(path, JSON_TYPE)) as T;
}

export async function fetchReadme(name: string): Promise<string> {
  return request(`${name}/readme`, RAW_TYPE);
}

async function load(name: string): Promise<[string, RepoInfo]> {
  const [repo, releases] = await Promise.all([
    get<{ stargazers_count: number }>(name),
    get<{ tag_name: string; prerelease: boolean }[]>(
      `${name}/releases?per_page=100`,
    ),
  ]);
  const latest = releases.find((release) => !release.prerelease);
  return [
    name,
    {
      stars: repo.stargazers_count,
      version: latest?.tag_name ?? null,
    },
  ];
}

export async function fetchRepos(
  names: string[],
): Promise<Record<string, RepoInfo>> {
  return Object.fromEntries(await Promise.all(names.map(load)));
}
