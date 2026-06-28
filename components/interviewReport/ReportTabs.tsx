import { REPORT_TABS } from "@/constants/interview";
import { TabType } from "@/types/interview";

type ReportTabsProps = {
  activeTab: TabType;
  onChange: (tab: TabType) => void;
};

export function ReportTabs({
  activeTab,
  onChange,
}: ReportTabsProps) {
  return (
    <div className="flex border-b border-zinc-900 overflow-x-auto no-scrollbar scroll-smooth gap-1">
      {REPORT_TABS.map((tab) => {
        const Icon = tab.icon;
        const isSelected = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold whitespace-nowrap border-b-2 transition-all cursor-pointer ${
              isSelected
                ? "border-emerald-400 text-white bg-emerald-500/[0.02]"
                : "border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/20"
            }`}
          >
            <Icon
              className={`h-4 w-4 ${
                isSelected
                  ? "text-emerald-400"
                  : "text-zinc-500"
              }`}
            />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}