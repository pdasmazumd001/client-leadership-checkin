import { Suspense } from "react";
import type { TabId, WeeklyUpdate } from "@/lib/types";
import type { MilestonesCatalog, SprintConfig } from "@/lib/types";
import { Header } from "./Header";
import { TabNav } from "./TabNav";
import { WeekSelector } from "./WeekSelector";
import { MilestonesTab } from "./tabs/MilestonesTab";
import { OverviewTab } from "./tabs/OverviewTab";
import { SprintTimelineTab } from "./tabs/SprintTimelineTab";

interface ReportProps {
  clientName: string;
  projectName: string;
  update: WeeklyUpdate;
  allWeeks: Array<{
    weekOf: string;
    weekNumber: number;
    overallStatus: "green" | "yellow" | "red";
  }>;
  activeTab: TabId;
  sprintConfig: SprintConfig;
  milestonesCatalog: MilestonesCatalog;
}

export function Report({
  clientName,
  projectName,
  update,
  allWeeks,
  activeTab,
  sprintConfig,
  milestonesCatalog,
}: ReportProps) {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header projectName={projectName} update={update} />
      <WeekSelector weeks={allWeeks} activeWeek={update.weekOf} />
      <Suspense fallback={<div className="h-12 bg-navy-950" />}>
        <TabNav />
      </Suspense>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {activeTab === "overview" && <OverviewTab update={update} />}
        {activeTab === "timeline" && (
          <SprintTimelineTab
            config={sprintConfig}
            checkInWeekOf={update.weekOf}
          />
        )}
        {activeTab === "milestones" && (
          <MilestonesTab catalog={milestonesCatalog} />
        )}
      </main>

      <footer className="border-t border-navy-200 bg-white py-6 text-center text-xs text-slate-500">
        Confidential · Week {update.weekNumber} Report
      </footer>
    </div>
  );
}
