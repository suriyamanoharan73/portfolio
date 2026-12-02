import type { ApiRequest, ApiResponse } from '../_lib/github.js';
import { USERNAME, CACHE_CONTROL, ghRest } from '../_lib/github.js';

export default async function handler(_req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    const r = await ghRest(`/users/${USERNAME}`);
    if (!r.ok) {
      res.status(r.status === 404 ? 404 : 502).json({ error: 'GitHub API error' });
      return;
    }
    const raw = await r.json() as {
      login: string;
      avatar_url: string;
      html_url: string;
      public_repos: number;
      followers: number;
      following: number;
    };
    res.setHeader('Cache-Control', CACHE_CONTROL);
    res.status(200).json({
      login: raw.login,
      avatarUrl: raw.avatar_url,
      htmlUrl: raw.html_url,
      publicRepos: raw.public_repos,
      followers: raw.followers,
      following: raw.following,
    });
  } catch (err) {
    console.error('[github/profile]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
