export type RiskLevel = "critical" | "high" | "medium" | "low";

export type WorkstreamId = "design" | "build" | "testing" | "data_mapping";

export type TabId = "overview" | "timeline" | "milestones";

export interface ProjectMeta {
  clientName: string;
  projectName: string;
  engagementLead: string;
  startDate: string;
  targetEndDate: string;
}

export interface WorkstreamStatus {
  id: WorkstreamId;
  name: string;
  status: "green" | "yellow" | "red";
  summary: string;
  highlights: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  impact?: string;
}

export interface RiskIndicator {
  id: string;
  title: string;
  level: RiskLevel;
  description: string;
  mitigation: string;
  owner: string;
}

export interface WeeklyUpdate {
  weekOf: string;
  weekNumber: number;
  reportDate: string;
  executiveSummary: string;
  overallStatus: "green" | "yellow" | "red";
  achievements: Achievement[];
  workstreams: WorkstreamStatus[];
  risks: RiskIndicator[];
}

export interface WeeklyUpdateIndex {
  updates: Array<{
    weekOf: string;
    weekNumber: number;
    reportDate: string;
    overallStatus: "green" | "yellow" | "red";
  }>;
}

export interface PencilsDownPeriod {
  startDate: string;
  endDate: string;
  label: string;
  description?: string;
}

export interface SprintDefinition {
  id: string;
  number?: number;
  label: string;
  startDate: string;
  endDate: string;
  status: "completed" | "in_progress" | "upcoming";
  features: string[];
  includesPencilsDown?: boolean;
  weekWeight?: number;
}

export interface SprintConfig {
  sprints: SprintDefinition[];
  pencilsDown: PencilsDownPeriod;
  currentSprintId: string;
}

export interface Deliverable {
  id: string;
  title: string;
  targetDate: string;
  owner: string;
  status: "completed" | "in_progress" | "upcoming" | "at_risk";
  description: string;
}

export interface MilestoneGroup {
  id: string;
  name: string;
  deliverables: Deliverable[];
}

export interface MilestonesCatalog {
  intro: string;
  groups: MilestoneGroup[];
}

export interface SprintWeekDay {
  date: string;
  label: string;
  isPencilsDown: boolean;
}

export interface SprintWeek {
  weekNumber: number;
  days: SprintWeekDay[];
}

export interface Sprint {
  id: string;
  number?: number;
  label: string;
  startDate: string;
  endDate: string;
  weeks: SprintWeek[];
  status: "completed" | "in_progress" | "upcoming";
  features: string[];
  includesPencilsDown?: boolean;
  weekWeight?: number;
}
