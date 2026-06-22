import { Badge } from "@/components/ui/badge";

export type TaskStatus = 'todo' | 'in_progress' | 'in_review' | 'done';

const statusConfig: Record<TaskStatus, { label: string, className: string }> = {
  todo: { label: "Todo", className: "bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700" },
  in_progress: { label: "In Progress", className: "bg-blue-500/15 text-blue-700 hover:bg-blue-500/25 border-blue-500/20 dark:text-blue-400" },
  in_review: { label: "In Review", className: "bg-purple-500/15 text-purple-700 hover:bg-purple-500/25 border-purple-500/20 dark:text-purple-400" },
  done: { label: "Done", className: "bg-green-500/15 text-green-700 hover:bg-green-500/25 border-green-500/20 dark:text-green-400" }
};

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const config = statusConfig[status] || statusConfig.todo;
  return (
    <Badge variant="outline" className={`font-semibold ${config.className}`}>
      {config.label}
    </Badge>
  );
}
