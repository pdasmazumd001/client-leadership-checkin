import Link from "next/link";
import { cn, formatWeekRange } from "@/lib/utils";

interface WeekSelectorProps {
  weeks: Array<{
    weekOf: string;
    weekNumber: number;
    overallStatus: "green" | "yellow" | "red";
  }>;
  activeWeek: string;
}

const dotColors = {
  green: "bg-emerald-500",
  yellow: "bg-amber-500",
  red: "bg-rose-500",
};

export function WeekSelector({ weeks, activeWeek }: WeekSelectorProps) {
  if (weeks.length <= 1) return null;

  return (
    <nav
      aria-label="Weekly reports"
      className="no-print border-b border-navy-800 bg-navy-950"
    >
      <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-6 py-3">
        {weeks.map((week) => (
          <Link
            key={week.weekOf}
            href={week.weekOf === activeWeek ? "/" : `/week/${week.weekOf}`}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              week.weekOf === activeWeek
                ? "bg-navy-700 text-gold-400 ring-1 ring-gold-500/30"
                : "text-navy-200 hover:bg-navy-800 hover:text-white",
            )}
          >
            <span
              className={cn("h-2 w-2 rounded-full", dotColors[week.overallStatus])}
            />
            W{week.weekNumber} · {formatWeekRange(week.weekOf)}
          </Link>
        ))}
      </div>
    </nav>
  );
}
