import React from 'react';
import { LayoutDashboard, Table, BarChart3, Settings, HelpCircle } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active = false, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
    active 
      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
      : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50/50'
  }`}>
    <Icon size={20} />
    <span className="font-semibold">{label}</span>
  </button>
);

const Layout = ({ children, activePage = 'Dashboard', onNavigate }) => {
  return (
    <div className="flex min-h-screen bg-white text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-100 p-6 flex flex-col gap-8 bg-slate-50/50">
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
            <LayoutDashboard className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">
            {process.env.NEXT_PUBLIC_APP_TITLE || process.env.VITE_APP_TITLE || 'VibeAnalytics'}
          </span>
        </div>
        
        <nav className="flex flex-col gap-1">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Dashboard" 
            active={activePage === 'Dashboard'} 
            onClick={() => onNavigate('Dashboard')}
          />
          <SidebarItem 
            icon={Table} 
            label="Data Explorer" 
            active={activePage === 'Data Explorer'} 
            onClick={() => onNavigate('Data Explorer')}
          />
          <SidebarItem 
            icon={BarChart3} 
            label="Insights" 
            active={activePage === 'Insights'} 
            onClick={() => onNavigate('Insights')}
          />
        </nav>

        <div className="mt-auto flex flex-col gap-1 pt-6 border-t border-slate-200/60">
          <SidebarItem icon={Settings} label="Settings" onClick={() => onNavigate('Settings')} active={activePage === 'Settings'} />
          <SidebarItem icon={HelpCircle} label="Help Center" onClick={() => onNavigate('Help Center')} active={activePage === 'Help Center'} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-slate-100 flex items-center justify-between px-10 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <h1 className="text-lg font-bold text-slate-800">{activePage} Overview</h1>
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
               <div className="w-full h-full bg-gradient-to-tr from-blue-500 to-indigo-500"></div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-10 bg-slate-50/30">
          <div className="max-w-7xl mx-auto space-y-10">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
