import { ClientList } from "@/components/dashboard/ClientList";
import { CopilotSidebar } from "@/components/copilot/CopilotSidebar";

export default function Home() {
  return (
    <main className="flex-1 flex bg-slate-50 dark:bg-slate-900/50">
      {/* Top Navigation Bar - Decorative for the Demo */}
      <div className="absolute top-0 left-0 right-0 h-16 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex items-center px-8 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <span className="text-white font-bold">P</span>
          </div>
          <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">
            PharmaConnect CRM
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 pt-16 overflow-y-auto">
        <ClientList />
      </div>

      {/* The Copilot Overlay */}
      <CopilotSidebar />
    </main>
  );
}
