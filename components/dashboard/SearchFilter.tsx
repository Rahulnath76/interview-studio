"use client";

import { Search } from "lucide-react";
import type { ScoreFilter } from "@/types/filters";

type SearchFiltersProps = {
  searchTerm: string;
  setSearchTerm: (value: string) => void;

  scoreFilter: ScoreFilter;
  setScoreFilter: (value: ScoreFilter) => void;
};

const filters = [
  { id: "all", label: "All" },
  { id: "high", label: "Strong (>80%)" },
  { id: "medium", label: "Mid (55-80%)" },
  { id: "low", label: "Under 55%" },
] as const;

export default function SearchFilters({
  searchTerm,
  setSearchTerm,
  scoreFilter,
  setScoreFilter,
}: SearchFiltersProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-zinc-950/40 backdrop-blur-md border border-zinc-900/80 p-4 rounded-2xl">
      {/* Search Input Container */}
      <div className="relative flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
        <input
          type="text"
          value={searchTerm}
          placeholder="Search by keyword, role name, or stack parameters..."
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-zinc-900/30 border border-zinc-900 pl-10 pr-4 py-2.5 text-xs rounded-xl text-white outline-none focus:border-emerald-500/30 focus:bg-zinc-900/50 transition-all duration-200 placeholder:text-zinc-500"
        />
      </div>

      {/* Filter Chips Container */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth">
        {filters.map((filter) => {
          const isSelected = scoreFilter === filter.id;

          return (
            <button
              key={filter.id}
              onClick={() => setScoreFilter(filter.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-xl border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-zinc-900/40 border-zinc-800/80 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}