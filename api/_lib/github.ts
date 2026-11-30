export const USERNAME = 'suriyamanoharan73';
export const CACHE_CONTROL = 'public, s-maxage=3600, stale-while-revalidate=3600';

export interface ApiRequest {
  query: Partial<Record<string, string | string[]>>;
}

export interface ApiResponse {
  status(code: number): ApiResponse;
  json(body: unknown): ApiResponse;
  setHeader(name: string, value: string): ApiResponse;
}

export function githubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'portfolio-suriyamanoharan73',
  };
  const token = process.env['GITHUB_TOKEN'];
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

export async function ghRest(path: string): Promise<Response> {
  return fetch(`https://api.github.com${path}`, { headers: githubHeaders() });
}

export async function ghGraphQL(query: string, variables: Record<string, unknown>): Promise<Response> {
  return fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...githubHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
}
