import type { ApiRequest, ApiResponse } from '../_lib/github.js';
import { USERNAME, CACHE_CONTROL, ghRest } from '../_lib/github.js';

export default async function handler(_req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    const r = await ghRest(`/users/${USERNAME}/repos?sort=updated&per_page=100&type=public`);
    if (!r.ok) {
      res.status(r.status === 404 ? 404 : 502).json({ error: 'GitHub API error' });
      return;
    }
    const raw = await r.json() as Array<{
      id: number;
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      updated_at: string;
      html_url: string;
      fork: boolean;
      visibility: string;
    }>;

    const repos = raw.map(repo => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      updatedAt: repo.updated_at,
      htmlUrl: repo.html_url,
      fork: repo.fork,
      visibility: repo.visibility,
    }));

    res.setHeader('Cache-Control', CACHE_CONTROL);
    res.status(200).json(repos);
  } catch (err) {
    console.error('[github/repositories]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
