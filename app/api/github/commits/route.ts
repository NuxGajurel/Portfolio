import { NextResponse } from "next/server";

const GITHUB_API_URL = "https://api.github.com";
const CACHE_SECONDS = 1800;

interface GitHubCommitSummary {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: { name: string; date: string } | null;
    committer: { date: string } | null;
  };
  author: {
    login: string;
    avatar_url: string;
  } | null;
}

interface GitHubCommitDetail extends GitHubCommitSummary {
  stats: {
    additions: number;
    deletions: number;
  };
  files: Array<{
    filename: string;
    additions: number;
    deletions: number;
    status: string;
  }>;
}

async function fetchGitHubJson<T>(url: string, token?: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "nux-portfolio",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response = await fetch(url, {
    headers,
    next: { revalidate: CACHE_SECONDS },
  });

  if (response.status === 401 && token) {
    const publicHeaders = { ...headers };
    delete publicHeaders.Authorization;
    response = await fetch(url, {
      headers: publicHeaders,
      next: { revalidate: CACHE_SECONDS },
    });
  }

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function GET() {
  const owner = process.env.GITHUB_USERNAME || "NuxGajurel";
  const repository = process.env.GITHUB_REPOSITORY || "Portfolio";
  const token =
    process.env.GITHUB_TOKEN && !process.env.GITHUB_TOKEN.startsWith("your_")
      ? process.env.GITHUB_TOKEN
      : undefined;
  const repositoryUrl = `${GITHUB_API_URL}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`;

  try {
    const summaries = await fetchGitHubJson<GitHubCommitSummary[]>(
      `${repositoryUrl}/commits?per_page=20`,
      token,
    );
    const commits = await Promise.all(
      summaries.map(async (summary) => {
        const detail = await fetchGitHubJson<GitHubCommitDetail>(
          `${repositoryUrl}/commits/${encodeURIComponent(summary.sha)}`,
          token,
        );

        return {
          oid: detail.sha,
          message: detail.commit.message,
          messageHeadline: detail.commit.message.split("\n")[0],
          committedDate:
            detail.commit.author?.date ??
            detail.commit.committer?.date ??
            new Date(0).toISOString(),
          url: detail.html_url,
          additions: detail.stats.additions,
          deletions: detail.stats.deletions,
          changedFiles: detail.files.length,
          author: {
            name: detail.commit.author?.name ?? detail.author?.login ?? "Unknown author",
            avatarUrl: detail.author?.avatar_url ?? null,
          },
          files: detail.files.map((file) => ({
            path: file.filename,
            additions: file.additions,
            deletions: file.deletions,
            changeType: file.status,
          })),
        };
      }),
    );

    return NextResponse.json({
      repository: `${owner}/${repository}`,
      commits,
    });
  } catch (error) {
    console.error("Error loading GitHub commit history:", error);
    const message =
      error instanceof Error ? error.message : "Unknown GitHub API error";
    return NextResponse.json(
      { error: `Could not load commits from GitHub. ${message}` },
      { status: 502 },
    );
  }
}
