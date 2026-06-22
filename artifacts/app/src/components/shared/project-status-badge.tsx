import { Badge } from "@/components/ui/badge";

export type ProjectStatus = 'active' | 'on_hold' | 'completed' | 'archived';

const statusConfig: Record<ProjectStatus, { label: string, className: string }> = {
  active: { label: "Active", className: "bg-blue-500/15 text-blue-700 hover:bg-blue-500/25 border-blue-500/20" },
  on_hold: { label: "On Hold", className: "bg-amber-500/15 text-amber-700 hover:bg-amber-500/25 border-amber-500/20" },
  completed: { label: "Completed", className: "bg-green-500/15 text-green-700 hover:bg-green-500/25 border-green-500/20" },
  archived: { label: "Archived", className: "bg-slate-500/15 text-slate-700 hover:bg-slate-500/25 border-slate-500/20" }
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const config = statusConfig[status] || statusConfig.active;
  return (
    <Badge variant="outline" className={`font-semibold ${config.className}`}>
      {config.label}
    </Badge>
  );
}
