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
import { Plus, MoreVertical, Edit2, Trash2, Users, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Member } from "@workspace/api-client-react/src/generated/api.schemas";

const roleConfig: Record<string, { label: string; className: string }> = {
  admin:     { label: "Admin",     className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" },
  manager:   { label: "Manager",   className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  developer: { label: "Developer", className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" },
  designer:  { label: "Designer",  className: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400" },
  qa:        { label: "QA",        className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
};

export default function Members() {
  const [formOpen, setFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | undefined>(undefined);
  const { data: members, isLoading } = useListMembers();
  const deleteMember = useDeleteMember();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleEdit = (member: Member) => { setEditingMember(member); setFormOpen(true); };
  const handleCreate = () => { setEditingMember(undefined); setFormOpen(true); };

  const handleDelete = (member: Member) => {
    if (confirm(`Remove ${member.name} from the team?`)) {
      deleteMember.mutate({ id: member.id }, {
        onSuccess: () => { queryClient.invalidateQueries({ queryKey: getListMembersQueryKey() }); toast({ title: "Member removed" }); },
        onError: () => toast({ title: "Failed to remove member", variant: "destructive" }),
      });
    }
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Team</h2>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            {members && !isLoading ? `${members.length} member${members.length !== 1 ? "s" : ""}` : "Manage your workspace."}
          </p>
        </div>
        <Button size="sm" onClick={handleCreate} className="shrink-0">
          <Plus className="w-4 h-4 mr-1.5" />
          <span className="hidden sm:inline">Add Member</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-28 rounded-xl" />)}
        </div>
      ) : members?.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card/50 p-12 flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-muted-foreground/60" />
          </div>
          <h3 className="text-lg font-semibold">No team members yet</h3>
          <p className="text-muted-foreground mt-1.5 max-w-xs text-sm">Add people to collaborate on projects.</p>
          <Button className="mt-5" onClick={handleCreate}>
            <Plus className="w-4 h-4 mr-2" /> Add Member
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {members?.map(member => {
            const role = roleConfig[member.role] ?? { label: member.role, className: "bg-secondary text-secondary-foreground" };
            return (
              <Card key={member.id} className="hover:shadow-sm transition-all group">
                <CardContent className="p-4 md:p-5">
                  <div className="flex items-start gap-3">
                    <MemberAvatar name={member.name} avatarUrl={member.avatarUrl} className="h-11 w-11 text-base shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <div className="min-w-0">
                          <h4 className="font-semibold text-sm md:text-base truncate leading-tight">{member.name}</h4>
                          <div className="flex items-center gap-1 mt-0.5 text-xs text-muted-foreground">
                            <Mail className="w-3 h-3 shrink-0" />
                            <span className="truncate">{member.email}</span>
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 -mr-1">
                              <MoreVertical className="h-3.5 w-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(member)}>
                              <Edit2 className="h-4 w-4 mr-2" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleDelete(member)} className="text-destructive focus:text-destructive">
                              <Trash2 className="h-4 w-4 mr-2" /> Remove
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <div className="mt-2.5">
                        <Badge variant="secondary" className={`${role.className} text-xs font-medium capitalize`}>
                          {role.label}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <MemberFormDialog member={editingMember} open={formOpen} onOpenChange={setFormOpen} />
    </PageTransition>
  );
}
