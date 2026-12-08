import GitHubContributions from "@/components/github-contributions";
import StatsFmDashboard from "@/components/statsfm-dashboard";

export const metadata = {
  title: "Dashboard | Nux Gajurel",
  description: "Personal metrics, GitHub activity, and listening stats for Nux Gajurel.",
};

export default function DashboardPage() {
  return (
    <section className="min-h-screen py-8 sm:py-12">
      <div className="space-y-10">
        <div>
          <h1 className="text-3xl sm:text-4xl font-normal text-gray-900 dark:text-white tracking-tight">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            GitHub contributions and live Spotify listening activity.
          </p>
        </div>

        {/* GitHub Contribution Graph */}
        <GitHubContributions />

        {/* Spotify / stats.fm Activity (Recently Listened, Top Tracks, Top Artists, Top Albums) */}
        <StatsFmDashboard />
      </div>
    </section>
  );
}
