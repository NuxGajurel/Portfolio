import GitHubContributions from "@/components/github-contributions";
import DailyDevActivity from "@/components/dailydev-activity";
import StatsFmDashboard from "@/components/statsfm-dashboard";

export const metadata = {
  title: "Dashboard | Nux Gajurel",
  description: "Personal metrics, GitHub activity, daily.dev reading graph, and listening stats for Nux Gajurel.",
};

export default function DashboardPage() {
  return (
    <section className="min-h-screen py-8 sm:py-12">
      <div className="space-y-10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white tracking-tight">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            GitHub contributions, daily.dev reading activity, and Spotify listening stats.
          </p>
        </div>

        {/* GitHub Contribution Graph */}
        <GitHubContributions />

        {/* daily.dev Reading Activity Graph */}
        <DailyDevActivity />

        {/* Spotify / stats.fm Activity (Recently Listened, Top Tracks, Top Artists, Top Albums) */}
        <StatsFmDashboard />

        {/* Attribution */}
        <p className="pt-4 border-t border-dashed border-gray-200 dark:border-zinc-800 text-xs font-light text-gray-400 dark:text-zinc-500">
          This page design is inspired from{" "}
          <a
            href="https://manishtamang.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-gray-600 dark:hover:text-zinc-300 transition-colors"
          >
            manishtamang
          </a>
        </p>
      </div>
    </section>
  );
}
