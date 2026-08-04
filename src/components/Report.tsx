import type { WeeklyUpdate } from "@/lib/types";
import { Achievements } from "./Achievements";
import { Header } from "./Header";
import { InFlightTasks } from "./InFlightTasks";
import { Milestones } from "./Milestones";
import { RiskIndicators } from "./RiskIndicators";
import { Timeline } from "./Timeline";
import { WeekSelector } from "./WeekSelector";

interface ReportProps {
  clientName: string;
  projectName: string;
  engagementLead: string;
  projectStart: string;
  projectEnd: string;
  update: WeeklyUpdate;
  allWeeks: Array<{
    weekOf: string;
    weekNumber: number;
    overallStatus: "green" | "yellow" | "red";
  }>;
}

export function Report({
  clientName,
  projectName,
  engagementLead,
  projectStart,
  projectEnd,
  update,
  allWeeks,
}: ReportProps) {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header
        clientName={clientName}
        projectName={projectName}
        engagementLead={engagementLead}
        update={update}
      />
      <WeekSelector weeks={allWeeks} activeWeek={update.weekOf} />

      <main className="mx-auto max-w-6xl px-6 py-8">
        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-lg font-semibold text-slate-900">
            Executive Summary
          </h2>
          <p className="leading-relaxed text-slate-700">
            {update.executiveSummary}
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <Timeline
            phases={update.timeline}
            projectStart={projectStart}
            projectEnd={projectEnd}
          />
          <RiskIndicators risks={update.risks} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Achievements achievements={update.achievements} />
          <Milestones milestones={update.upcomingMilestones} />
        </div>

        <div className="mt-6">
          <InFlightTasks tasks={update.inFlightTasks} />
        </div>

        {update.nextWeekFocus.length > 0 && (
          <section className="mt-6 rounded-xl border border-brand-200 bg-brand-50 p-6">
            <h2 className="mb-3 text-lg font-semibold text-brand-900">
              Next Week Focus
            </h2>
            <ul className="list-inside list-disc space-y-1 text-sm text-brand-800">
              {update.nextWeekFocus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        Confidential · {clientName} · Week {update.weekNumber} Report
      </footer>
    </div>
  );
}
