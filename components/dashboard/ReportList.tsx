import ReportCard from "./ReportCard";
import type { ReportItem } from "@/types/report";

type ReportListProps = {
  reports: ReportItem[];
  onDelete: (
    reportId: string,
  ) => void;
};

export default function ReportList({
  reports,
  onDelete,
}: ReportListProps) {
  return (
    <div className="space-y-4">
      {reports.map((report) => (
        <ReportCard
          key={report._id}
          report={report}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}