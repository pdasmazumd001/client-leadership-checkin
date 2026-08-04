import type { TimelinePhase } from "@/lib/types";
import { cn, formatDateRange } from "@/lib/utils";

interface TimelineProps {
  phases: TimelinePhase[];
  projectStart: string;
  projectEnd: string;
}

const phaseStyles = {
  completed: "bg-emerald-500",
  in_progress: "bg-brand-500",
  upcoming: "bg-slate-300",
};

export function Timeline({ phases, projectStart, projectEnd }: TimelineProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Project Timeline</h2>
        <p className="text-sm text-slate-500">
          {formatDateRange(projectStart, projectEnd)}
        </p>
      </div>
      <div className="space-y-4">
        {phases.map((phase) => (
          <div key={phase.id}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-800">{phase.name}</span>
              <span className="text-slate-500">
                {formatDateRange(phase.startDate, phase.endDate)}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  phaseStyles[phase.status],
                )}
                style={{ width: `${phase.progressPercent}%` }}
              />
            </div>
            <p className="mt-1 text-xs capitalize text-slate-500">
              {phase.status.replace("_", " ")} · {phase.progressPercent}%
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
