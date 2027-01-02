/**
 * Represents a single day's contribution count and intensity level (0–4).
 */
export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

/**
 * Represents the 52-week GitHub contribution matrix and annual total.
 */
export interface GitHubContributionSummary {
  username: string;
  totalContributions: number;
  weeks: ContributionDay[][];
}
