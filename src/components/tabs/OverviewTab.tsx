import type { WeeklyUpdate } from "@/lib/types";
import { Achievements } from "../Achievements";
import { RiskByLevel } from "../RiskByLevel";
import { WorkstreamGrid } from "../WorkstreamGrid";

interface OverviewTabProps {
  update: WeeklyUpdate;
}

export function OverviewTab({ update }: OverviewTabProps) {
  return (
    <div className="space-y-6">
      <section className="exec-summary rounded-xl border border-navy-200 bg-white p-8 shadow-md ring-1 ring-navy-900/5">
        <div className="mb-4 flex items-center gap-3">
          <div className="h-8 w-1 rounded-full bg-gold-500" />
          <h2 className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
            Executive Summary
          </h2>
        </div>
        <p className="text-lg leading-relaxed text-slate-700 sm:text-xl sm:leading-8">
          {update.executiveSummary}
        </p>
      </section>

      <Achievements achievements={update.achievements} />
      <WorkstreamGrid workstreams={update.workstreams} />
      <RiskByLevel risks={update.risks} />
    </div>
  );
}
