import { useState } from "react";
import { Task } from "@workspace/api-client-react/src/generated/api.schemas";
import { Card, CardContent } from "@/components/ui/card";
import { TaskStatusBadge } from "@/components/shared/task-status-badge";
import { TaskPriorityBadge } from "@/components/shared/task-priority-badge";
import { MemberAvatar } from "@/components/shared/member-avatar";
import { Calendar, MoreVertical, Edit2, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useDeleteTask, getListTasksQueryKey, getGetProjectProgressQueryKey, useListMembers, useListProjects } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { TaskFormDialog } from "./task-form-dialog";

interface TaskCardProps {
  task: Task;
  showProject?: boolean;
}

export function TaskCard({ task, showProject = false }: TaskCardProps) {
  const { data: members } = useListMembers();
  const { data: projects } = useListProjects();
  const deleteTask = useDeleteTask();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [editOpen, setEditOpen] = useState(false);

  const assignee = members?.find(m => m.id === task.assigneeId);
  const project = projects?.find(p => p.id === task.projectId);

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTask.mutate({ id: task.id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTasksQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetProjectProgressQueryKey(task.projectId) });
          toast({ title: "Task deleted" });
        },
        onError: () => toast({ title: "Failed to delete task", variant: "destructive" })
      });
    }
  };

  return (
    <>
      <Card className="hover:border-border transition-colors group">
        <CardContent className="p-4 flex flex-col gap-3">
          <div className="flex justify-between items-start gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <TaskPriorityBadge priority={task.priority} />
                {showProject && project && (
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded">
                    {project.name}
                  </span>
                )}
              </div>
              <h4 className="font-semibold leading-tight mt-1">{task.title}</h4>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity -mr-2 -mt-2">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setEditOpen(true)}>
                  <Edit2 className="h-4 w-4 mr-2" /> Edit Task
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleDelete} className="text-destructive focus:text-destructive">
                  <Trash2 className="h-4 w-4 mr-2" /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center justify-between mt-2 pt-3 border-t border-border/50">
            <TaskStatusBadge status={task.status} />
            
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              {task.dueDate && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {format(new Date(task.dueDate), 'MMM d')}
                </div>
              )}
              {assignee ? (
                <MemberAvatar name={assignee.name} avatarUrl={assignee.avatarUrl} className="h-6 w-6" />
              ) : (
                <div className="h-6 w-6 rounded-full border border-dashed border-muted-foreground/30 flex items-center justify-center text-[10px]" title="Unassigned">
                  ?
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <TaskFormDialog 
        task={task} 
        open={editOpen} 
        onOpenChange={setEditOpen} 
      />
    </>
  );
}
