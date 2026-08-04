import type { RiskIndicator } from "@/lib/types";
import { cn } from "@/lib/utils";

interface RiskIndicatorsProps {
  risks: RiskIndicator[];
}

const levelStyles = {
  none: "bg-slate-50 border-slate-200",
  low: "bg-emerald-50 border-emerald-200",
  medium: "bg-amber-50 border-amber-200",
  high: "bg-rose-50 border-rose-200",
};

const levelBadge = {
  none: "bg-slate-200 text-slate-700",
  low: "bg-emerald-200 text-emerald-800",
  medium: "bg-amber-200 text-amber-800",
  high: "bg-rose-200 text-rose-800",
};

export function RiskIndicators({ risks }: RiskIndicatorsProps) {
  const activeRisks = risks.filter((r) => r.level !== "none");

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        Risk Indicators
      </h2>
      {activeRisks.length === 0 ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          No active risks this week.
        </div>
      ) : (
        <div className="space-y-4">
          {activeRisks.map((risk) => (
            <article
              key={risk.id}
              className={cn("rounded-lg border p-4", levelStyles[risk.level])}
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-medium text-slate-900">{risk.title}</h3>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold uppercase",
                    levelBadge[risk.level],
                  )}
                >
                  {risk.level}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-700">{risk.description}</p>
              <div className="mt-3 rounded-md bg-white/60 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Mitigation
                </p>
                <p className="mt-1 text-sm text-slate-700">{risk.mitigation}</p>
                <p className="mt-2 text-xs text-slate-500">
                  Owner: {risk.owner}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
