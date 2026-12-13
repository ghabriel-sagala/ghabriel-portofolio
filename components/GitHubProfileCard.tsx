"use client";

import { ExternalLink, GitFork, Star, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  isGitHubContributions,
  type GitHubContributionDay,
  type GitHubContributions as GitHubContributionsData,
} from "@/lib/github-contributions";
import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
  html_url: string;
}

function GitHubIcon({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z" />
    </svg>
  );
}

function formatRelativeTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;

  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 30) return `${days}d ago`;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function groupContributionsIntoWeeks(
  contributions: GitHubContributionDay[],
): Array<Array<GitHubContributionDay | null>> {
  if (contributions.length === 0) return [];

  const sorted = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
  const firstDate = new Date(`${sorted[0].date}T00:00:00.000Z`);
  const days: Array<GitHubContributionDay | null> = [];

  for (let index = 0; index < firstDate.getUTCDay(); index += 1) {
    days.push(null);
  }

  days.push(...sorted);

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  return Array.from({ length: days.length / 7 }, (_, index) =>
    days.slice(index * 7, index * 7 + 7),
  );
}

const activityMonthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

function getMonthLabels(
  weeks: Array<Array<GitHubContributionDay | null>>,
): string[] {
  let previousMonth = -1;

  return weeks.map((week) => {
    const firstDay = week.find(
      (day): day is GitHubContributionDay => day !== null,
    );
    if (!firstDay) return "";

    const date = new Date(`${firstDay.date}T00:00:00.000Z`);
    const month = date.getUTCMonth();
    if (month === previousMonth) return "";

    previousMonth = month;
    return activityMonthFormatter.format(date);
  });
}

const contributionLevelClasses: Record<number, string> = {
  0: "bg-[#0D1914]",
  1: "bg-emerald-950",
  2: "bg-emerald-700",
  3: "bg-[#10B981]",
  4: "bg-[#34D399] shadow-[0_0_6px_rgba(52,211,153,0.6)]",
};

const contributionLevels = [0, 1, 2, 3, 4];

