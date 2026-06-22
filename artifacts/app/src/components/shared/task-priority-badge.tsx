import { Badge } from "@/components/ui/badge";

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

const priorityConfig: Record<TaskPriority, { label: string, className: string }> = {
  low: { label: "Low", className: "bg-slate-100 text-slate-600 hover:bg-slate-200 border-transparent dark:bg-slate-800 dark:text-slate-400" },
  medium: { label: "Medium", className: "bg-blue-100 text-blue-700 hover:bg-blue-200 border-transparent dark:bg-blue-900/30 dark:text-blue-400" },
  high: { label: "High", className: "bg-orange-100 text-orange-700 hover:bg-orange-200 border-transparent dark:bg-orange-900/30 dark:text-orange-400" },
  urgent: { label: "Urgent", className: "bg-red-100 text-red-700 hover:bg-red-200 border-transparent dark:bg-red-900/30 dark:text-red-400" }
};

export function TaskPriorityBadge({ priority }: { priority: TaskPriority }) {
  const config = priorityConfig[priority] || priorityConfig.medium;
  return (
    <Badge variant="secondary" className={`font-semibold rounded-md ${config.className}`}>
      {config.label}
    </Badge>
  );
}
