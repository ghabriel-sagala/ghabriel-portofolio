import { normalizeGitHubContributions } from "@/lib/github-contributions";

const GITHUB_USERNAME = "ghabriel-sagala";
const publicContributionsUrl = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const revalidateSeconds = 15 * 60;

const gql = `
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          contributionDays {
            date
            contributionCount
          }
        }
      }
    }
  }
`;

type GqlResponse = {
  user?: {
    contributionsCollection?: {
      contributionCalendar?: {
        totalContributions?: number;
        contributionDays?: Array<{ date: string; contributionCount?: number }>;
      };
    };
  } | null;
  errors?: Array<{ message: string }>;
};

function getDayLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count === 0) return 0;
  if (count <= 1) return 1;
  if (count <= 3) return 2;
  if (count <= 7) return 3;
  return 4;
}

function buildFromGraphQL(payload: GqlResponse) {
  const calendar = payload.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) return null;

  const days = (calendar.contributionDays ?? [])
    .map((day) => {
      const date = new Date(`${day.date}T00:00:00.000Z`);
      if (Number.isNaN(date.getTime())) return null;
      return {
        date: date.toISOString().slice(0, 10),
        count: day.contributionCount ?? 0,
        level: getDayLevel(day.contributionCount ?? 0),
      } as const;
    })
    .filter((day): day is NonNullable<typeof day> => day !== null);

  if (days.length === 0) return null;

  const total = days.reduce((sum, day) => sum + day.count, 0);
  const latestDate = days.reduce(
    (latest, day) => (day.date > latest ? day.date : latest),
    days[0]?.date ?? "",
  );

  return {
    total,
    activeDays: days.filter((day) => day.count > 0).length,
    latestDate,
    contributions: days,
  };
}

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN;

    if (token) {
      const from = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10);
      const to = new Date().toISOString().slice(0, 10);

      const response = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: gql,
          variables: { login: GITHUB_USERNAME, from, to },
        }),
        next: { revalidate: revalidateSeconds },
      });

      if (response.ok) {
        const payload = (await response.json()) as GqlResponse;
        if (payload.errors?.length) {
          console.error("GitHub GraphQL errors:", payload.errors);
        }
        const fromGraphQL = buildFromGraphQL(payload);
        if (fromGraphQL) {
          return Response.json(fromGraphQL, {
            headers: { "Cache-Control": "s-maxage=900, stale-while-revalidate=600" },
          });
        }
        console.error("GitHub GraphQL returned no contribution calendar.");
      } else {
        console.error(
          `GitHub GraphQL failed with status ${response.status}. Falling back.`,
        );
      }
    }

    const response = await fetch(publicContributionsUrl, {
      headers: { Accept: "application/json" },
      next: { revalidate: revalidateSeconds },
    });

    if (!response.ok) {
      console.error(
        `GitHub contributions provider returned ${response.status}.`,
      );
      return Response.json(
        { error: "GitHub contribution data is temporarily unavailable." },
        { status: 502 },
      );
    }

    const payload: unknown = await response.json();
    const contributions = normalizeGitHubContributions(payload);

    if (!contributions) {
      console.error("GitHub contributions provider returned invalid data.");
      return Response.json(
        { error: "GitHub contribution data could not be read." },
        { status: 502 },
      );
    }

    return Response.json(contributions, {
      headers: { "Cache-Control": "s-maxage=900, stale-while-revalidate=600" },
    });
  } catch (error) {
    console.error("Could not fetch GitHub contributions.", error);
    return Response.json(
      { error: "GitHub contribution data is temporarily unavailable." },
      { status: 502 },
    );
  }
}