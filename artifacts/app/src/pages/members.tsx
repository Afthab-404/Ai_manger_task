import { useState } from "react";
import { useListMembers, useDeleteMember, getListMembersQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { PageTransition } from "@/components/layout/page-transition";
import { MemberFormDialog } from "@/components/members/member-form-dialog";
import { MemberAvatar } from "@/components/shared/member-avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Plus, MoreVertical, Edit2, Trash2, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Member } from "@workspace/api-client-react/src/generated/api.schemas";

const roleColors: Record<string, string> = {
  admin: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  manager: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  developer: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  designer: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  qa: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
};

export default function Members() {
  const [formOpen, setFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | undefined>(undefined);
  const { data: members, isLoading } = useListMembers();
  const deleteMember = useDeleteMember();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleEdit = (member: Member) => {
    setEditingMember(member);
    setFormOpen(true);
  };

  const handleCreate = () => {
    setEditingMember(undefined);
    setFormOpen(true);
  };

  const handleDelete = (member: Member) => {
    if (confirm(`Are you sure you want to remove ${member.name} from the team?`)) {
      deleteMember.mutate({ id: member.id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListMembersQueryKey() });
          toast({ title: "Member removed" });
        },
        onError: () => toast({ title: "Failed to remove member", variant: "destructive" })
      });
    }
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Team</h2>
          <p className="text-muted-foreground mt-2">Manage the people in your workspace.</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="w-4 h-4 mr-2" /> Add Member
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
      ) : members?.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card/50 text-card-foreground p-12 flex flex-col items-center justify-center text-center">
          <Users className="w-12 h-12 text-muted-foreground/40 mb-4" />
          <h3 className="text-lg font-semibold">No team members yet</h3>
          <p className="text-muted-foreground mt-2 max-w-sm mb-6">
            Invite people to collaborate and assign them to tasks.
          </p>
          <Button onClick={handleCreate}>Add Team Member</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {members?.map(member => (
            <Card key={member.id} className="hover:border-border transition-colors group">
              <CardContent className="p-5 flex items-start gap-4">
                <MemberAvatar name={member.name} avatarUrl={member.avatarUrl} className="h-12 w-12 text-lg mt-1" />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-lg truncate">{member.name}</h4>
                      <p className="text-sm text-muted-foreground truncate">{member.email}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity -mr-2">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(member)}>
                          <Edit2 className="h-4 w-4 mr-2" /> Edit Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleDelete(member)} className="text-destructive focus:text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" /> Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  <div className="mt-4">
                    <Badge variant="secondary" className={`${roleColors[member.role] || "bg-secondary text-secondary-foreground"} capitalize tracking-tight font-semibold`}>
                      {member.role}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <MemberFormDialog 
        member={editingMember}
        open={formOpen} 
        onOpenChange={setFormOpen} 
      />
    </PageTransition>
  );
}
