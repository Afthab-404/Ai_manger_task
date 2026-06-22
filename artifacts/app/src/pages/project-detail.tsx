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
import { Plus, ArrowLeft, CheckSquare, Settings } from "lucide-react";

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:id");
  const projectId = params?.id ? parseInt(params.id, 10) : 0;
  
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data: project, isLoading: isLoadingProject } = useGetProject(projectId, {
    query: { enabled: !!projectId, queryKey: getGetProjectQueryKey(projectId) }
  });
  
  const { data: progress } = useGetProjectProgress(projectId, {
    query: { enabled: !!projectId }
  });

  const { data: tasks, isLoading: isLoadingTasks } = useListTasks(
    { projectId, status: statusFilter === "all" ? null : statusFilter },
    { query: { enabled: !!projectId } }
  );

  if (isLoadingProject) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!project) return <div>Project not found</div>;

  return (
    <PageTransition className="space-y-6">
      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
        <Link href="/projects" className="hover:text-foreground flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>
      </div>

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: project.color }} />
            <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
            <ProjectStatusBadge status={project.status} />
          </div>
          {project.description && (
            <p className="text-muted-foreground mt-1 max-w-2xl">{project.description}</p>
          )}
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setSettingsOpen(true)}><Settings className="w-4 h-4 mr-2" /> Settings</Button>
          <Button onClick={() => setTaskFormOpen(true)}><Plus className="w-4 h-4 mr-2" /> New Task</Button>
        </div>
      </div>

      {progress && (
        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <div className="flex justify-between text-sm font-medium mb-2">
            <span>Progress</span>
            <span>{Math.round(progress.completionPct)}%</span>
          </div>
          <Progress value={progress.completionPct} className="h-2 mb-6" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
            <div>
              <div className="text-2xl font-bold">{progress.total}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Total Tasks</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-500">{progress.todo}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Todo</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-500">{progress.inProgress + progress.inReview}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Active</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-500">{progress.done}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Done</div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8">
        <Tabs defaultValue="all" value={statusFilter} onValueChange={setStatusFilter}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold">Tasks</h3>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="todo">Todo</TabsTrigger>
              <TabsTrigger value="in_progress">In Progress</TabsTrigger>
              <TabsTrigger value="done">Done</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value={statusFilter} className="mt-0 outline-none">
            {isLoadingTasks ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
              </div>
            ) : tasks?.length === 0 ? (
              <div className="rounded-xl border border-dashed bg-card/50 text-card-foreground p-6 flex flex-col items-center justify-center py-16 text-center">
                <CheckSquare className="w-10 h-10 text-muted-foreground/40 mb-3" />
                <h3 className="text-base font-semibold">No tasks found</h3>
                <p className="text-sm text-muted-foreground mt-1 mb-4">There are no tasks matching this filter.</p>
                <Button variant="outline" size="sm" onClick={() => setTaskFormOpen(true)}>Create Task</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasks?.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <TaskFormDialog 
        defaultProjectId={projectId} 
        open={taskFormOpen} 
        onOpenChange={setTaskFormOpen} 
      />
      
      <ProjectSettingsDialog 
        project={project} 
        open={settingsOpen} 
        onOpenChange={setSettingsOpen} 
      />
    </PageTransition>
  );
}
