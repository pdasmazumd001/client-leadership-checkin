import type { InFlightTask } from "@/lib/types";
import { cn, formatDate, statusLabel } from "@/lib/utils";

interface InFlightTasksProps {
  tasks: InFlightTask[];
}

const taskStatusStyles = {
  on_track: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  at_risk: "bg-amber-50 text-amber-700 ring-amber-200",
  blocked: "bg-rose-50 text-rose-700 ring-rose-200",
  complete: "bg-slate-50 text-slate-600 ring-slate-200",
};

export function InFlightTasks({ tasks }: InFlightTasksProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        In-Flight Tasks
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th className="pb-3 pr-4 font-medium">Task</th>
              <th className="pb-3 pr-4 font-medium">Owner</th>
              <th className="pb-3 pr-4 font-medium">Due</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tasks.map((task) => (
              <tr key={task.id}>
                <td className="py-3 pr-4">
                  <p className="font-medium text-slate-900">{task.title}</p>
                  {task.notes && (
                    <p className="mt-0.5 text-xs text-slate-500">{task.notes}</p>
                  )}
                </td>
                <td className="py-3 pr-4 text-slate-600">{task.owner}</td>
                <td className="py-3 pr-4 text-slate-600">
                  {formatDate(task.dueDate)}
                </td>
                <td className="py-3">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset",
                      taskStatusStyles[task.status],
                    )}
                  >
                    {statusLabel(task.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
