"use client";

import { ExternalLink, GitFork, Star, Users } from "lucide-react";
import { useEffect, useState } from "react";
import GitHubContributions from "@/components/GitHubContributions";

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

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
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

export default function GitHubProfileCard() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const username = "ghabriel-sagala";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated&type=all`),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("Failed to fetch GitHub data");
        }

        const userData: GitHubUser = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        setUser(userData);

        // Get top 3 repos by stars
        const topRepos = [...reposData]
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 3);
        setRepos(topRepos);
      } catch (err) {
        setError("Unable to load GitHub stats");
        console.error("GitHub stats error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Refresh every 5 minutes
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !user) {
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

  if (error && !user) {
    return (
      <section className="py-20 sm:py-24" id="github-card">
        <div className="shell">
          <GitHubIcon size={24} className="text-muted" />
          <p className="mt-3 font-mono text-[13px] text-muted">{error}</p>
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

            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary mt-8 w-full sm:w-auto"
            >
              <GitHubIcon size={15} />
              View GitHub Profile
            </a>
          </div>

          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="display text-[1.375rem] leading-tight text-ink">
                Open Source Projects
              </h3>
              <a
                href={`https://github.com/${username}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-1.5 font-mono text-[13px] text-muted transition-colors hover:text-ink"
              >
                View all
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>

            <div>
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${repo.name} repository`}
                  className="group flex items-start gap-4 border-t border-line py-4"
                >
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-sm bg-surface text-muted transition-colors group-hover:bg-ink group-hover:text-paper">
                    <GitHubIcon size={14} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.9375rem] font-medium text-ink transition-colors group-hover:text-deep">
                      {repo.name}
                    </span>
                    <span className="mt-1 block truncate text-[13px] text-muted">
                      {repo.description || "No description"}
                    </span>
                    <span className="mt-2 flex items-center gap-3">
                      {repo.language && (
                        <span className="font-mono text-[12px] text-muted">
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1 font-mono text-[12px] text-muted">
                        <Star
                          size={10}
                          aria-hidden="true"
                          className="fill-ink text-ink"
                        />
                        {repo.stargazers_count} stars
                      </span>
                    </span>
                  </span>
                </a>
              ))}

              {repos.length === 0 && (
                <p className="border-t border-line py-4 text-[0.9375rem] text-muted">
                  No public repositories found.
                </p>
              )}
            </div>
          </div>
        </div>

        <GitHubContributions />
      </div>
    </section>
  );
}
