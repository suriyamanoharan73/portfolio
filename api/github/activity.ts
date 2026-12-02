import type { ApiRequest, ApiResponse } from '../_lib/github.js';
import { USERNAME, CACHE_CONTROL, ghRest } from '../_lib/github.js';

function extractDetail(type: string, payload: Record<string, unknown>): string {
  switch (type) {
    case 'PushEvent': {
      const commits = Array.isArray(payload['commits']) ? payload['commits'] as unknown[] : [];
      const count = commits.length;
      return `Pushed ${count} commit${count !== 1 ? 's' : ''}`;
    }
    case 'CreateEvent': {
      const refType = typeof payload['ref_type'] === 'string' ? payload['ref_type'] : 'repository';
      const ref = typeof payload['ref'] === 'string' ? payload['ref'] : '';
      return ref ? `Created ${refType} "${ref}"` : `Created ${refType}`;
    }
    case 'PullRequestEvent': {
      const action = typeof payload['action'] === 'string' ? payload['action'] : 'updated';
      return `${action.charAt(0).toUpperCase() + action.slice(1)} pull request`;
    }
    case 'IssuesEvent': {
      const action = typeof payload['action'] === 'string' ? payload['action'] : 'updated';
      return `${action.charAt(0).toUpperCase() + action.slice(1)} issue`;
    }
    case 'IssueCommentEvent':
      return 'Commented on issue';
    case 'WatchEvent':
      return 'Starred repository';
    case 'ForkEvent':
      return 'Forked repository';
    case 'DeleteEvent': {
      const refType = typeof payload['ref_type'] === 'string' ? payload['ref_type'] : 'ref';
      return `Deleted ${refType}`;
    }
    case 'ReleaseEvent':
      return 'Published release';
    case 'PublicEvent':
      return 'Made repository public';
    default:
      return 'GitHub activity';
  }
}

export default async function handler(_req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    const r = await ghRest(`/users/${USERNAME}/events/public?per_page=30`);
    if (!r.ok) {
      res.status(r.status === 404 ? 404 : 502).json({ error: 'GitHub API error' });
      return;
    }
    const raw = await r.json() as Array<{
      id: string;
      type: string;
      repo: { name: string; url: string };
      payload: Record<string, unknown>;
      created_at: string;
    }>;

    const events = raw.slice(0, 20).map(e => ({
      id: e.id,
      type: e.type ?? 'UnknownEvent',
      repoName: e.repo?.name ?? '',
      repoUrl: `https://github.com/${e.repo?.name ?? ''}`,
      createdAt: e.created_at,
      detail: extractDetail(e.type ?? '', e.payload ?? {}),
    }));

    res.setHeader('Cache-Control', CACHE_CONTROL);
    res.status(200).json({ events });
  } catch (err) {
    console.error('[github/activity]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
