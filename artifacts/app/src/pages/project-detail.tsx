import { useState } from "react";
import { useRoute, Link } from "wouter";
import { useGetProject, useGetProjectProgress, useListTasks, getGetProjectQueryKey } from "@workspace/api-client-react";
import { PageTransition } from "@/components/layout/page-transition";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskFormDialog } from "@/components/tasks/task-form-dialog";
import { ProjectSettingsDialog } from "@/components/projects/project-settings-dialog";
import { ProjectStatusBadge } from "@/components/shared/project-status-badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, ArrowLeft, CheckSquare, Settings2 } from "lucide-react";

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:id");
  const projectId = params?.id ? parseInt(params.id, 10) : 0;

  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data: project, isLoading: isLoadingProject } = useGetProject(projectId, {
    query: { enabled: !!projectId, queryKey: getGetProjectQueryKey(projectId) },
  });
  const { data: progress } = useGetProjectProgress(projectId, { query: { enabled: !!projectId } });
  const { data: tasks, isLoading: isLoadingTasks } = useListTasks(
    { projectId, status: statusFilter === "all" ? null : statusFilter },
    { query: { enabled: !!projectId } }
  );

  if (isLoadingProject) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-36 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h3 className="text-lg font-semibold">Project not found</h3>
        <Link href="/projects" className="mt-3 text-sm text-primary hover:underline">Back to Projects</Link>
      </div>
    );
  }

  const progressStats = [
    { label: "Total", value: progress?.total ?? 0, color: "text-foreground" },
    { label: "Todo", value: progress?.todo ?? 0, color: "text-muted-foreground" },
    { label: "Active", value: (progress?.inProgress ?? 0) + (progress?.inReview ?? 0), color: "text-blue-500" },
    { label: "Done", value: progress?.done ?? 0, color: "text-green-500" },
  ];

  return (
    <PageTransition className="space-y-5 md:space-y-6">
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Projects
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg mt-0.5 shrink-0" style={{ backgroundColor: project.color }} />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{project.name}</h1>
              <ProjectStatusBadge status={project.status} />
            </div>
            {project.description && (
              <p className="text-muted-foreground mt-1 text-sm max-w-2xl">{project.description}</p>
            )}
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={() => setSettingsOpen(true)}>
            <Settings2 className="w-4 h-4 mr-1.5" />
            <span className="hidden sm:inline">Settings</span>
          </Button>
          <Button size="sm" onClick={() => setTaskFormOpen(true)}>
            <Plus className="w-4 h-4 mr-1.5" />
            <span className="hidden sm:inline">New Task</span>
            <span className="sm:hidden">Task</span>
          </Button>
        </div>
      </div>

      {/* Progress card */}
      {progress && (
        <div className="bg-card border rounded-xl p-4 md:p-6 shadow-sm">
          <div className="flex items-center justify-between text-sm font-medium mb-2">
            <span className="text-muted-foreground">Completion</span>
            <span className="text-lg font-bold tabular-nums">{Math.round(progress.completionPct)}%</span>
          </div>
          <Progress value={progress.completionPct} className="h-2.5 mb-5" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border/60">
            {progressStats.map(({ label, value, color }) => (
              <div key={label} className="text-center sm:text-left">
                <div className={`text-xl md:text-2xl font-bold tabular-nums ${color}`}>{value}</div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tasks section */}
      <div>
        <Tabs defaultValue="all" value={statusFilter} onValueChange={setStatusFilter}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h3 className="text-lg font-semibold">Tasks</h3>
            <TabsList className="w-full sm:w-auto">
              <TabsTrigger value="all" className="flex-1 sm:flex-none text-xs sm:text-sm">All</TabsTrigger>
              <TabsTrigger value="todo" className="flex-1 sm:flex-none text-xs sm:text-sm">Todo</TabsTrigger>
              <TabsTrigger value="in_progress" className="flex-1 sm:flex-none text-xs sm:text-sm">Active</TabsTrigger>
              <TabsTrigger value="done" className="flex-1 sm:flex-none text-xs sm:text-sm">Done</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value={statusFilter} className="mt-0 outline-none">
            {isLoadingTasks ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
              </div>
            ) : tasks?.length === 0 ? (
              <div className="rounded-xl border border-dashed bg-card/50 p-10 flex flex-col items-center justify-center text-center">
                <CheckSquare className="w-9 h-9 text-muted-foreground/40 mb-3" />
                <h3 className="text-sm font-semibold">No tasks here</h3>
                <p className="text-xs text-muted-foreground mt-1 mb-4">
                  {statusFilter === "all" ? "Create the first task for this project." : "No tasks match this filter."}
                </p>
                {statusFilter === "all" && (
                  <Button variant="outline" size="sm" onClick={() => setTaskFormOpen(true)}>
                    <Plus className="w-3.5 h-3.5 mr-1.5" /> Create Task
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {tasks?.map(task => <TaskCard key={task.id} task={task} />)}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <TaskFormDialog defaultProjectId={projectId} open={taskFormOpen} onOpenChange={setTaskFormOpen} />
      <ProjectSettingsDialog project={project} open={settingsOpen} onOpenChange={setSettingsOpen} />
    </PageTransition>
  );
}
