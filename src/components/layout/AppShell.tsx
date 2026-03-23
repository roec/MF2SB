import { Outlet } from 'react-router-dom';
import { Sidebar } from '../navigation/Sidebar';

export const AppShell = () => (
  <div className="min-h-screen bg-slate-100">
    <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 p-4 lg:grid-cols-[260px_1fr]">
      <Sidebar />
      <main className="space-y-4">
        <header className="card flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">Mainframe COBOL to Spring Boot Migration Platform</h1>
            <p className="text-sm text-slate-600">Semantic-driven modernization to Spring Boot + JPA + RESTful API via DeepSeek agents</p>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Enterprise Migration Workbench</span>
        </header>
        <Outlet />
      </main>
    </div>
  </div>
);
