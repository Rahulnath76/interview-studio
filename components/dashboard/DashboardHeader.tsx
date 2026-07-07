"use client";

import { LogOut, RefreshCw, Sparkles, Settings } from "lucide-react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

type DashboardHeaderProps = {
  isLoading: boolean;
  onRefresh: () => void;
  user?: {
    name?: string | null;
    email?: string | null;
  };
};

export default function DashboardHeader({
  isLoading,
  onRefresh,
  user
}: DashboardHeaderProps) {
  const router = useRouter();

  return (
    <header className="border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-45">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Sparkles className="h-4.5 w-4.5" />
          </div>

          <div>
            <span className="text-sm font-semibold tracking-wide text-white block">
              Interview Studio
            </span>

            <span className="text-[10px] text-zinc-500 font-mono block">
              Report Tracker
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onRefresh}
            className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-800 text-zinc-400 hover:text-white transition-all"
            title="Refresh Reports"
          >
            <RefreshCw
              className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
            />
          </button>

          <div className="flex items-center gap-3 border-l border-zinc-800 pl-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-white">
                {user?.name || "Premium Candidate"}
              </p>

              <p className="text-[10px] text-zinc-500 font-mono lowercase truncate max-w-[120px]">
                {user?.email || "candidate@studio.ai"}
              </p>
            </div>

            <button
              onClick={() => router.push("/profile")}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
              title="Profile Settings"
            >
              <Settings className="h-4.5 w-4.5" />
            </button>

            <button
              onClick={() => signOut({ callbackUrl: "/sign-in" })}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-rose-400 transition-all cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}