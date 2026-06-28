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
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-zinc-950 border border-zinc-850 p-4 rounded-2xl">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />

        <input
          type="text"
          value={searchTerm}
          placeholder="Search by keyword, role name, or stack parameters..."
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 pl-10 pr-4 py-2 text-xs rounded-xl text-white outline-none focus:border-zinc-700 transition"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
        {filters.map((filter) => {
          const isSelected = scoreFilter === filter.id;

          return (
            <button
              key={filter.id}
              onClick={() => setScoreFilter(filter.id)}
              className={`px-3 py-1.5 text-3xs font-semibold rounded-lg tracking-wider uppercase transition cursor-pointer ${
                isSelected
                  ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                  : "bg-zinc-900 border border-transparent text-zinc-400 hover:text-white"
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