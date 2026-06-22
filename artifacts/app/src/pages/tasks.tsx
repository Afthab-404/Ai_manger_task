import { useState } from "react";
import { useListTasks, useListProjects, useListMembers } from "@workspace/api-client-react";
import { PageTransition } from "@/components/layout/page-transition";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskFormDialog } from "@/components/tasks/task-form-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, CheckSquare, Filter } from "lucide-react";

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

  return (
    <PageTransition className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Tasks</h2>
          <p className="text-muted-foreground mt-2">Manage and track work across all projects.</p>
        </div>
        <Button onClick={() => setTaskFormOpen(true)}>
          <Plus className="w-4 h-4 mr-2" /> New Task
        </Button>
      </div>

      <div className="bg-card border rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-sm">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mr-2">
          <Filter className="w-4 h-4" /> Filters:
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Status" />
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
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            {projects?.map(p => (
              <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Assignee" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Assignees</SelectItem>
            {members?.map(m => (
              <SelectItem key={m.id} value={m.id.toString()}>{m.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(statusFilter !== "all" || projectFilter !== "all" || assigneeFilter !== "all") && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {
              setStatusFilter("all");
              setProjectFilter("all");
              setAssigneeFilter("all");
            }}
          >
            Clear
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
      ) : tasks?.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card/50 text-card-foreground p-12 flex flex-col items-center justify-center text-center">
          <CheckSquare className="w-12 h-12 text-muted-foreground/40 mb-4" />
          <h3 className="text-lg font-semibold">No tasks found</h3>
          <p className="text-muted-foreground mt-2 max-w-sm mb-6">
            There are no tasks matching your current filters, or you haven't created any tasks yet.
          </p>
          <Button onClick={() => setTaskFormOpen(true)}>Create your first task</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tasks?.map(task => (
            <TaskCard key={task.id} task={task} showProject={true} />
          ))}
        </div>
      )}

      <TaskFormDialog 
        open={taskFormOpen} 
        onOpenChange={setTaskFormOpen} 
      />
    </PageTransition>
  );
}
