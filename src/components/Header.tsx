import type { WeeklyUpdate } from "@/lib/types";
import { cn, formatWeekRange } from "@/lib/utils";

const statusStyles = {
  green: "bg-emerald-500/20 text-emerald-100 border-emerald-400/40",
  yellow: "bg-amber-500/20 text-amber-100 border-amber-400/40",
  red: "bg-rose-500/20 text-rose-100 border-rose-400/40",
};

const statusDotStyles = {
  green: "bg-emerald-400",
  yellow: "bg-amber-400",
  red: "bg-rose-400",
};

const statusLabels = {
  green: "On Track",
  yellow: "Needs Attention",
  red: "At Risk",
};

interface HeaderProps {
  projectName: string;
  update: WeeklyUpdate;
}

export function Header({ projectName, update }: HeaderProps) {
  return (
    <header className="print-header border-b-4 border-gold-500 bg-navy-900 text-white">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              AMK/<span className="normal-case">PwC</span> Leadership Check-In
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {projectName}
            </h1>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold",
                statusStyles[update.overallStatus],
              )}
            >
              <span
                className={cn(
                  "h-2.5 w-2.5 shrink-0 rounded-full",
                  statusDotStyles[update.overallStatus],
                )}
                aria-hidden
              />
              {statusLabels[update.overallStatus]}
            </span>
            <p className="text-sm text-navy-200">
              {formatWeekRange(update.weekOf)}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
