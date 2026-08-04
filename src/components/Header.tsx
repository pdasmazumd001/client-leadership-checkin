import type { WeeklyUpdate } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

const statusStyles = {
  green: "bg-emerald-100 text-emerald-800 border-emerald-200",
  yellow: "bg-amber-100 text-amber-800 border-amber-200",
  red: "bg-rose-100 text-rose-800 border-rose-200",
};

const statusLabels = {
  green: "On Track",
  yellow: "Needs Attention",
  red: "At Risk",
};

interface HeaderProps {
  clientName: string;
  projectName: string;
  engagementLead: string;
  update: WeeklyUpdate;
}

export function Header({
  clientName,
  projectName,
  engagementLead,
  update,
}: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-brand-600">
              Leadership Check-In
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              {projectName}
            </h1>
            <p className="mt-1 text-lg text-slate-600">{clientName}</p>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold",
                statusStyles[update.overallStatus],
              )}
            >
              {statusLabels[update.overallStatus]}
            </span>
            <p className="text-sm text-slate-500">
              Week {update.weekNumber} · {formatDate(update.weekOf)}
            </p>
            <p className="text-sm text-slate-500">
              Prepared by {engagementLead}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
