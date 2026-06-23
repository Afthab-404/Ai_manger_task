import { useGetDashboardSummary, useGetRecentActivity } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PageTransition } from "@/components/layout/page-transition";
import { Activity, Briefcase, CheckSquare, Clock, Users, TrendingUp, AlertTriangle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const activityIcons: Record<string, React.ReactNode> = {
  task_created: <CheckSquare className="h-3.5 w-3.5 text-blue-500" />,
  task_updated: <Activity className="h-3.5 w-3.5 text-violet-500" />,
  task_completed: <TrendingUp className="h-3.5 w-3.5 text-green-500" />,
  project_created: <Briefcase className="h-3.5 w-3.5 text-primary" />,
  project_updated: <Briefcase className="h-3.5 w-3.5 text-orange-500" />,
  member_added: <Users className="h-3.5 w-3.5 text-pink-500" />,
};

export default function Dashboard() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: activity, isLoading: isLoadingActivity } = useGetRecentActivity();

  const stats = [
    {
      label: "Active Projects",
      value: summary?.activeProjects ?? 0,
      icon: Briefcase,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "In Progress",
      value: summary?.tasksByStatus.in_progress ?? 0,
      icon: Activity,
      color: "text-violet-600",
      bg: "bg-violet-100 dark:bg-violet-900/20",
    },
    {
      label: "Overdue",
      value: summary?.overdueCount ?? 0,
      icon: AlertTriangle,
      color: "text-destructive",
      bg: "bg-destructive/10",
      alert: true,
    },
    {
      label: "Team Members",
      value: summary?.totalMembers ?? 0,
      icon: Users,
      color: "text-emerald-600",
      bg: "bg-emerald-100 dark:bg-emerald-900/20",
    },
  ];

  return (
    <PageTransition className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground mt-1 text-sm md:text-base">Here's what's happening across your projects today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="overflow-hidden">
            <CardContent className="p-4 md:p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs md:text-sm font-medium text-muted-foreground leading-tight">{stat.label}</p>
                  {isLoadingSummary ? (
                    <Skeleton className="h-8 w-12 mt-2" />
                  ) : (
                    <p className={`text-2xl md:text-3xl font-bold mt-1.5 ${stat.alert && (stat.value > 0) ? "text-destructive" : "text-foreground"}`}>
                      {stat.value}
                    </p>
                  )}
                </div>
                <div className={`p-2 rounded-lg ${stat.bg} shrink-0`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Activity + quick breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Activity feed */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base md:text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingActivity ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex gap-3">
                      <Skeleton className="h-7 w-7 rounded-full shrink-0" />
                      <div className="flex-1 space-y-1.5">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : activity?.length === 0 ? (
                <div className="py-10 text-center text-muted-foreground text-sm">
                  <Activity className="h-8 w-8 mx-auto mb-2 opacity-30" />
                  No recent activity yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {activity?.map((item, i) => (
                    <div key={item.id} className={`flex gap-3 ${i < (activity.length - 1) ? "pb-4 border-b border-border/50" : ""}`}>
                      <div className="mt-0.5 w-7 h-7 rounded-full bg-muted flex items-center justify-center shrink-0">
                        {activityIcons[item.type] ?? <Activity className="h-3.5 w-3.5 text-muted-foreground" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm leading-snug">
                          {item.actorName && <span className="font-semibold">{item.actorName} </span>}
                          <span className="text-muted-foreground">{item.description}</span>
                        </p>
                        <p className="text-xs text-muted-foreground/70 mt-0.5">
                          {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Task breakdown */}
        <div className="space-y-3 md:space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base md:text-lg">Task Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {isLoadingSummary ? (
                <div className="space-y-3">
                  {[1,2,3,4].map(i => <Skeleton key={i} className="h-8 w-full" />)}
                </div>
              ) : (
                <>
                  {[
                    { label: "Todo", value: summary?.tasksByStatus.todo ?? 0, color: "bg-slate-400" },
                    { label: "In Progress", value: summary?.tasksByStatus.in_progress ?? 0, color: "bg-blue-500" },
                    { label: "In Review", value: summary?.tasksByStatus.in_review ?? 0, color: "bg-amber-500" },
                    { label: "Done", value: summary?.tasksByStatus.done ?? 0, color: "bg-green-500" },
                  ].map(({ label, value, color }) => {
                    const total = summary?.totalTasks ?? 1;
                    const pct = total > 0 ? Math.round((value / total) * 100) : 0;
                    return (
                      <div key={label}>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${color}`} />
                            <span className="text-muted-foreground">{label}</span>
                          </div>
                          <span className="font-semibold tabular-nums">{value}</span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${color} transition-all duration-500`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-primary/10 shrink-0">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Projects</p>
                {isLoadingSummary ? <Skeleton className="h-6 w-10 mt-1" /> : (
                  <p className="text-xl font-bold">{summary?.totalProjects ?? 0}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
