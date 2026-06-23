import React from "react";
import { 
  Activity, 
  CheckCircle2, 
  Circle, 
  Clock, 
  LayoutDashboard, 
  Settings, 
  Users, 
  AlertTriangle,
  FolderKanban,
  KanbanSquare,
  Terminal,
  Cpu,
  BarChart4
} from "lucide-react";

export function CommandCenter() {
  const projects = [
    { name: "Runway Launch", status: "Active", progress: 78, color: "text-indigo-400", hex: "#818cf8" },
    { name: "API v2 Refactor", status: "Active", progress: 42, color: "text-emerald-400", hex: "#34d399" },
    { name: "Mobile App MVP", status: "On Hold", progress: 15, color: "text-amber-400", hex: "#fbbf24" },
    { name: "Q3 Marketing Push", status: "Completed", progress: 100, color: "text-pink-400", hex: "#f472b6" },
  ];

  const tasks = [
    { label: "Todo", count: 4, color: "bg-slate-500", percent: 33 },
    { label: "In Progress", count: 2, color: "bg-indigo-500", percent: 16 },
    { label: "In Review", count: 2, color: "bg-amber-500", percent: 16 },
    { label: "Done", count: 4, color: "bg-emerald-500", percent: 33 },
  ];

  const members = [
    { name: "Alex Rivera", role: "Admin", initials: "AR" },
    { name: "Sam Chen", role: "Developer", initials: "SC" },
    { name: "Jordan Lee", role: "Designer", initials: "JL" },
    { name: "Morgan Kim", role: "Manager", initials: "MK" },
  ];

  const activities = [
    { time: "10:42:01", event: "Task created: Update landing page hero", user: "JL", type: "task" },
    { time: "09:15:22", event: "Project 'Runway Launch' phase 2 started", user: "MK", type: "project" },
    { time: "08:30:00", event: "Task completed: Fix auth flow bug", user: "SC", type: "task" },
    { time: "08:12:44", event: "System health check complete", user: "SYS", type: "system" },
    { time: "YDAY", event: "Role updated for Jordan Lee", user: "AR", type: "team" },
  ];

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-300 font-sans selection:bg-indigo-500/30 flex overflow-hidden">
      {/* Slim Nav */}
      <nav className="w-16 border-r border-slate-800/60 bg-[#0a0d14] flex flex-col items-center py-6 shrink-0 z-10 relative">
        <div className="w-8 h-8 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-8 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
          <Terminal size={18} />
        </div>
        <div className="flex flex-col gap-6 flex-1">
          <NavItem icon={<LayoutDashboard size={20} />} active />
          <NavItem icon={<FolderKanban size={20} />} />
          <NavItem icon={<KanbanSquare size={20} />} />
          <NavItem icon={<Users size={20} />} />
          <NavItem icon={<BarChart4 size={20} />} />
        </div>
        <NavItem icon={<Settings size={20} />} />
      </nav>

      <main className="flex-1 p-6 flex gap-6 h-screen overflow-hidden">
        
        {/* Left Column (Main Data) */}
        <div className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
          
          {/* Header */}
          <header className="flex justify-between items-end pb-4 border-b border-slate-800/60">
            <div>
              <h1 className="text-2xl font-semibold text-white tracking-tight flex items-center gap-3">
                Command Center
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
                </span>
              </h1>
              <p className="text-xs text-slate-500 font-mono mt-1">SYS.OP.MODE // ACTIVE // {new Date().toISOString().split('T')[0]}</p>
            </div>
            <div className="flex gap-4 font-mono text-xs">
              <div className="bg-[#0f1423] px-3 py-1.5 rounded border border-slate-800/80 flex items-center gap-2">
                <Cpu size={14} className="text-indigo-400" />
                <span className="text-slate-400">SYS_LOAD:</span>
                <span className="text-emerald-400">24%</span>
              </div>
            </div>
          </header>

          {/* Top KPIs */}
          <div className="grid grid-cols-4 gap-4">
            <KPICard title="ACTIVE PROJECTS" value="4" label="Total managed" icon={<FolderKanban size={16} />} color="text-indigo-400" glow="shadow-[0_0_30px_rgba(99,102,241,0.05)]" />
            <KPICard title="TASKS (ALL)" value="12" label="Across all queues" icon={<KanbanSquare size={16} />} color="text-blue-400" glow="shadow-[0_0_30px_rgba(96,165,250,0.05)]" />
            <KPICard title="OVERDUE TASKS" value="1" label="Needs attention" icon={<AlertTriangle size={16} />} color="text-red-400" glow="shadow-[0_0_30px_rgba(248,113,113,0.08)]" border="border-red-900/30" />
            <KPICard title="TEAM ONLINE" value="4" label="All systems go" icon={<Users size={16} />} color="text-emerald-400" glow="shadow-[0_0_30px_rgba(52,211,153,0.05)]" />
          </div>

          <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
            {/* Projects Grid */}
            <div className="col-span-2 flex flex-col gap-4">
              <div className="text-xs font-mono text-slate-500 flex items-center justify-between">
                <span>[ PROJECT_TELEMETRY ]</span>
                <span className="text-[10px] text-slate-600">UPDATING...</span>
              </div>
              <div className="grid grid-cols-2 gap-4 flex-1">
                {projects.map((p, i) => (
                  <ProjectCard key={i} project={p} />
                ))}
              </div>
            </div>

            {/* Task Status */}
            <div className="col-span-1 flex flex-col gap-4">
              <div className="text-xs font-mono text-slate-500">
                <span>[ TASK_DISTRIBUTION ]</span>
              </div>
              <div className="bg-[#0a0d14] rounded-lg border border-slate-800/60 p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <div className="text-4xl font-mono text-white tracking-tighter">12</div>
                    <div className="text-xs text-slate-500 font-mono mt-1">TOTAL TASKS</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-mono text-emerald-400">4</div>
                    <div className="text-[10px] text-slate-500 font-mono mt-1 uppercase">Completed</div>
                  </div>
                </div>

                <div className="space-y-4 flex-1">
                  {tasks.map((t, i) => (
                    <div key={i} className="group">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400 group-hover:text-slate-300 transition-colors uppercase tracking-wider text-[10px]">{t.label}</span>
                        <span className="font-mono text-slate-500 group-hover:text-slate-300">{t.count}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800/50 rounded-full overflow-hidden">
                        <div className={`h-full ${t.color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${t.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-800/60">
                  <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 p-2 rounded border border-red-500/20">
                    <AlertTriangle size={14} />
                    <span className="font-mono uppercase tracking-wider text-[10px]">1 task overdue (Priority: High)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (Ticker) */}
        <div className="w-80 flex flex-col gap-4 shrink-0">
          <div className="text-xs font-mono text-slate-500 border-b border-slate-800/60 pb-4">
            <span>[ SYSTEM_LOG ]</span>
          </div>
          <div className="flex-1 bg-[#0a0d14] rounded-lg border border-slate-800/60 p-4 overflow-hidden relative group">
            {/* Scanline effect */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px] opacity-20"></div>
            
            <div className="space-y-4 relative z-10">
              {activities.map((a, i) => (
                <div key={i} className="flex gap-3 text-sm border-l-2 border-slate-800 pl-3 relative">
                  <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-slate-800 border-2 border-[#0a0d14]"></div>
                  <div className="w-14 shrink-0 font-mono text-[10px] text-slate-500 pt-0.5">{a.time}</div>
                  <div className="flex-1">
                    <div className="text-slate-300 text-xs leading-snug">{a.event}</div>
                    <div className="text-[10px] font-mono text-slate-500 mt-1 flex items-center gap-1">
                      <span className="text-indigo-400">usr:{a.user}</span>
                      <span className="text-slate-600">/</span>
                      <span className="text-emerald-500/70">type:{a.type}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="h-40 bg-[#0a0d14] rounded-lg border border-slate-800/60 p-4 flex flex-col">
            <div className="text-xs font-mono text-slate-500 mb-3 uppercase text-[10px] tracking-wider">Active Operators</div>
            <div className="grid grid-cols-2 gap-2 flex-1">
              {members.map((m, i) => (
                <div key={i} className="flex items-center gap-2 bg-[#0f1423] p-2 rounded border border-slate-800/40">
                  <div className="w-6 h-6 rounded-sm bg-slate-800 flex items-center justify-center text-[10px] font-mono text-slate-400 shrink-0">
                    {m.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-slate-300 truncate">{m.name}</div>
                    <div className="text-[9px] font-mono text-emerald-400 truncate tracking-tighter">ONLINE</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
      
      {/* Global CSS for scrollbar and animations */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}} />
    </div>
  );
}

function NavItem({ icon, active = false }: { icon: React.ReactNode, active?: boolean }) {
  return (
    <button className={`p-3 rounded-xl transition-all duration-200 relative group ${
      active 
        ? 'text-indigo-400 bg-indigo-500/10' 
        : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
    }`}>
      {active && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r shadow-[0_0_10px_rgba(99,102,241,0.6)]"></div>
      )}
      {icon}
    </button>
  );
}

function KPICard({ title, value, label, icon, color, glow, border = "border-slate-800/60" }: { title: string, value: string, label: string, icon: React.ReactNode, color: string, glow: string, border?: string }) {
  return (
    <div className={`bg-[#0a0d14] rounded-lg border ${border} p-4 flex flex-col relative overflow-hidden group`}>
      <div className={`absolute -right-4 -top-4 w-24 h-24 bg-current opacity-[0.02] rounded-full blur-2xl group-hover:opacity-[0.04] transition-opacity ${color}`}></div>
      <div className="flex items-center gap-2 mb-3">
        <div className={`${color}`}>{icon}</div>
        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{title}</div>
      </div>
      <div className="mt-auto">
        <div className={`text-3xl font-mono text-white mb-1 ${glow}`}>{value}</div>
        <div className="text-[10px] text-slate-500 font-mono lowercase">{label}</div>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (project.progress / 100) * circumference;

  return (
    <div className="bg-[#0a0d14] rounded-lg border border-slate-800/60 p-4 flex flex-col relative group hover:border-slate-700/60 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-sm font-medium text-slate-200 truncate pr-2 max-w-[120px]">{project.name}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <div className={`w-1.5 h-1.5 rounded-full ${project.status === 'Active' ? 'bg-emerald-500 animate-pulse' : project.status === 'Completed' ? 'bg-pink-500' : 'bg-amber-500'}`}></div>
            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{project.status}</span>
          </div>
        </div>
      </div>
      
      <div className="mt-auto flex items-center justify-between">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 64 64">
            {/* Background circle */}
            <circle
              cx="32"
              cy="32"
              r={radius}
              fill="transparent"
              stroke="#1e293b"
              strokeWidth="4"
            />
            {/* Progress circle */}
            <circle
              cx="32"
              cy="32"
              r={radius}
              fill="transparent"
              stroke={project.hex}
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
              style={{ filter: `drop-shadow(0 0 4px ${project.hex}40)` }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-mono text-slate-300">{project.progress}%</span>
          </div>
        </div>
        
        <div className="flex -space-x-2">
          {[1,2,3].map(i => (
            <div key={i} className="w-6 h-6 rounded-full bg-slate-800 border-2 border-[#0a0d14] flex items-center justify-center text-[8px] font-mono text-slate-500">
              U{i}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
