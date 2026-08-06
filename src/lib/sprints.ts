import type { Sprint, SprintConfig, SprintWeek } from "./types";

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

function parseDate(dateStr: string): Date {
  return new Date(`${dateStr}T12:00:00`);
}

function formatIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function isInRange(date: Date, start: string, end: string): boolean {
  const d = date.getTime();
  return d >= parseDate(start).getTime() && d <= parseDate(end).getTime();
}

function alignToMonday(date: Date): Date {
  const aligned = new Date(date);
  const day = aligned.getDay();
  if (day === 0) aligned.setDate(aligned.getDate() + 1);
  else if (day !== 1) aligned.setDate(aligned.getDate() - (day - 1));
  return aligned;
}

function buildWeeksForSprint(
  startDate: string,
  endDate: string,
  pencilsDown: { startDate: string; endDate: string },
): SprintWeek[] {
  const weeks: SprintWeek[] = [];
  const sprintEnd = parseDate(endDate);
  let weekStart = alignToMonday(parseDate(startDate));

  while (weekStart.getTime() <= sprintEnd.getTime()) {
    const days = [];
    for (let d = 0; d < 5; d++) {
      const day = new Date(weekStart);
      day.setDate(day.getDate() + d);
      if (isInRange(day, startDate, endDate)) {
        days.push({
          date: formatIso(day),
          label: DAY_LABELS[d],
          isPencilsDown: isInRange(
            day,
            pencilsDown.startDate,
            pencilsDown.endDate,
          ),
        });
      }
    }

    if (days.length > 0) {
      weeks.push({ weekNumber: weeks.length + 1, days });
    }

    weekStart.setDate(weekStart.getDate() + 7);
  }

  return weeks;
}

export function buildSprints(config: SprintConfig): Sprint[] {
  return config.sprints.map((def) => ({
    id: def.id,
    number: def.number,
    label: def.label,
    startDate: def.startDate,
    endDate: def.endDate,
    weeks: buildWeeksForSprint(
      def.startDate,
      def.endDate,
      config.pencilsDown,
    ),
    status: def.status,
    features: def.features,
    includesPencilsDown: def.includesPencilsDown,
    weekWeight: def.weekWeight,
  }));
}

export function findSprintForDate(
  sprints: Sprint[],
  dateStr: string,
): Sprint | undefined {
  const d = parseDate(dateStr).getTime();
  return sprints.find(
    (s) =>
      d >= parseDate(s.startDate).getTime() &&
      d <= parseDate(s.endDate).getTime(),
  );
}

export interface TimelineWeekColumn {
  index: number;
  weekStart: string;
  monthKey: string;
  monthLabel: string;
  shortLabel: string;
  isCheckInWeek: boolean;
  pencilsDownCoverage: "none" | "partial" | "full";
  sprintId: string;
  sprintNumber?: number;
  sprintLabel: string;
  sprintWeek: number;
}

export function buildTimelineWeekColumns(
  sprints: Sprint[],
  pencilsDown: { startDate: string; endDate: string },
  checkInWeekOf: string,
): TimelineWeekColumn[] {
  const columns: TimelineWeekColumn[] = [];
  let index = 0;

  for (const sprint of sprints) {
    for (const week of sprint.weeks) {
      const weekStart = week.days[0].date;
      const startDate = parseDate(weekStart);
      const pdDays = week.days.filter((d) => d.isPencilsDown).length;

      columns.push({
        index: index++,
        weekStart,
        monthKey: `${startDate.getFullYear()}-${startDate.getMonth()}`,
        monthLabel: startDate.toLocaleDateString("en-US", { month: "short" }),
        shortLabel: startDate.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        isCheckInWeek: weekStart === checkInWeekOf,
        pencilsDownCoverage:
          pdDays === 0 ? "none" : pdDays === 5 ? "full" : "partial",
        sprintId: sprint.id,
        sprintNumber: sprint.number,
        sprintLabel: sprint.label,
        sprintWeek: week.weekNumber,
      });
    }
  }

  return columns;
}

export function pencilsDownColumnSpan(
  columns: TimelineWeekColumn[],
): { start: number; end: number } | null {
  const withPd = columns.filter((c) => c.pencilsDownCoverage !== "none");
  if (withPd.length === 0) return null;
  return {
    start: withPd[0].index,
    end: withPd[withPd.length - 1].index,
  };
}

export function groupColumnsByMonth(
  columns: TimelineWeekColumn[],
): Array<{ monthLabel: string; span: number }> {
  const groups: Array<{ monthLabel: string; span: number }> = [];
  for (const col of columns) {
    const last = groups[groups.length - 1];
    if (last && last.monthLabel === col.monthLabel) {
      last.span += 1;
    } else {
      groups.push({ monthLabel: col.monthLabel, span: 1 });
    }
  }
  return groups;
}

export function getSprintColumnSpan(sprint: Sprint): number {
  return sprint.weekWeight ?? sprint.weeks.length;
}

export function findColumnIndexForSprint(
  columns: TimelineWeekColumn[],
  sprintId: string,
): number {
  return columns.findIndex((c) => c.sprintId === sprintId);
}
