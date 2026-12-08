"use client";

import { useEffect, useMemo, useState } from "react";
import {
  isGitHubContributions,
  type GitHubContributionDay,
  type GitHubContributions as GitHubContributionsData,
  type ContributionLevel,
} from "@/lib/github-contributions";

const refreshIntervalMs = 15 * 60 * 1000;

const levelClasses: Record<GitHubContributionDay["level"], string> = {
  0: "bg-ink/[0.07]",
  1: "bg-ink/25",
  2: "bg-ink/45",
  3: "bg-ink/70",
  4: "bg-ink",
};
const contributionLevels: ContributionLevel[] = [0, 1, 2, 3, 4];

const monthFormatter = new Intl.DateTimeFormat("id-ID", {
  month: "short",
  timeZone: "UTC",
});

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone: "UTC",
});

function groupByWeek(
  contributions: GitHubContributionDay[],
): Array<Array<GitHubContributionDay | null>> {
  if (contributions.length === 0) return [];

  const firstDate = new Date(`${contributions[0].date}T00:00:00.000Z`);
  const days: Array<GitHubContributionDay | null> = [];

  for (let index = 0; index < firstDate.getUTCDay(); index += 1) {
    days.push(null);
  }

  days.push(...contributions);

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  return Array.from({ length: days.length / 7 }, (_, index) =>
    days.slice(index * 7, index * 7 + 7),
  );
}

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
    return monthFormatter.format(date);
  });
}

export default function GitHubContributions() {
  const [data, setData] = useState<GitHubContributionsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadContributions() {
      try {
        const response = await fetch("/api/github-contributions", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}.`);
        }

        const payload: unknown = await response.json();
        if (!isGitHubContributions(payload)) {
          throw new Error("The contribution response has an invalid shape.");
        }

        if (!isMounted) return;
        setData(payload);
        setError(null);
      } catch (loadError) {
        console.error("Could not load GitHub contributions.", loadError);
        if (isMounted) {
          setError("Grafik kontribusi belum bisa dimuat. Coba lagi sebentar.");
        }
      } finally {
        if (isMounted) setIsLoading(false);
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
  }, [retryKey]);

  const weeks = useMemo(
    () => (data ? groupByWeek(data.contributions) : []),
    [data],
  );
  const monthLabels = useMemo(() => getMonthLabels(weeks), [weeks]);

  function retry() {
    setError(null);
    setIsLoading(true);
    setRetryKey((current) => current + 1);
  }

  return (
    <section aria-labelledby="github-contributions-title" className="mt-14 lg:mt-20">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label">Progress publik</p>
          <h3
            id="github-contributions-title"
            className="display mt-2 text-[1.375rem] leading-tight text-ink"
          >
            Kontribusi GitHub
          </h3>
          <p className="mt-1 text-[0.9375rem] text-muted">
            Aktivitas kontribusi dalam 12 bulan terakhir.
          </p>
        </div>
        {data && (
          <p className="font-mono text-[13px] text-muted">
            <span className="num font-medium text-ink">{data.total}</span>{" "}
            kontribusi
          </p>
        )}
      </div>

      {isLoading && !data && (
        <p
          role="status"
          className="mt-6 flex min-h-12 items-center gap-3 font-mono text-[13px] text-muted"
        >
          <span
            aria-hidden="true"
            className="size-3.5 animate-spin rounded-full border border-line-strong border-t-ink"
          />
          Memuat aktivitas GitHub...
        </p>
      )}

      {error && !data && (
        <div role="alert" className="mt-6 flex flex-wrap items-center gap-3">
          <p className="text-[0.9375rem] text-ink">{error}</p>
          <button
            type="button"
            onClick={retry}
            className="btn btn--tonal px-3 text-[13px]"
          >
            Coba lagi
          </button>
        </div>
      )}

      {data && (
        <>
          {data.total === 0 && (
            <p className="mt-6 text-[0.9375rem] text-muted">
              Belum ada kontribusi publik selama periode ini. Aktivitas
              berikutnya akan muncul di sini.
            </p>
          )}

          <div
            aria-label="Grafik kontribusi GitHub, gulir horizontal untuk melihat semua minggu"
            className="mt-6 overflow-x-auto pb-2"
            role="group"
            tabIndex={0}
          >
            <p className="mb-2 text-[12px] text-muted sm:hidden">
              Geser grafik ke samping untuk melihat seluruh tahun.
            </p>
            <div className="w-max">
              <div
                aria-hidden="true"
                className="mb-2 grid auto-cols-[0.625rem] grid-flow-col gap-1 font-mono text-[9px] tracking-[0.04em] text-muted"
              >
                {monthLabels.map((label, index) => (
                  <span key={`${label}-${index}`} className="whitespace-nowrap">
                    {label}
                  </span>
                ))}
              </div>

              <div
                aria-label={`${data.total} kontribusi GitHub dalam 12 bulan terakhir`}
                className="flex w-max gap-1"
                role="img"
              >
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
                          className={`size-2.5 rounded-[2px] ${levelClasses[day.level]}`}
                          title={`${day.count} kontribusi, ${dateFormatter.format(
                            new Date(`${day.date}T00:00:00.000Z`),
                          )}`}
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
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-muted">
            <p>
              Data kontribusi publik GitHub disegarkan otomatis secara berkala.
            </p>
            <div
              aria-label="Tingkat aktivitas"
              className="flex items-center gap-1.5"
              role="group"
            >
              <span>Lebih sedikit</span>
              {contributionLevels.map((level) => (
                <span
                  key={level}
                  aria-hidden="true"
                  className={`size-2.5 rounded-[2px] ${levelClasses[level]}`}
                />
              ))}
              <span>Lebih banyak</span>
            </div>
          </div>

          {error && (
            <div
              role="status"
              className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4 text-[0.9375rem] text-ink"
            >
              <p>Pembaruan gagal. Data sebelumnya tetap ditampilkan.</p>
              <button
                type="button"
                onClick={retry}
                className="link min-h-11 font-mono text-[13px] font-normal"
              >
                Coba lagi
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
