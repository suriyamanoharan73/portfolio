import type { GithubProfile, GithubContributions, GithubRepository, GithubActivity } from '../types/github';

const TTL = 60 * 60 * 1000; // 1 hour

interface CacheEntry { data: unknown; ts: number }
const cache = new Map<string, CacheEntry>();

function fresh(key: string): boolean {
  const e = cache.get(key);
  return !!e && Date.now() - e.ts < TTL;
}

function read<T>(key: string): T {
  return (cache.get(key) as CacheEntry).data as T;
}

async function call<T>(key: string, path: string): Promise<T> {
  if (fresh(key)) return read<T>(key);
  const res = await fetch(path);
  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as { error?: string };
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }
  const data = await res.json() as T;
  cache.set(key, { data, ts: Date.now() });
  return data;
}

export function fetchProfile(): Promise<GithubProfile> {
  return call<GithubProfile>('profile', '/api/github/profile');
}

export function fetchContributions(year: number): Promise<GithubContributions> {
  return call<GithubContributions>(`contributions-${year}`, `/api/github/contributions?year=${year}`);
}

export function fetchRepositories(): Promise<GithubRepository[]> {
  return call<GithubRepository[]>('repositories', '/api/github/repositories');
}

export function fetchActivity(): Promise<GithubActivity> {
  return call<GithubActivity>('activity', '/api/github/activity');
}
