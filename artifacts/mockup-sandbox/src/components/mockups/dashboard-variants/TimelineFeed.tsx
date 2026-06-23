import React from "react";
import { 
  LayoutDashboard, 
  CheckSquare, 
  Users, 
  FolderKanban, 
  Settings, 
  LogOut,
  CheckCircle2,
  Rocket,
  UserPlus,
  MessageSquare,
  AlertCircle,
  PlayCircle,
  MoreHorizontal,
  Plus
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const NAVIGATION = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Projects", icon: FolderKanban, active: false },
  { name: "Tasks", icon: CheckSquare, active: false },
  { name: "Team", icon: Users, active: false },
  { name: "Settings", icon: Settings, active: false },
];

const PROJECTS = [
  { id: "p1", name: "Runway Launch", status: "active", color: "bg-indigo-500", text: "text-indigo-500" },
  { id: "p2", name: "API v2 Refactor", status: "active", color: "bg-emerald-500", text: "text-emerald-500" },
  { id: "p3", name: "Mobile App MVP", status: "on_hold", color: "bg-amber-500", text: "text-amber-500" },
  { id: "p4", name: "Q3 Marketing Push", status: "completed", color: "bg-pink-500", text: "text-pink-500" },
];

const MEMBERS = {
  alex: { name: "Alex Rivera", role: "admin", initials: "AR" },
  sam: { name: "Sam Chen", role: "developer", initials: "SC" },
  jordan: { name: "Jordan Lee", role: "designer", initials: "JL" },
  morgan: { name: "Morgan Kim", role: "manager", initials: "MK" },
};

const ACTIVITIES = [
  {
    id: 1,
    user: MEMBERS.sam,
    action: "completed a task",
    target: "Setup CI/CD pipeline",
    project: PROJECTS[1],
    time: "2 hours ago",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
    content: "Tests are passing and deployments are now automated for the staging environment."
  },
  {
    id: 2,
    user: MEMBERS.jordan,
    action: "commented on",
    target: "Homepage Redesign Mockups",
    project: PROJECTS[0],
    time: "4 hours ago",
    icon: MessageSquare,
    iconColor: "text-blue-500",
    content: "I've updated the hero section based on yesterday's feedback. Let me know what you think about the new typography."
  },
  {
    id: 3,
    user: MEMBERS.morgan,
    action: "launched project",
    target: "Q3 Marketing Push",
    project: PROJECTS[3],
    time: "Yesterday",
    icon: Rocket,
    iconColor: "text-pink-500",
    content: "Campaign is live! Great work everyone. Tracking dashboard has been shared with the stakeholders."
  },
  {
    id: 4,
    user: MEMBERS.alex,
    action: "started working on",
    target: "OAuth2 Integration",
    project: PROJECTS[1],
    time: "Yesterday",
    icon: PlayCircle,
    iconColor: "text-indigo-500",
    content: ""
  },
  {
    id: 5,
    user: MEMBERS.alex,
    action: "added a new team member",
    target: "Sam Chen",
    project: null,
    time: "2 days ago",
    icon: UserPlus,
    iconColor: "text-amber-500",
    content: "Welcome Sam to the engineering team! He'll be focusing on the API refactor."
  }
];

