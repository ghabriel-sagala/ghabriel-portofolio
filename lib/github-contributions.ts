export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface GitHubContributions {
  total: number;
  activeDays: number;
  latestDate: string;
  contributions: GitHubContributionDay[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isContributionLevel(value: unknown): value is ContributionLevel {
  return value === 0 || value === 1 || value === 2 || value === 3 || value === 4;
}

function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === value
  );
}

function isContributionDay(value: unknown): value is GitHubContributionDay {
  return (
    isRecord(value) &&
    isDate(value.date) &&
    typeof value.count === "number" &&
    Number.isInteger(value.count) &&
    value.count >= 0 &&
    isContributionLevel(value.level)
  );
}

function isFiniteNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

/**
 * Normalizes both the jogruber payload shape (`{ total: { lastYear }, contributions }`)
 * and the GraphQL-derived payload (`{ total, activeDays, latestDate, contributions }`).
 */
export function normalizeGitHubContributions(
  value: unknown,
): GitHubContributions | null {
  if (!isRecord(value)) return null;

  let total: number | null = null;
  let activeDays: number | null = null;
  let latestDate: string | null = null;

  if (isFiniteNonNegativeInteger(value.total)) {
    total = value.total;
  } else if (isRecord(value.total) && isFiniteNonNegativeInteger(value.total.lastYear)) {
    total = value.total.lastYear;
  }

  if (isFiniteNonNegativeInteger(value.activeDays)) {
    activeDays = value.activeDays;
  }

  if (isDate(value.latestDate)) {
    latestDate = value.latestDate;
  }

  if (!Array.isArray(value.contributions)) return null;

  const contributions = value.contributions
    .map((day) => {
      if (isContributionDay(day)) return day;

      // Tolerate raw calendar days without a level.
      if (isRecord(day) && isDate(day.date) && isFiniteNonNegativeInteger(day.count)) {
        const count = day.count;
        return { date: day.date, count, level: levelFor(count) };
      }
      return null;
    })
    .filter((day): day is GitHubContributionDay => day !== null);

  if (contributions.length === 0) return null;

  if (total === null) {
    total = contributions.reduce((sum, day) => sum + day.count, 0);
  }

  if (activeDays === null) {
    activeDays = contributions.filter((day) => day.count > 0).length;
  }

  if (latestDate === null) {
    latestDate = contributions.reduce(
      (latest, day) => (day.date > latest ? day.date : latest),
      contributions[0]?.date ?? "",
    );
  }

  return { total, activeDays, latestDate, contributions };
}

export function isGitHubContributions(
  value: unknown,
): value is GitHubContributions {
  return normalizeGitHubContributions(value) !== null;
}

function levelFor(count: number): ContributionLevel {
  if (count === 0) return 0;
  if (count <= 1) return 1;
  if (count <= 3) return 2;
  if (count <= 7) return 3;
  return 4;
}