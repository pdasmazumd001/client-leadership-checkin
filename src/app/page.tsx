import { Report } from "@/components/Report";
import {
  getLatestUpdate,
  getProjectMeta,
  getUpdateIndex,
} from "@/lib/updates";

export default function HomePage() {
  const project = getProjectMeta();
  const update = getLatestUpdate();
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
