import { notFound } from "next/navigation";
import { Report } from "@/components/Report";
import {
  getAllWeekIds,
  getProjectMeta,
  getUpdateIndex,
  getWeeklyUpdate,
} from "@/lib/updates";

interface WeekPageProps {
  params: Promise<{ weekOf: string }>;
}

export async function generateStaticParams() {
  return getAllWeekIds().map((weekOf) => ({ weekOf }));
}

export default async function WeekPage({ params }: WeekPageProps) {
  const { weekOf } = await params;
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
      engagementLead={project.engagementLead}
      projectStart={project.startDate}
      projectEnd={project.targetEndDate}
      update={update}
      allWeeks={index.updates.sort((a, b) => b.weekOf.localeCompare(a.weekOf))}
    />
  );
}
