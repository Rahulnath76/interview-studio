import { useState, useEffect } from "react";
import { InterviewReport } from "../types/interview";


export const useInterviewReport = (id: string) => {
  const [report, setReport] = useState<InterviewReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReport() {
      if (!id) return;

      try {
        setLoading(true);

        const response = await fetch(`/api/interview/${id}`);
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message);
        }

        setReport(payload.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load report"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchReport();
  }, [id]);

  return { report, loading, error };
}