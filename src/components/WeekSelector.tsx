import Link from "next/link";
import { cn, formatDate } from "@/lib/utils";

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
      className="border-b border-slate-200 bg-slate-50"
    >
      <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-6 py-3">
        {weeks.map((week) => (
          <Link
            key={week.weekOf}
            href={week.weekOf === activeWeek ? "/" : `/week/${week.weekOf}`}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              week.weekOf === activeWeek
                ? "bg-white text-brand-700 shadow-sm ring-1 ring-slate-200"
                : "text-slate-600 hover:bg-white hover:text-slate-900",
            )}
          >
            <span
              className={cn("h-2 w-2 rounded-full", dotColors[week.overallStatus])}
            />
            W{week.weekNumber} · {formatDate(week.weekOf)}
          </Link>
        ))}
      </div>
    </nav>
  );
}
