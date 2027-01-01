import { CommitHistory } from "@/components/commit-history";

export default function CommitsPage() {
  return (
    <section className="min-h-[70vh] py-10 sm:py-14">
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
        Commit history
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-7 text-gray-600 dark:text-gray-300">
        A record of changes pushed to GitHub, with commit messages, dates, types,
        and files changed.
      </p>
      <CommitHistory />
    </section>
  );
}
