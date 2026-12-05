import { org } from "./site.ts";

const API = `https://api.github.com/repos${new URL(org).pathname}`;
const ATTEMPTS = 2;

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

async function request(path: string, accept: string): Promise<Response> {
  const url = `${API}/${path}`;
  let failure: Error | undefined;
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { ...headers, Accept: accept },
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) return res;
      failure = new Error(
        `GitHub request failed: ${url} returned ${res.status}`,
      );
      if (res.status < 500) break;
    } catch (error) {
      failure = new Error(`GitHub request failed: ${url}`, { cause: error });
    }
  }
  throw failure;
}

async function get<T>(path: string): Promise<T> {
  return (await (await request(path, JSON_TYPE)).json()) as T;
}

export async function fetchReadme(name: string): Promise<string> {
  return (await request(`${name}/readme`, RAW_TYPE)).text();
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
