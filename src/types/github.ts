export interface GithubProfile {
  login: string;
  avatarUrl: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  firstDay: string;
  days: ContributionDay[];
}

export interface GithubContributions {
  year: number;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  weeks: ContributionWeek[];
}

export interface GithubRepository {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  htmlUrl: string;
  fork: boolean;
  visibility: string;
}

export interface ActivityEvent {
  id: string;
  type: string;
  repoName: string;
  repoUrl: string;
  createdAt: string;
  detail: string;
}

export interface GithubActivity {
  events: ActivityEvent[];
}
