import type { ApiRequest, ApiResponse } from '../_lib/github.js';
import { USERNAME, CACHE_CONTROL, ghGraphQL } from '../_lib/github.js';

const QUERY = `
  query ($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            firstDay
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

interface RawDay { date: string; contributionCount: number }
interface RawWeek { firstDay: string; contributionDays: RawDay[] }

function getLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count === 0) return 0;
  if (count <= 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

function calculateStreaks(weeks: RawWeek[]): { current: number; longest: number } {
  const allDays = weeks
    .flatMap(w => w.contributionDays)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (allDays.length === 0) return { current: 0, longest: 0 };

  // Longest streak
  let longest = 0;
  let run = 0;
  for (const day of allDays) {
    if (day.contributionCount > 0) {
      run++;
      if (run > longest) longest = run;
    } else {
      run = 0;
    }
  }

  // Current streak — go backwards from today
  const todayStr = new Date().toISOString().slice(0, 10);
  const reversed = [...allDays].reverse();
  let current = 0;
  let startIdx = 0;

  // Skip today if it has no contributions yet (don't break streak)
  if (reversed[0]?.date === todayStr && reversed[0].contributionCount === 0) {
    startIdx = 1;
  }

  for (let i = startIdx; i < reversed.length; i++) {
    if (reversed[i].contributionCount > 0) {
      current++;
    } else {
      break;
    }
  }

  return { current, longest };
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  const yearParam = req.query['year'];
  const requestedYear = typeof yearParam === 'string' ? parseInt(yearParam, 10) : NaN;
  const currentYear = new Date().getFullYear();
  const year = isNaN(requestedYear) || requestedYear < 2008 || requestedYear > currentYear
    ? currentYear
    : requestedYear;

  const from = `${year}-01-01T00:00:00Z`;
  const to = year === currentYear
    ? new Date().toISOString()
    : `${year}-12-31T23:59:59Z`;

  try {
    const r = await ghGraphQL(QUERY, { login: USERNAME, from, to });
    if (!r.ok) {
      const code = r.status === 401 ? 503 : 502;
      res.status(code).json({ error: r.status === 401 ? 'GitHub token not configured' : 'GitHub API error' });
      return;
    }

    const json = await r.json() as {
      data?: {
        user?: {
          contributionsCollection?: {
            contributionCalendar?: {
              totalContributions: number;
              weeks: RawWeek[];
            };
          };
        };
      };
      errors?: unknown[];
    };

    if (json.errors || !json.data?.user?.contributionsCollection?.contributionCalendar) {
      res.status(502).json({ error: 'GitHub GraphQL error' });
      return;
    }

    const calendar = json.data.user.contributionsCollection.contributionCalendar;
    const { current, longest } = calculateStreaks(calendar.weeks);

    const weeks = calendar.weeks.map(w => ({
      firstDay: w.firstDay,
      days: w.contributionDays.map(d => ({
        date: d.date,
        count: d.contributionCount,
        level: getLevel(d.contributionCount),
      })),
    }));

    res.setHeader('Cache-Control', CACHE_CONTROL);
    res.status(200).json({
      year,
      totalContributions: calendar.totalContributions,
      currentStreak: current,
      longestStreak: longest,
      weeks,
    });
  } catch (err) {
    console.error('[github/contributions]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
