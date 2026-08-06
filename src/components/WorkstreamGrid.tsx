import type { WorkstreamStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

interface WorkstreamGridProps {
  workstreams: WorkstreamStatus[];
}

const statusStyles = {
  green: {
    card: "border-emerald-200 bg-emerald-50/50",
    badge: "bg-emerald-100 text-emerald-800 ring-emerald-200",
    dot: "bg-emerald-500",
  },
  yellow: {
    card: "border-amber-200 bg-amber-50/50",
    badge: "bg-amber-100 text-amber-800 ring-amber-200",
    dot: "bg-amber-500",
  },
  red: {
    card: "border-rose-200 bg-rose-50/50",
    badge: "bg-rose-100 text-rose-800 ring-rose-200",
    dot: "bg-rose-500",
  },
};

const statusLabels = {
  green: "On Track",
  yellow: "Needs Attention",
  red: "At Risk",
};

export function WorkstreamGrid({ workstreams }: WorkstreamGridProps) {
  return (
    <section className="section-card">
      <h2 className="section-title">Workstream Status</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {workstreams.map((ws) => {
          const styles = statusStyles[ws.status];
          return (
            <article
              key={ws.id}
              className={cn("rounded-lg border p-4", styles.card)}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="font-semibold text-navy-900">{ws.name}</h3>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
                    styles.badge,
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", styles.dot)} />
                  {statusLabels[ws.status]}
                </span>
              </div>
              <p className="mb-3 text-sm text-slate-700">{ws.summary}</p>
              <ul className="space-y-1">
                {ws.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-xs text-slate-600">
                    <span className="font-bold text-gold-600">›</span>
                    {h}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
