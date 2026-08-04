import type { Achievement } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface AchievementsProps {
  achievements: Achievement[];
}

export function Achievements({ achievements }: AchievementsProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        Achievements This Week
      </h2>
      {achievements.length === 0 ? (
        <p className="text-sm text-slate-500">No achievements recorded.</p>
      ) : (
        <ul className="space-y-4">
          {achievements.map((item) => (
            <li
              key={item.id}
              className="border-l-4 border-emerald-400 pl-4"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-medium text-slate-900">{item.title}</h3>
                <time className="text-xs text-slate-500">
                  {formatDate(item.date)}
                </time>
              </div>
              <p className="mt-1 text-sm text-slate-600">{item.description}</p>
              {item.impact && (
                <p className="mt-1 text-xs font-medium text-emerald-700">
                  Impact: {item.impact}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
