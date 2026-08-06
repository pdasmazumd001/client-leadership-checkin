import {
  buildSprints,
  buildTimelineWeekColumns,
  getSprintColumnSpan,
  groupColumnsByMonth,
  pencilsDownColumnSpan,
} from "@/lib/sprints";
import type { Sprint, SprintConfig } from "@/lib/types";
import { cn, formatDateRange, formatWeekRange } from "@/lib/utils";

interface SprintTimelineTabProps {
  config: SprintConfig;
  checkInWeekOf: string;
}

function getChevronStyleClass(sprint: Sprint): string {
  if (sprint.includesPencilsDown) return "timeline-chevron-pencils";
  if (sprint.status === "in_progress") return "timeline-chevron-active";
  if (sprint.status === "completed") return "timeline-chevron-completed";
  return "timeline-chevron-upcoming";
}

function HereMarker({ weekOf }: { weekOf: string }) {
  return (
    <div className="flex flex-col items-center leading-none">
      <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-emerald-600">
        We are here
      </span>
      <span className="mt-0.5 text-[10px] font-medium text-emerald-700">
        {formatWeekRange(weekOf)}
      </span>
      <svg
        aria-hidden
        className="mt-1 h-4 w-4 text-emerald-500"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 16l-6-6h12l-6 6z" />
      </svg>
    </div>
  );
}

function SprintMilestones() {
  return (
    <div className="mt-1.5 flex flex-wrap justify-end gap-1">
      <span className="rounded border border-violet-300 bg-violet-50 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-violet-800">
        PM Testing
      </span>
      <span className="rounded border border-sky-300 bg-sky-50 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-sky-800">
        SDD
      </span>
    </div>
  );
}

function SprintColumn({
  sprint,
  flexWeight,
  isLast,
}: {
  sprint: Sprint;
  flexWeight: number;
  isLast: boolean;
}) {
  return (
    <div
      className="flex min-w-[5rem] flex-col pr-3"
      style={{ flex: flexWeight }}
    >
      <div
        className={cn(
          "timeline-chevron-shape flex items-center justify-center px-2",
          !isLast && "mr-2",
          isLast && "timeline-chevron-shape-last",
          getChevronStyleClass(sprint),
        )}
      >
        <div className="relative z-10 text-center leading-tight">
          <p className="text-xs font-bold">{sprint.label}</p>
          <p className="chevron-subtext text-[9px] font-medium">
            {formatDateRange(sprint.startDate, sprint.endDate)}
          </p>
        </div>
      </div>

      <ul className="mt-1.5 space-y-0.5 px-0.5">
        {sprint.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-1 text-[10px] leading-snug text-slate-700"
          >
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
            {feature}
          </li>
        ))}
      </ul>

      <SprintMilestones />

      {sprint.status === "in_progress" && (
        <p className="mt-1 text-center text-[8px] font-bold uppercase tracking-wider text-gold-600">
          ● Current
        </p>
      )}
    </div>
  );
}

export function SprintTimelineTab({
  config,
  checkInWeekOf,
}: SprintTimelineTabProps) {
  const sprints = buildSprints(config);
  const { pencilsDown } = config;
  const columns = buildTimelineWeekColumns(
    sprints,
    pencilsDown,
    checkInWeekOf,
  );
  const monthGroups = groupColumnsByMonth(columns);
  const pdSpan = pencilsDownColumnSpan(columns);

  const gridStyle = {
    gridTemplateColumns: `repeat(${columns.length}, minmax(3.75rem, 1fr))`,
  };

  return (
    <div className="space-y-3">
      <section className="section-card overflow-x-auto p-0">
        <div className="border-b border-navy-100 px-4 py-3">
          <h2 className="section-title mb-0">Sprint Timeline</h2>
        </div>

        <div className="min-w-[820px] px-3 pb-3 pt-2">
          {/* Month band */}
          <div className="grid border-b border-navy-200" style={gridStyle}>
            {monthGroups.map((group, i) => (
              <div
                key={`${group.monthLabel}-${i}`}
                className="border-r border-navy-100 bg-navy-900 py-1.5 text-center text-[10px] font-bold uppercase tracking-widest text-gold-400 last:border-r-0"
                style={{ gridColumn: `span ${group.span}` }}
              >
                {group.monthLabel} 2026
              </div>
            ))}
          </div>

          {/* Week headers + we-are-here overlay row */}
          <div className="relative grid border-b border-navy-200" style={gridStyle}>
            {columns.map((col) => (
              <div
                key={col.weekStart}
                className={cn(
                  "border-r border-navy-100 px-0.5 py-1.5 text-center last:border-r-0",
                  col.isCheckInWeek
                    ? "bg-emerald-50/90"
                    : col.pencilsDownCoverage !== "none"
                      ? "bg-amber-50"
                      : "bg-navy-50/80",
                )}
              >
                {col.isCheckInWeek ? (
                  <HereMarker weekOf={checkInWeekOf} />
                ) : (
                  <>
                    <p className="text-[8px] font-bold uppercase text-navy-500">
                      {col.sprintNumber != null
                        ? `S${col.sprintNumber}·W${col.sprintWeek}`
                        : `Lean·W${col.sprintWeek}`}
                    </p>
                    <p className="text-[10px] font-semibold text-navy-900">
                      {col.shortLabel}
                    </p>
                    {col.pencilsDownCoverage !== "none" && (
                      <p className="mt-0.5 text-[7px] font-bold uppercase text-amber-700">
                        PD
                      </p>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>

          {pdSpan && (
            <div className="grid py-1" style={gridStyle}>
              <div
                className="flex items-center justify-center rounded-sm bg-amber-100 py-0.5"
                style={{
                  gridColumn: `${pdSpan.start + 1} / ${pdSpan.end + 2}`,
                }}
              >
                <p className="text-[9px] font-semibold text-amber-900">
                  ✏ {pencilsDown.label} ·{" "}
                  {formatDateRange(pencilsDown.startDate, pencilsDown.endDate)}
                </p>
              </div>
            </div>
          )}

          {/* Chevrons + features + milestones */}
          <div className="flex border-y border-navy-100 py-2">
            {sprints.map((sprint, i) => (
              <SprintColumn
                key={sprint.id}
                sprint={sprint}
                flexWeight={getSprintColumnSpan(sprint)}
                isLast={i === sprints.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Compact legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg border border-navy-100 bg-white px-4 py-2.5 text-[10px] text-slate-600">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-10 shrink-0 rounded-sm bg-[#3d5a8a]" />
          Sprint chevron
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-10 shrink-0 rounded-sm border-l-2 border-amber-500 bg-[#3d5a8a]" />
          Pencils down sprint
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-10 shrink-0 rounded-sm border-b-2 border-gold-400 bg-[#3d5a8a]" />
          Current sprint
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-10 shrink-0 rounded-sm bg-[#3d5a8a] opacity-[0.72]" />
          Upcoming sprint
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="rounded border border-violet-300 bg-violet-50 px-1.5 py-0.5 text-[8px] font-bold text-violet-800">
            PM Testing
          </span>
          PM Testing milestone
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="rounded border border-sky-300 bg-sky-50 px-1.5 py-0.5 text-[8px] font-bold text-sky-800">
            SDD
          </span>
          SDD milestone
        </span>
      </div>
    </div>
  );
}