export function TimelineFeed() {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Left Sidebar - Navigation */}
      <aside className="w-64 border-r border-slate-200 bg-white flex flex-col fixed h-full z-10">
        <div className="p-6">
          <div className="flex items-center gap-3 font-semibold text-lg text-slate-900">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Rocket size={18} />
            </div>
            Nexus
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {NAVIGATION.map((item) => (
            <a
              key={item.name}
              href="#"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                item.active
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <item.icon size={18} className={item.active ? "text-indigo-700" : "text-slate-400"} />
              {item.name}
            </a>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 p-2">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-indigo-100 text-indigo-700">AR</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-slate-900">Alex Rivera</span>
              <span className="text-xs text-slate-500">Admin</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex">
        {/* Timeline Feed (~65%) */}
        <div className="flex-1 max-w-3xl px-8 py-10">
          <header className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-1">Team Journal</h1>
              <p className="text-slate-500 text-sm">A chronological log of your team's progress.</p>
            </div>
            <Button className="bg-indigo-600 hover:bg-indigo-700">
              <Plus size={16} className="mr-2" /> New Update
            </Button>
          </header>

          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            {ACTIVITIES.map((activity, index) => (
              <div key={activity.id} className="relative flex items-start group">
                {/* Timeline Node */}
                <div className="absolute left-6 md:left-1/2 -ml-3 md:-ml-3 mt-1.5 w-6 h-6 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center z-10 group-hover:border-indigo-400 transition-colors">
                  <div className={`w-2 h-2 rounded-full ${activity.iconColor.replace('text-', 'bg-')}`} />
                </div>

                {/* Date spacer for desktop, hidden on mobile */}
                <div className="hidden md:block w-1/2 pr-12 text-right pt-1.5">
                  <span className="text-xs font-medium text-slate-400">{activity.time}</span>
                </div>

                {/* Content Card */}
                <div className="pl-16 md:pl-12 w-full md:w-1/2 pb-8">
                  <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 border border-slate-100">
                          <AvatarFallback className="text-xs bg-slate-100 text-slate-600">{activity.user.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm">
                            <span className="font-semibold text-slate-900">{activity.user.name}</span>
                            <span className="text-slate-500 mx-1">{activity.action}</span>
                            <span className="font-medium text-slate-900">{activity.target}</span>
                          </p>
                          <p className="text-xs text-slate-400 md:hidden mt-0.5">{activity.time}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400 hover:text-slate-600 -mr-2 -mt-2">
                        <MoreHorizontal size={14} />
                      </Button>
                    </div>

                    {activity.content && (
                      <p className="text-sm text-slate-600 mb-3 bg-slate-50 p-3 rounded-lg border border-slate-100 leading-relaxed">
                        {activity.content}
                      </p>
                    )}

                    {activity.project && (
                      <div className="flex items-center gap-2 mt-2">
                        <div className={`w-2 h-2 rounded-full ${activity.project.color}`} />
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{activity.project.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {/* End of timeline indicator */}
            <div className="relative flex justify-center pb-10">
              <div className="w-2 h-2 rounded-full bg-slate-300 z-10" />
            </div>
          </div>
        </div>

        {/* Right Sidebar - Stats & Context (~35%) */}
        <div className="w-80 border-l border-slate-200 bg-slate-50/50 p-8 fixed right-0 h-full overflow-y-auto">
          <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-6">Current Status</h2>
          
          <div className="space-y-4">
            {/* Active Projects */}
            <Card className="border-slate-200 shadow-sm bg-white">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Active Projects</p>
                  <p className="text-2xl font-bold text-slate-900">4</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <FolderKanban size={20} />
                </div>
              </CardContent>
            </Card>

            {/* In Progress Tasks */}
            <Card className="border-slate-200 shadow-sm bg-white">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">In Progress</p>
                  <p className="text-2xl font-bold text-slate-900">4</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <PlayCircle size={20} />
                </div>
              </CardContent>
            </Card>

            {/* Overdue Tasks */}
            <Card className="border-slate-200 shadow-sm bg-white border-l-4 border-l-red-500">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Overdue</p>
                  <p className="text-2xl font-bold text-red-600">1</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
                  <AlertCircle size={20} />
                </div>
              </CardContent>
            </Card>

            {/* Team Members */}
            <Card className="border-slate-200 shadow-sm bg-white">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Team Size</p>
                  <p className="text-2xl font-bold text-slate-900">4</p>
                </div>
                <div className="flex -space-x-2">
                  {Object.values(MEMBERS).map((member, i) => (
                    <Avatar key={member.name} className="h-8 w-8 border-2 border-white">
                      <AvatarFallback className="text-xs bg-slate-100 text-slate-600">{member.initials}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8">
            <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Task Breakdown</h2>
            <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-300" /> To Do
                </span>
                <span className="font-medium text-slate-900">4</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500" /> In Progress
                </span>
                <span className="font-medium text-slate-900">2</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-500" /> In Review
                </span>
                <span className="font-medium text-slate-900">2</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" /> Done
                </span>
                <span className="font-medium text-slate-900">4</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
