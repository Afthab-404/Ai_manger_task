import React from 'react';
import { 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  MoreHorizontal, 
  Plus, 
  Search,
  Bell,
  Check,
  ChevronRight,
  Circle,
  PlayCircle
} from 'lucide-react';
import { Button } from "@/components/ui/button";

export function FocusTriage() {
  return (
    <div className="min-h-screen bg-[#fcfbf9] text-zinc-900 font-sans selection:bg-rose-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-zinc-200/60 bg-[#fcfbf9]/80 px-6 backdrop-blur-md">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 font-semibold tracking-tight text-zinc-900">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-900 text-white">
              <span className="text-xs">◆</span>
            </div>
            Nexus
          </div>
          <nav className="hidden items-center gap-4 text-sm font-medium md:flex text-zinc-500">
            <a href="#" className="text-zinc-900">Dashboard</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Projects</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Tasks</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Team</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-zinc-900">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-zinc-900 relative">
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-rose-500"></span>
          </Button>
          <div className="h-8 w-8 rounded-full bg-zinc-200 border border-zinc-300 flex items-center justify-center text-xs text-zinc-600 font-medium">AR</div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        {/* Compact Stats */}
        <div className="mb-12 flex items-center gap-8 text-sm">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight text-zinc-900">4</span>
            <span className="text-zinc-500">Active Projects</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight text-zinc-900">12</span>
            <span className="text-zinc-500">Total Tasks</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight text-rose-600">1</span>
            <span className="text-zinc-500">Overdue</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight text-zinc-900">4</span>
            <span className="text-zinc-500">Members</span>
          </div>
        </div>

        <div className="space-y-10">
          {/* OVERDUE */}
          <section>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-rose-600 flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Needs Attention
            </h2>
            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-1 shadow-sm">
              <div className="group flex items-start justify-between rounded-lg bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)] transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <button className="mt-0.5 flex h-5 w-5 items-center justify-center rounded border border-rose-300 text-transparent transition-colors hover:border-rose-400">
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <div>
                    <h3 className="font-medium text-zinc-900">Finalize Q3 Budget Projections</h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-zinc-500">
                      <span className="flex items-center gap-1 font-medium text-rose-600">
                        <Clock className="h-3 w-3" />
                        2 days overdue
                      </span>
                      <span>Runway Launch</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-medium">AR</div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="h-4 w-4 text-zinc-400" />
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* IN PROGRESS */}
          <section>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center gap-2">
              <PlayCircle className="h-4 w-4" />
              In Progress
            </h2>
            <div className="space-y-2">
              <div className="group flex items-start justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:border-zinc-300">
                <div className="flex gap-4">
                  <button className="mt-0.5 flex h-5 w-5 items-center justify-center rounded border border-zinc-300 text-transparent transition-colors hover:border-emerald-500 hover:text-emerald-500">
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <div>
                    <h3 className="font-medium text-zinc-900">Implement OAuth2 flow</h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-zinc-500">
                      <span>API v2 Refactor</span>
                      <span className="flex items-center gap-1">
                        <MessageSquareIcon className="h-3 w-3" /> 3
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-medium">SC</div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="h-4 w-4 text-zinc-400" />
                  </Button>
                </div>
              </div>

              <div className="group flex items-start justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:border-zinc-300">
                <div className="flex gap-4">
                  <button className="mt-0.5 flex h-5 w-5 items-center justify-center rounded border border-zinc-300 text-transparent transition-colors hover:border-emerald-500 hover:text-emerald-500">
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <div>
                    <h3 className="font-medium text-zinc-900">Design System Component Audit</h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-zinc-500">
                      <span>Mobile App MVP</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center text-[10px] font-medium">JL</div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="h-4 w-4 text-zinc-400" />
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* UPCOMING */}
          <section>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Circle className="h-4 w-4" />
              Upcoming
            </h2>
            <div className="space-y-2 opacity-80 transition-opacity hover:opacity-100">
              <div className="group flex items-center justify-between rounded-xl border border-transparent p-3 hover:bg-zinc-100/50">
                <div className="flex gap-4">
                  <button className="flex h-5 w-5 items-center justify-center rounded border border-zinc-300 text-transparent transition-colors hover:border-zinc-400">
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-sm font-medium text-zinc-700">Prepare investor update deck</span>
                </div>
                <span className="text-xs text-zinc-400">Runway Launch</span>
              </div>
              <div className="group flex items-center justify-between rounded-xl border border-transparent p-3 hover:bg-zinc-100/50">
                <div className="flex gap-4">
                  <button className="flex h-5 w-5 items-center justify-center rounded border border-zinc-300 text-transparent transition-colors hover:border-zinc-400">
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-sm font-medium text-zinc-700">Migrate legacy database tables</span>
                </div>
                <span className="text-xs text-zinc-400">API v2 Refactor</span>
              </div>
            </div>
          </section>

          {/* RECENT ACTIVITY */}
          <section className="pt-6">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Recent Activity
            </h2>
            <div className="space-y-5 border-l-2 border-zinc-100 pl-5 ml-2 mt-2">
              <div className="relative">
                <div className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-zinc-300 border-[3px] border-[#fcfbf9] box-content" />
                <p className="text-sm text-zinc-600"><span className="font-medium text-zinc-900">Alex Rivera</span> completed <span className="font-medium text-zinc-900">Update marketing site copy</span></p>
                <p className="text-xs text-zinc-400 mt-0.5">2 hours ago</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-zinc-300 border-[3px] border-[#fcfbf9] box-content" />
                <p className="text-sm text-zinc-600"><span className="font-medium text-zinc-900">Sam Chen</span> pushed code for <span className="font-medium text-zinc-900">API v2 Refactor</span></p>
                <p className="text-xs text-zinc-400 mt-0.5">4 hours ago</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-zinc-300 border-[3px] border-[#fcfbf9] box-content" />
                <p className="text-sm text-zinc-600"><span className="font-medium text-zinc-900">Morgan Kim</span> launched project <span className="font-medium text-indigo-600">Runway Launch</span></p>
                <p className="text-xs text-zinc-400 mt-0.5">Yesterday</p>
              </div>
            </div>
          </section>

          <Button variant="outline" className="w-full border-dashed border-zinc-300 text-zinc-500 hover:bg-zinc-50 mt-6">
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>

        </div>
      </main>
    </div>
  );
}

function MessageSquareIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
