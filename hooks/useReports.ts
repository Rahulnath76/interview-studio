import { useEffect, useMemo, useState } from "react";
import { ReportItem } from "@/types/report";

export function useReports() {
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReports = async () => {
    setError("");

    try {
      setIsLoading(true);

      const response = await fetch("/api/interview");
      const payload = await response.json();

      if (
        response.ok &&
        payload.success &&
        Array.isArray(payload.data)
      ) {
        setReports(payload.data);
      } else {
        setError(
          payload.message ||
            "Failed to parse repository logs cleanly."
        );
      }
    } catch (error) {
      console.error(error);

      setError(
        "Active connection to query your repository workspace timed out."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const deleteReport = async (reportId: string) => {
    const response = await fetch(
      `/api/interview/${reportId}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();
    if (response.ok && data.success) {
      setReports((prev) =>
        prev.filter(
          (report) => report._id !== reportId
        )
      );

      return true;
    }

    return false;
  };

    const stats = useMemo(() => {
      if (reports.length === 0) {
        return { totalCount: 0, averageScore: 0, totalGaps: 0 };
      }
      const totalCount = reports.length;
      const averageScore = Math.round(
        reports.reduce((acc, curr) => acc + (curr.matchScore || 0), 0) /
          totalCount
      );
      const totalGaps = reports.reduce(
        (acc, curr) => acc + (curr.skillGaps?.length ?? 0),
        0
      );
  
      return { totalCount, averageScore, totalGaps };
    }, [reports]);

  
  useEffect(() => {
    fetchReports();
  }, []);

  return {
    reports,
    stats,
    isLoading,
    error,
    fetchReports,
    deleteReport,
  };
}