function GitHubActivityWidget({
  total,
  activeDays,
  latestPush,
  contributions,
  isLoading,
  error,
  onRetry,
}: {
  total: number;
  activeDays: number;
  latestPush: string;
  contributions: GitHubContributionDay[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setNow(Date.now());
    const intervalId = window.setInterval(() => setNow(Date.now()), 60 * 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const latestDate = contributions.reduce(
    (latest, day) => (day.date > latest ? day.date : latest),
    "",
  );
  const latestContribution = latestDate || latestPush;
  const latestLabel = useMemo(
    () => (latestContribution ? formatRelativeTime(latestContribution) : ""),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [latestContribution, now],
  );

  const weeks = useMemo(
    () => groupContributionsIntoWeeks(contributions),
    [contributions],
  );

  return (
    <div
      className="rounded-xl border border-emerald-500/20 bg-gradient-to-br from-[#060D0A] via-[#091812] to-[#0C241B] p-4 sm:p-6"
      aria-labelledby="github-activity-title"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <GitHubIcon size={18} className="text-emerald-400" />
          <div className="min-w-0">
            <h4
              id="github-activity-title"
              className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-gray-200"
            >
              Engineering Activity &amp; GitHub Contributions
            </h4>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[12px] text-gray-400">
                @ghabriel-sagala
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                <span
                  aria-hidden="true"
                  className="size-1.5 animate-pulse rounded-full bg-emerald-400"
                />
                Live GitHub Sync
              </span>
            </div>
          </div>
        </div>
        <a
          href="https://github.com/ghabriel-sagala"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-emerald-500/30 px-3 py-1 font-mono text-[12px] text-emerald-300 transition-colors hover:bg-emerald-500/10"
        >
          @ghabriel-sagala ↗
        </a>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-emerald-500/15 bg-[#0A1410]/70 p-3">
          <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-gray-400">
            Total Contributions (Last 12 Months)
          </dt>
          <dd className="mt-2">
            <AnimatedCounter
              target={total}
              suffix="+"
              className="font-mono text-2xl font-semibold text-emerald-400"
            />
          </dd>
        </div>
        <div className="rounded-lg border border-emerald-500/15 bg-[#0A1410]/70 p-3">
          <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-gray-400">
            Active Contribution Days
          </dt>
          <dd className="mt-2">
            <AnimatedCounter
              target={activeDays}
              className="font-mono text-2xl font-semibold text-emerald-300"
            />
            <span className="ml-1 font-mono text-[12px] text-gray-400">days</span>
          </dd>
        </div>
        <div className="rounded-lg border border-emerald-500/15 bg-[#0A1410]/70 p-3">
          <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-gray-400">
            Latest Push
          </dt>
          <dd className="mt-2 font-mono text-[15px] font-medium text-gray-200">
            {isLoading ? "Loading..." : latestLabel || "No activity yet"}
          </dd>
        </div>
      </dl>

      <div className="mt-5">
        {isLoading && !contributions.length ? (
          <div
            role="status"
            aria-label="Loading GitHub contribution heatmap"
            className="grid grid-flow-col auto-rows-[0.625rem] gap-1 overflow-x-auto pb-2"
          >
            {Array.from({ length: 26 }).map((_, weekIndex) => (
              <div key={weekIndex} className="grid grid-rows-7 gap-1">
                {Array.from({ length: 7 }).map((_, dayIndex) => (
                  <span
                    key={dayIndex}
                    className="size-2.5 animate-pulse rounded-[2px] bg-emerald-500/10"
                  />
                ))}
              </div>
            ))}
          </div>
        ) : error && !contributions.length ? (
          <div role="alert" className="flex flex-wrap items-center gap-3">
            <p className="text-[13px] text-gray-300">
              {error} Showing the last known values instead.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="rounded-full border border-emerald-500/30 px-3 py-1 font-mono text-[12px] text-emerald-300 transition-colors hover:bg-emerald-500/10"
            >
              Try again
            </button>
          </div>
        ) : contributions.length === 0 ? (
          <p className="text-[13px] text-gray-400">
            No public contributions yet for this period.
          </p>
        ) : (
          <>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-gray-400">
              <span>
                {total} contributions across {contributions.length} days
              </span>
              <span>Last recorded day: {latestDate}</span>
            </div>
            <div
              aria-label={`GitHub contribution heatmap: ${total} contributions`}
              className="grid w-max gap-1 overflow-x-auto pb-1"
              role="img"
            >
              <div className="mb-1 grid auto-cols-[0.625rem] grid-flow-col gap-1 font-mono text-[9px] text-gray-500">
                {getMonthLabels(weeks).map((label, index) => (
                  <span key={`${label}-${index}`} className="whitespace-nowrap">
                    {label}
                  </span>
                ))}
              </div>
              <div className="flex w-max gap-1">
                {weeks.map((week, weekIndex) => (
                  <div
                    key={weekIndex}
                    className="grid w-2.5 shrink-0 grid-rows-7 gap-1"
                  >
                    {week.map((day, dayIndex) =>
                      day ? (
                        <span
                          key={day.date}
                          aria-hidden="true"
                          className={`size-2.5 rounded-[2px] transition-colors ${contributionLevelClasses[day.level]}`}
                          title={`${day.count} contributions on ${day.date}`}
                        />
                      ) : (
                        <span
                          key={`empty-${weekIndex}-${dayIndex}`}
                          aria-hidden="true"
                          className="size-2.5"
                        />
                      ),
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-gray-400">
              <span>Less</span>
              <div className="flex items-center gap-1">
                {contributionLevels.map((level) => (
                  <span
                    key={level}
                    aria-hidden="true"
                    className={`size-2.5 rounded-[2px] ${contributionLevelClasses[level]}`}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const CURATED_PROJECTS = [
  {
    name: "Malang Mbois — Municipal Public Service Platform",
    description:
      "Laravel MVC platform with a real-time Leaflet.js CCTV mapping view, 10+ core modules, and a live REST API.",
    language: "PHP / Blade",
  },
  {
    name: "IoT Edge Monitoring",
    description:
      "Connected hardware-software dashboard that streams sensor data from edge devices into a web interface.",
    language: "TypeScript",
  },
  {
    name: "API Gateway & Cloud Deploy",
    description:
      "Containerized API gateway deployment pattern with monitoring and scalable routing for public services.",
    language: "Docker / CI",
  },
];

export default function GitHubProfileCard() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [contributionData, setContributionData] = useState<GitHubContributionsData | null>(null);
  const [contributionsLoading, setContributionsLoading] = useState(true);
  const [contributionsError, setContributionsError] = useState<string | null>(null);
  const [contributionsRetryKey, setContributionsRetryKey] = useState(0);
  const username = "ghabriel-sagala";
  const refreshIntervalMs = 5 * 60 * 1000;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) throw new Error("Failed to fetch GitHub user data");
        setUser((await userRes.json()) as GitHubUser);
      } catch (loadError) {
        console.error("Could not load GitHub profile.", loadError);
      }
    };

    void fetchProfile();
    const interval = setInterval(fetchProfile, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadContributions() {
      try {
        setContributionsLoading(true);
        setContributionsError(null);

        const response = await fetch("/api/github-contributions");

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}.`);
        }

        const payload: unknown = await response.json();

        if (!isGitHubContributions(payload)) {
          throw new Error("The contribution response has an invalid shape.");
        }

        if (isMounted) setContributionData(payload);
      } catch (loadError) {
        console.error("Could not load GitHub contributions.", loadError);
        if (isMounted) {
          setContributionsError("Contribution data could not be loaded.");
        }
      } finally {
        if (isMounted) setContributionsLoading(false);
      }
    }

    void loadContributions();
    const intervalId = window.setInterval(
      () => void loadContributions(),
      refreshIntervalMs,
    );

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, [contributionsRetryKey, refreshIntervalMs]);

  const contributions = contributionData?.contributions ?? [];
  const total = contributionData?.total ?? 0;
  const activeDays = contributionData?.activeDays ?? 0;
  const latestPush = contributionData?.latestDate ?? "";
  if (contributionsLoading && !user) {
    return (
      <section className="py-20 sm:py-24" id="github-card">
        <div className="shell">
          <p className="flex items-center gap-3 font-mono text-[13px] text-muted">
            <span
              aria-hidden="true"
              className="size-3.5 animate-spin rounded-full border border-line-strong border-t-ink"
            />
            Loading GitHub data...
          </p>
        </div>
      </section>
    );
  }

  if (contributionsError && !user) {
    return (
      <section className="py-20 sm:py-24" id="github-card">
        <div className="shell">
          <GitHubIcon size={24} className="text-muted" />
          <p className="mt-3 font-mono text-[13px] text-muted">
            {contributionsError}
          </p>
        </div>
      </section>
    );
  }

  if (!user) return null;

  return (
    <section className="py-20 sm:py-24 lg:py-32" id="github-card">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="flex items-center gap-2 font-mono text-[13px] text-muted">
              <GitHubIcon size={14} />
              GITHUB PROFILE
            </p>

            <div className="mt-5 flex items-start gap-4">
              <span className="size-16 shrink-0 overflow-hidden rounded-sm border border-line bg-surface">
                <img
                  src={user.avatar_url}
                  alt={user.login}
                  className="size-full object-cover"
                  width={64}
                  height={64}
                />
              </span>
              <div className="min-w-0">
                <h2 className="display truncate text-[1.75rem] leading-tight text-ink">
                  {user.name || user.login}
                </h2>
                <p className="mt-1 font-mono text-[13px] text-muted">
                  @{user.login}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-[28rem] text-[0.9375rem] leading-[1.65] text-muted">
              {user.bio || "Fullstack Developer & IT Enthusiast"}
            </p>

            <dl className="mt-7 grid grid-cols-3 gap-4">
              <div>
                <dt className="label flex items-center gap-1.5">
                  <Star size={11} aria-hidden="true" />
                  PUBLIC REPOS
                </dt>
                <dd className="display mt-2 text-[1.625rem] leading-none text-ink">
                  {user.public_repos}
                </dd>
              </div>
              <div>
                <dt className="label flex items-center gap-1.5">
                  <Users size={11} aria-hidden="true" />
                  FOLLOWERS
                </dt>
                <dd className="display mt-2 text-[1.625rem] leading-none text-ink">
                  {user.followers}
                </dd>
              </div>
              <div>
                <dt className="label flex items-center gap-1.5">
                  <GitFork size={11} aria-hidden="true" />
                  FOLLOWING
                </dt>
                <dd className="display mt-2 text-[1.625rem] leading-none text-ink">
                  {user.following}
                </dd>
              </div>
            </dl>

            <motion.a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary mt-8 w-full sm:w-auto"
            >
              <GitHubIcon size={15} />
              View GitHub Profile
            </motion.a>
          </div>

          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="display text-[1.375rem] leading-tight text-ink">
                Engineering Activity
              </h3>
              <a
                href="https://github.com/ghabriel-sagala?tab=contributions"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-1.5 font-mono text-[13px] text-muted transition-colors hover:text-ink"
              >
                View on GitHub
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-5">
              <GitHubActivityWidget
                total={total}
                activeDays={activeDays}
                latestPush={latestPush}
                contributions={contributions}
                isLoading={contributionsLoading}
                error={contributionsError}
                onRetry={() => setContributionsRetryKey((k) => k + 1)}
              />
            </div>

            <div className="mt-8">
              <h4 className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-ink">
                Selected Projects
              </h4>
              <p className="mt-2 text-[13px] text-muted">
                A curated set of projects, not a list of every repository.
              </p>
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {CURATED_PROJECTS.map((project) => (
                  <li key={project.name} className="py-3">
                    <p className="truncate text-[0.9375rem] font-medium text-ink">
                      {project.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[13px] text-muted">
                      {project.description}
                    </p>
                    <p className="mt-1 font-mono text-[12px] text-muted">
                      {project.language}
                    </p>
                  </li>
                ))}
              </ul>
              <a
                href="https://github.com/ghabriel-sagala?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-11 items-center gap-1.5 font-mono text-[13px] text-muted transition-colors hover:text-ink"
              >
                View all repositories
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
