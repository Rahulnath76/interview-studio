"use client";

import { BackgroundGlow } from "@/components/BackgroundGlow";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";
import { EmptyState } from "@/components/dashboard/EmptyState ";
import { ErrorState } from "@/components/dashboard/ErrorState";
import LoadingState from "@/components/dashboard/LoadingState";
import ReportList from "@/components/dashboard/ReportList";
import SearchFilters from "@/components/dashboard/SearchFilter";
import StatsGrid from "@/components/dashboard/StatsGrid";
import { useReports } from "@/hooks/useReports";
import { filterReports } from "@/lib/filterReports";
import type { ScoreFilter } from "@/types/filters";
import { Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [scoreFilter, setScoreFilter] = useState<ScoreFilter>("all");
  const [activeNotification, setActiveNotification] = useState<string | null>(
    "Welcome to your Interview Studio Dashboard. Ready to optimize your next role?"
  );

  const { reports, stats, isLoading, error, fetchReports, deleteReport } =
    useReports();

  const processedReports = filterReports(reports, searchTerm, scoreFilter);

  return (
    <main className="relative min-h-screen bg-[#09090b] text-zinc-100 overflow-x-hidden selection:bg-emerald-500/20 selection:text-emerald-300">
      <BackgroundGlow />
      <DashboardHeader
        isLoading={isLoading}
        onRefresh={fetchReports}
        user={{
          name: session?.user?.name || null,
          email: session?.user?.email || null,
        }}
      />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        
        {activeNotification && (
          <div className="relative flex items-center justify-between gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-xs text-emerald-300 backdrop-blur-sm">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {activeNotification}
            </span>
            <button
              onClick={() => setActiveNotification(null)}
              className="text-zinc-500 hover:text-white text-xs px-1.5"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Hero Title row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Your Prep Workspace
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Review custom blueprints, prepare with answer frames, and monitor
              skill milestones.
            </p>
          </div>

          <button
            onClick={() => router.push("/interview")}
            className="inline-flex items-center justify-center h-10 px-4 gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-xs font-semibold text-zinc-950 hover:opacity-95 transition-all shadow-lg shadow-emerald-500/5"
          >
            <Plus className="h-4 w-4" /> Start New Blueprint
          </button>
        </div>

        {/* Stats Grid */}
        <StatsGrid
          totalCount={stats.totalCount}
          averageScore={stats.averageScore}
          totalGaps={stats.totalGaps}
        />
        <div className="w-full space-y-6">
          {/* Search & filters control block */}
          <SearchFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            scoreFilter={scoreFilter}
            setScoreFilter={setScoreFilter}
          />

          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState error={error} onRetry={fetchReports} />
          ) : processedReports.length > 0 ? (
            <div className="space-y-4">
              <ReportList
                reports={processedReports}
                onDelete={setSelectedReportId}
              />
            </div>
          ) : (
            <EmptyState onCreate={() => router.push("/interview")} />
          )}
        </div>
      </section>

      <DeleteConfirmModal
        isOpen={selectedReportId !== null}
        loading={isDeleting}
        onClose={() => setSelectedReportId(null)}
        onConfirm={async () => {
          if (!selectedReportId) return;

          try {
            setIsDeleting(true);
            await deleteReport(selectedReportId);
            setSelectedReportId(null);
          } finally {
            setIsDeleting(false);
          }
        }}
      />
    </main>
  );
}
