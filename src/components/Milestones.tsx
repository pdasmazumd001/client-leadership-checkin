import type { Milestone } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

interface MilestonesProps {
  milestones: Milestone[];
}

const milestoneStyles = {
  upcoming: "border-brand-200 bg-brand-50",
  at_risk: "border-amber-200 bg-amber-50",
  completed: "border-emerald-200 bg-emerald-50",
};

const milestoneBadge = {
  upcoming: "text-brand-700",
  at_risk: "text-amber-700",
  completed: "text-emerald-700",
};

export function Milestones({ milestones }: MilestonesProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        Upcoming Milestones
      </h2>
      <div className="space-y-3">
        {milestones.map((milestone) => (
          <div
            key={milestone.id}
            className={cn(
              "rounded-lg border p-4",
              milestoneStyles[milestone.status],
            )}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-medium text-slate-900">{milestone.title}</h3>
              <time className="text-sm text-slate-600">
                {formatDate(milestone.targetDate)}
              </time>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {milestone.description}
            </p>
            <p
              className={cn(
                "mt-2 text-xs font-medium capitalize",
                milestoneBadge[milestone.status],
              )}
            >
              {milestone.status.replace("_", " ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
