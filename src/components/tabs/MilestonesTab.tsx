import type { Deliverable, MilestonesCatalog } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

interface MilestonesTabProps {
  catalog: MilestonesCatalog;
}

const statusStyles = {
  completed: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  in_progress: "bg-blue-100 text-blue-800 ring-blue-200",
  upcoming: "bg-navy-100 text-navy-700 ring-navy-200",
  at_risk: "bg-amber-100 text-amber-800 ring-amber-200",
};

const statusLabels = {
  completed: "Completed",
  in_progress: "In Progress",
  upcoming: "Upcoming",
  at_risk: "At Risk",
};

function DeliverableRow({ item }: { item: Deliverable }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h4 className="font-medium text-navy-900">{item.title}</h4>
        <span
          className={cn(
            "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
            statusStyles[item.status],
          )}
        >
          {statusLabels[item.status]}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-600">{item.description}</p>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
        <span>Target: {formatDate(item.targetDate)}</span>
        <span>Owner: {item.owner}</span>
      </div>
    </div>
  );
}

export function MilestonesTab({ catalog }: MilestonesTabProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-dashed border-navy-300 bg-navy-50/50 p-6">
        <p className="text-sm text-navy-700">{catalog.intro}</p>
      </section>

      {catalog.groups.map((group) => (
        <section key={group.id} className="section-card">
          <h2 className="section-title">{group.name}</h2>
          <div className="space-y-3">
            {group.deliverables.map((item) => (
              <DeliverableRow key={item.id} item={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
