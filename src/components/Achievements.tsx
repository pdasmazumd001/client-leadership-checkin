import type { Achievement } from "@/lib/types";

interface AchievementsProps {
  achievements: Achievement[];
}

export function Achievements({ achievements }: AchievementsProps) {
  return (
    <section className="section-card">
      <h2 className="section-title">Major Achievements</h2>
      {achievements.length === 0 ? (
        <p className="text-sm text-slate-500">No achievements recorded.</p>
      ) : (
        <ul className="space-y-4">
          {achievements.map((item) => (
            <li key={item.id} className="border-l-4 border-gold-500 pl-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-medium text-navy-900">{item.title}</h3>
                <time className="text-xs text-slate-500">
                  {new Date(`${item.date}T12:00:00`).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </div>
              <p className="mt-1 text-sm text-slate-600">{item.description}</p>
              {item.impact && (
                <p className="mt-1 text-xs font-medium text-navy-700">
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
