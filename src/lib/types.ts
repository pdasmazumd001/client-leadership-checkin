export type RiskLevel = "none" | "low" | "medium" | "high";

export interface ProjectMeta {
  clientName: string;
  projectName: string;
  engagementLead: string;
  startDate: string;
  targetEndDate: string;
}

export interface TimelinePhase {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: "completed" | "in_progress" | "upcoming";
  progressPercent: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  impact?: string;
}

export interface InFlightTask {
  id: string;
  title: string;
  owner: string;
  status: "on_track" | "at_risk" | "blocked" | "complete";
  dueDate: string;
  notes?: string;
}

export interface Milestone {
  id: string;
  title: string;
  targetDate: string;
  description: string;
  status: "upcoming" | "at_risk" | "completed";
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
  timeline: TimelinePhase[];
  achievements: Achievement[];
  inFlightTasks: InFlightTask[];
  upcomingMilestones: Milestone[];
  risks: RiskIndicator[];
  nextWeekFocus: string[];
}

export interface WeeklyUpdateIndex {
  updates: Array<{
    weekOf: string;
    weekNumber: number;
    reportDate: string;
    overallStatus: "green" | "yellow" | "red";
  }>;
}
