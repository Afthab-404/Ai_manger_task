import { useState } from "react";
import { useListTasks, useListProjects, useListMembers } from "@workspace/api-client-react";
import { PageTransition } from "@/components/layout/page-transition";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskFormDialog } from "@/components/tasks/task-form-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, CheckSquare, SlidersHorizontal, X } from "lucide-react";

export default function Tasks() {
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [projectFilter, setProjectFilter] = useState<string>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");

  const { data: projects } = useListProjects();
  const { data: members } = useListMembers();
  const { data: tasks, isLoading } = useListTasks({
    status: statusFilter === "all" ? null : statusFilter,
    projectId: projectFilter === "all" ? null : parseInt(projectFilter, 10),
    assigneeId: assigneeFilter === "all" ? null : parseInt(assigneeFilter, 10),
  });

  const hasFilters = statusFilter !== "all" || projectFilter !== "all" || assigneeFilter !== "all";
  const clearFilters = () => {
    setStatusFilter("all");
    setProjectFilter("all");
    setAssigneeFilter("all");
  };

  return (
    <PageTransition className="space-y-5 md:space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Tasks</h2>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">Track work across all projects.</p>
        </div>
        <Button size="sm" onClick={() => setTaskFormOpen(true)} className="shrink-0">
          <Plus className="w-4 h-4 mr-1.5" />
          <span className="hidden sm:inline">New Task</span>
          <span className="sm:hidden">New</span>
        </Button>
      </div>

      {/* Filter bar */}
      <div className="bg-card border rounded-xl p-3 md:p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filters
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="h-6 px-2 ml-auto text-xs gap-1">
              <X className="w-3 h-3" /> Clear
            </Button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-9 text-sm">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="todo">Todo</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="in_review">In Review</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>

          <Select value={projectFilter} onValueChange={setProjectFilter}>
            <SelectTrigger className="h-9 text-sm">
              <SelectValue placeholder="All Projects" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              {projects?.map(p => (
                <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
            <SelectTrigger className="h-9 text-sm">
              <SelectValue placeholder="All Assignees" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assignees</SelectItem>
              {members?.map(m => (
                <SelectItem key={m.id} value={m.id.toString()}>{m.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Task count */}
      {!isLoading && tasks && tasks.length > 0 && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">{tasks.length} task{tasks.length !== 1 ? "s" : ""}</span>
          {hasFilters && <Badge variant="secondary" className="text-xs">Filtered</Badge>}
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
      ) : tasks?.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card/50 p-10 md:p-14 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
            <CheckSquare className="w-5 h-5 text-muted-foreground/60" />
          </div>
          <h3 className="text-base font-semibold">No tasks found</h3>
          <p className="text-muted-foreground mt-1.5 max-w-xs text-sm">
            {hasFilters ? "Try adjusting your filters." : "Create your first task to get started."}
          </p>
          {!hasFilters && (
            <Button className="mt-5" onClick={() => setTaskFormOpen(true)}>
              <Plus className="w-4 h-4 mr-2" /> Create Task
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
          {tasks?.map(task => (
            <TaskCard key={task.id} task={task} showProject={true} />
          ))}
        </div>
      )}

      <TaskFormDialog open={taskFormOpen} onOpenChange={setTaskFormOpen} />
    </PageTransition>
  );
}
