import type { RiskIndicator, RiskLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

interface RiskByLevelProps {
  risks: RiskIndicator[];
}

const LEVEL_ORDER: RiskLevel[] = ["critical", "high", "medium", "low"];

const levelConfig: Record<
  RiskLevel,
  { label: string; header: string; card: string; badge: string }
> = {
  critical: {
    label: "Critical",
    header: "border-rose-300 bg-rose-100 text-rose-900",
    card: "border-rose-200 bg-rose-50",
    badge: "bg-rose-600 text-white",
  },
  high: {
    label: "High",
    header: "border-orange-300 bg-orange-100 text-orange-900",
    card: "border-orange-200 bg-orange-50",
    badge: "bg-orange-500 text-white",
  },
  medium: {
    label: "Medium",
    header: "border-amber-300 bg-amber-100 text-amber-900",
    card: "border-amber-200 bg-amber-50",
    badge: "bg-amber-500 text-white",
  },
  low: {
    label: "Low",
    header: "border-slate-300 bg-slate-100 text-slate-800",
    card: "border-slate-200 bg-slate-50",
    badge: "bg-slate-500 text-white",
  },
};

export function RiskByLevel({ risks }: RiskByLevelProps) {
  const grouped = LEVEL_ORDER.map((level) => ({
    level,
    items: risks.filter((r) => r.level === level),
  }));

  const hasRisks = risks.length > 0;

  return (
    <section className="section-card">
      <h2 className="section-title">Risk Indicators</h2>
      {!hasRisks ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          No active risks this week.
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(({ level, items }) => (
            <div key={level}>
              <div
                className={cn(
                  "mb-3 inline-flex items-center gap-2 rounded-md border px-3 py-1 text-xs font-bold uppercase tracking-wide",
                  levelConfig[level].header,
                )}
              >
                {levelConfig[level].label}
                <span className="rounded-full bg-white/60 px-1.5 py-0.5 text-[10px] font-semibold">
                  {items.length}
                </span>
              </div>
              {items.length === 0 ? (
                <p className="text-sm text-slate-400">None this period.</p>
              ) : (
                <div className="space-y-3">
                  {items.map((risk) => (
                    <article
                      key={risk.id}
                      className={cn(
                        "rounded-lg border p-4",
                        levelConfig[level].card,
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-medium text-navy-900">{risk.title}</h3>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                            levelConfig[level].badge,
                          )}
                        >
                          {level}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-700">
                        {risk.description}
                      </p>
                      <div className="mt-3 rounded-md border border-navy-100 bg-white/80 p-3">
                        <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">
                          Mitigation
                        </p>
                        <p className="mt-1 text-sm text-slate-700">
                          {risk.mitigation}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                          Owner: {risk.owner}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
