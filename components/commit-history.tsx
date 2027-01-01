"use client";

import { useEffect, useState } from "react";
import { FiExternalLink, FiFileText, FiGitCommit } from "react-icons/fi";

interface CommitFile {
  path: string;
  additions: number;
  deletions: number;
  changeType: string;
}

interface CommitRecord {
  oid: string;
  message: string;
  messageHeadline: string;
  committedDate: string;
  url: string;
  additions: number;
  deletions: number;
  changedFiles: number;
  author: { name: string; avatarUrl: string | null } | null;
  files: CommitFile[];
}

interface CommitHistoryResponse {
  repository: string;
  commits: CommitRecord[];
  error?: string;
}

function getCommitType(message: string): string {
  if (/^merge\b/i.test(message)) return "merge";
  if (/^revert\b/i.test(message)) return "revert";
  return message.match(/^([a-z][a-z0-9_-]*)(?:\([^)]+\))?!?:/i)?.[1] ?? "other";
}

function formatCommitDate(date: string): string {
  return `${new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(date))} UTC`;
}

export function CommitHistory() {
  const [history, setHistory] = useState<CommitHistoryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCommits() {
      try {
        const response = await fetch("/api/github/commits", {
          signal: controller.signal,
        });
        const data: CommitHistoryResponse = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Could not load commit history.");
        }
        setHistory(data);
      } catch (cause) {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        setError(
          cause instanceof Error ? cause.message : "Could not load commit history.",
        );
      }
    }

    void loadCommits();
    return () => controller.abort();
  }, []);

  if (error) {
    return (
      <p role="alert" className="mt-8 rounded-lg border border-red-200 p-4 text-sm text-red-700 dark:border-red-900 dark:text-red-300">
        {error}
      </p>
    );
  }

  if (!history) {
    return (
      <p className="mt-8 text-sm text-gray-500 dark:text-gray-400" role="status">
        Loading commits…
      </p>
    );
  }

  return (
    <div className="mt-8">
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        {history.repository} · {history.commits.length} recent commits
      </p>
      {history.commits.length ? (
        <ol className="space-y-4">
          {history.commits.map((commit) => {
            const body = commit.message
              .split("\n")
              .slice(1)
              .join("\n")
              .trim();

            return (
              <li
                key={commit.oid}
                className="rounded-lg border border-gray-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#161616] sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-500 dark:text-gray-400">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 font-medium capitalize text-gray-700 dark:bg-zinc-800 dark:text-gray-200">
                    <FiGitCommit aria-hidden="true" />
                    {getCommitType(commit.messageHeadline)}
                  </span>
                  <time dateTime={commit.committedDate}>
                    {formatCommitDate(commit.committedDate)}
                  </time>
                  <span>{commit.author?.name ?? "Unknown author"}</span>
                  <a
                    href={commit.url}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-1 font-mono hover:text-gray-900 dark:hover:text-white"
                    aria-label={`View commit ${commit.oid.slice(0, 7)} on GitHub`}
                  >
                    {commit.oid.slice(0, 7)}
                    <FiExternalLink aria-hidden="true" />
                  </a>
                </div>

                <h2 className="mt-3 text-base font-semibold leading-6 text-gray-900 dark:text-white">
                  {commit.messageHeadline}
                </h2>
                {body && (
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-600 dark:text-gray-300">
                    {body}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-gray-100 pt-3 text-xs text-gray-500 dark:border-zinc-800 dark:text-gray-400">
                  <span className="inline-flex items-center gap-1.5">
                    <FiFileText aria-hidden="true" />
                    {commit.changedFiles}{" "}
                    {commit.changedFiles === 1 ? "file" : "files"} changed
                  </span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400">
                    +{commit.additions}
                  </span>
                  <span className="font-mono text-red-700 dark:text-red-400">
                    -{commit.deletions}
                  </span>
                </div>

                {commit.files.length > 0 && (
                  <ul className="mt-3 space-y-1.5 border-t border-gray-100 pt-3 dark:border-zinc-800">
                    {commit.files.map((file) => (
                      <li
                        key={`${commit.oid}-${file.path}`}
                        className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs"
                      >
                        <span className="min-w-0 flex-1 break-all font-mono text-gray-700 dark:text-gray-300">
                          {file.path}
                        </span>
                        <span className="capitalize text-gray-400 dark:text-gray-500">
                          {file.changeType.toLowerCase()}
                        </span>
                        <span className="font-mono text-emerald-700 dark:text-emerald-400">
                          +{file.additions}
                        </span>
                        <span className="font-mono text-red-700 dark:text-red-400">
                          -{file.deletions}
                        </span>
                      </li>
                    ))}
                    {commit.changedFiles > commit.files.length && (
                      <li className="text-xs text-gray-500 dark:text-gray-400">
                        And {commit.changedFiles - commit.files.length} more files
                      </li>
                    )}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="rounded-lg border border-gray-200 p-5 text-sm text-gray-500 dark:border-zinc-800 dark:text-gray-400">
          No commits found for this repository.
        </p>
      )}
    </div>
  );
}
