import React from "react";
import {
  LayoutDashboard,
  CheckCircle2,
  ListTodo,
  AlertCircle,
  Users,
  Settings,
  FolderKanban,
  Activity,
  ArrowUpRight,
} from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    name: "Runway Launch",
    status: "active",
    color: "bg-indigo-500",
    bgColor: "bg-indigo-500/10",
    textColor: "text-indigo-600 dark:text-indigo-400",
    borderColor: "border-indigo-500/20",
    completion: 78,
    owner: { initials: "AR", name: "Alex Rivera", bg: "bg-blue-100 text-blue-700" },
    tasks: { todo: 3, inProgress: 4, done: 12 },
  },
  {
    id: 2,
    name: "API v2 Refactor",
    status: "active",
    color: "bg-emerald-500",
    bgColor: "bg-emerald-500/10",
    textColor: "text-emerald-600 dark:text-emerald-400",
    borderColor: "border-emerald-500/20",
    completion: 45,
    owner: { initials: "SC", name: "Sam Chen", bg: "bg-green-100 text-green-700" },
    tasks: { todo: 8, inProgress: 2, done: 5 },
  },
  {
    id: 3,
    name: "Mobile App MVP",
    status: "on_hold",
    color: "bg-amber-500",
    bgColor: "bg-amber-500/10",
    textColor: "text-amber-600 dark:text-amber-400",
    borderColor: "border-amber-500/20",
    completion: 30,
    owner: { initials: "JL", name: "Jordan Lee", bg: "bg-orange-100 text-orange-700" },
    tasks: { todo: 12, inProgress: 0, done: 4 },
  },
  {
    id: 4,
    name: "Q3 Marketing Push",
    status: "completed",
    color: "bg-pink-500",
    bgColor: "bg-pink-500/10",
    textColor: "text-pink-600 dark:text-pink-400",
    borderColor: "border-pink-500/20",
    completion: 100,
    owner: { initials: "MK", name: "Morgan Kim", bg: "bg-pink-100 text-pink-700" },
    tasks: { todo: 0, inProgress: 0, done: 18 },
  },
];

const ACTIVITY = [
  { id: 1, action: "Task completed", target: "Setup CI/CD pipeline", time: "2h ago", user: "Sam Chen" },
  { id: 2, action: "Project launched", target: "Q3 Marketing Push", time: "5h ago", user: "Morgan Kim" },
  { id: 3, action: "Task created", target: "Design new onboarding", time: "1d ago", user: "Jordan Lee" },
  { id: 4, action: "Team changed", target: "Added new developer", time: "2d ago", user: "Alex Rivera" },
];

export function Scorecard() {
  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 font-sans text-neutral-900 dark:text-neutral-100 overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col hidden md:flex shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-neutral-900 dark:bg-white rounded flex items-center justify-center">
              <span className="text-white dark:text-black font-black text-sm">P</span>
            </div>
            <span>Perform</span>
          </div>
        </div>
        <nav className="flex-1 px-4 py-2 space-y-1">
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-medium text-sm">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 hover:text-neutral-900 dark:hover:text-white font-medium text-sm transition-colors">
            <FolderKanban className="w-4 h-4" />
            Projects
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 hover:text-neutral-900 dark:hover:text-white font-medium text-sm transition-colors">
            <ListTodo className="w-4 h-4" />
            Tasks
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 hover:text-neutral-900 dark:hover:text-white font-medium text-sm transition-colors">
            <Users className="w-4 h-4" />
            Team
          </a>
        </nav>
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 hover:text-neutral-900 dark:hover:text-white font-medium text-sm transition-colors">
            <Settings className="w-4 h-4" />
            Settings
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="px-8 py-6 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Performance Board</h1>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">Company overview and project health.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white dark:border-neutral-950 flex items-center justify-center text-xs font-bold text-blue-700">AR</div>
              <div className="w-8 h-8 rounded-full bg-green-100 border-2 border-white dark:border-neutral-950 flex items-center justify-center text-xs font-bold text-green-700">SC</div>
              <div className="w-8 h-8 rounded-full bg-orange-100 border-2 border-white dark:border-neutral-950 flex items-center justify-center text-xs font-bold text-orange-700">JL</div>
              <div className="w-8 h-8 rounded-full bg-pink-100 border-2 border-white dark:border-neutral-950 flex items-center justify-center text-xs font-bold text-pink-700">MK</div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-8 flex flex-col gap-8">
          
          {/* Projects Scorecard Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PROJECTS.map(project => (
              <div key={project.id} className="group relative bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                {/* Accent Bar */}
                <div className={`absolute top-0 left-0 w-full h-1 ${project.color}`} />
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold">{project.name}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${project.bgColor} ${project.textColor} border ${project.borderColor}`}>
                          {project.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${project.owner.bg}`}>
                          {project.owner.initials}
                        </div>
                        <span className="text-sm text-neutral-500">{project.owner.name}</span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-4xl font-black tracking-tighter tabular-nums">{project.completion}%</div>
                    </div>
                  </div>

                  <div className="w-full bg-neutral-100 dark:bg-neutral-800 h-1.5 rounded-full mb-6 overflow-hidden">
                    <div className={`h-full ${project.color} rounded-full transition-all duration-1000 ease-out`} style={{ width: project.completion + "%" }} />
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-neutral-500 text-sm font-medium">
                      <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-600" />
                      {project.tasks.todo} todo
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-500 text-sm font-medium">
                      <div className="w-2 h-2 rounded-full bg-blue-400" />
                      {project.tasks.inProgress} in progress
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-500 text-sm font-medium">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      {project.tasks.done} done
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Bottom Third: Quick Stats + Activity */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="lg:col-span-2 grid grid-cols-2 gap-6">
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-neutral-500 mb-2">
                  <Activity className="w-5 h-5 text-indigo-500" />
                  <span className="font-semibold text-sm uppercase tracking-wider">Active Projects</span>
                </div>
                <div className="text-3xl font-bold">4</div>
              </div>
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-neutral-500 mb-2">
                  <AlertCircle className="w-5 h-5 text-red-500" />
                  <span className="font-semibold text-sm uppercase tracking-wider">Overdue Tasks</span>
                </div>
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">1</div>
              </div>
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-neutral-500 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="font-semibold text-sm uppercase tracking-wider">Task Completion</span>
                </div>
                <div className="text-3xl font-bold">33%</div>
              </div>
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-neutral-500 mb-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  <span className="font-semibold text-sm uppercase tracking-wider">Team Size</span>
                </div>
                <div className="text-3xl font-bold">4</div>
              </div>
            </div>

            <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 flex items-center justify-between">
                <h3 className="font-bold text-sm">Recent Activity</h3>
                <button className="text-xs font-medium text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline">
                  View All <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
              <div className="p-4 flex-1 overflow-y-auto">
                <div className="space-y-4">
                  {ACTIVITY.map(item => (
                    <div key={item.id} className="flex gap-3 text-sm">
                      <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-700 mt-1.5 shrink-0" />
                      <div>
                        <p className="text-neutral-900 dark:text-neutral-100">
                          <span className="font-medium">{item.user}</span> {item.action.toLowerCase()}: <span className="font-medium text-neutral-700 dark:text-neutral-300">{item.target}</span>
                        </p>
                        <p className="text-xs text-neutral-500 mt-0.5">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </section>
        </div>
      </main>
    </div>
  );
}
