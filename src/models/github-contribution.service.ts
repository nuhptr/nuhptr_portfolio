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

interface RawContributionResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

/**
 * Groups flat daily contribution records into seven-day week columns.
 */
function groupIntoWeeks(days: ContributionDay[]): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  for (let dayIndex = 0; dayIndex < days.length; dayIndex += 7) {
    weeks.push(days.slice(dayIndex, dayIndex + 7));
  }
  return weeks;
}

/**
 * Fetches the last year of public GitHub contributions for the given username.
 */
export async function fetchGitHubContributions(
  username: string,
): Promise<GitHubContributionSummary | null> {
  if (!username.trim()) return null;
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    );
    if (!response.ok) return null;
    const payload = (await response.json()) as RawContributionResponse;
    const contributions = payload.contributions ?? [];
    const totalContributions =
      payload.total?.lastYear ??
      contributions.reduce((runningTotal, day) => runningTotal + day.count, 0);

    return {
      username,
      totalContributions,
      weeks: groupIntoWeeks(contributions.slice(-364)),
    };
  } catch {
    return null;
  }
}
