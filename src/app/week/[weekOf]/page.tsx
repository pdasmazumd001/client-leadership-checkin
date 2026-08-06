import { notFound } from "next/navigation";
import { Report } from "@/components/Report";
import {
  getAllWeekIds,
  getMilestonesCatalog,
  getProjectMeta,
  getSprintConfig,
  getUpdateIndex,
  getWeeklyUpdate,
  parseTab,
} from "@/lib/updates";

interface WeekPageProps {
  params: Promise<{ weekOf: string }>;
  searchParams: Promise<{ tab?: string }>;
}

export async function generateStaticParams() {
  return getAllWeekIds().map((weekOf) => ({ weekOf }));
}

export default async function WeekPage({ params, searchParams }: WeekPageProps) {
  const { weekOf } = await params;
  const { tab: tabParam } = await searchParams;
  const weeks = getAllWeekIds();

  if (!weeks.includes(weekOf)) {
    notFound();
  }

  const project = getProjectMeta();
  const update = getWeeklyUpdate(weekOf);
  const index = getUpdateIndex();

  return (
    <Report
      clientName={project.clientName}
      projectName={project.projectName}
      update={update}
      allWeeks={index.updates.sort((a, b) => b.weekOf.localeCompare(a.weekOf))}
      activeTab={parseTab(tabParam)}
      sprintConfig={getSprintConfig()}
      milestonesCatalog={getMilestonesCatalog()}
    />
  );
}
