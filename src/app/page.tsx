import { Report } from "@/components/Report";
import {
  getLatestUpdate,
  getMilestonesCatalog,
  getProjectMeta,
  getSprintConfig,
  getUpdateIndex,
  parseTab,
} from "@/lib/updates";

interface HomePageProps {
  searchParams: Promise<{ tab?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { tab: tabParam } = await searchParams;
  const project = getProjectMeta();
  const update = getLatestUpdate();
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
