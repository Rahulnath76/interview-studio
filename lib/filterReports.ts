import { ReportItem } from "@/types/report";
import type { ScoreFilter } from "@/types/filters";

export function filterReports(
  reports: ReportItem[],
  searchTerm: string,
  scoreFilter: ScoreFilter
) {
  const normalizedSearch = searchTerm.toLowerCase();

  return reports.filter((report) => {
    const title = report.title ?? "";
    const jobDescription = report.jobDescription ?? "";

    const matchesSearch =
      title.toLowerCase().includes(normalizedSearch) ||
      jobDescription.toLowerCase().includes(normalizedSearch);

    if (!matchesSearch) {
      return false;
    }

    switch (scoreFilter) {
      case "high":
        return report.matchScore >= 80;

      case "medium":
        return (
          report.matchScore >= 55 &&
          report.matchScore < 80
        );

      case "low":
        return report.matchScore < 55;

      default:
        return true;
    }
  });
}