import React, { useState } from 'react';
import { 
  LayoutDashboard, ClipboardList, HeartPulse, 
  History as HistoryIcon, FileText, Plus, 
  LogOut, Settings, Bell, ChevronRight, User
} from 'lucide-react';
import { getHistory, calculateSeverityTrend, getRecentTrend } from '../utils/storage';
import { t } from '../data/languages';

// Import your sub-components (assuming they are in the same directory)
import HealthScoreDashboard from './HealthScoreDashboard';
import SkinCareRoutine from './SkinCareRoutine';
import DailyWellnessTips from './DailyWellnessTips';
import PhotoComparison from './PhotoComparison';
import ExportReport from './ExportReport';

export default function UserDashboard({ language, onNewAnalysis, onViewResult, user }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile toggle
  const history = getHistory();
  const { trend, status } = calculateSeverityTrend(history);
  
  // Navigation Configuration
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'routine', label: 'My Routine', icon: ClipboardList },
    { id: 'wellness', label: 'Wellness', icon: HeartPulse },
    { id: 'comparison', label: 'Progress', icon: HistoryIcon },
    { id: 'export', label: 'Reports', icon: FileText },
  ];

  // Helper to render content based on tab
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Hero Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                 <HealthScoreDashboard language={language} />
              </div>
              
              {/* Quick Stats Column */}
              <div className="space-y-6">
                <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Quick Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-800/50 rounded-2xl">
                      <div className="text-2xl font-bold text-slate-100">{history.length}</div>
                      <div className="text-xs text-slate-500">Total Scans</div>
                    </div>
                    <div className="p-4 bg-slate-800/50 rounded-2xl">
                      <div className={`text-2xl font-bold ${trend > 0 ? 'text-emerald-400' : 'text-slate-100'}`}>
                        {trend > 0 ? '+' : ''}{trend}%
                      </div>
                      <div className="text-xs text-slate-500">Improvement</div>
                    </div>
                  </div>
                </div>

                {/* Recent History Mini-List */}
                <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 h-full min-h-[300px]">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Recent Activity</h3>
                    <button onClick={() => setActiveTab('comparison')} className="text-xs text-indigo-400 hover:text-indigo-300">View All</button>
                  </div>
                  
                  {history.length === 0 ? (
                    <div className="text-center py-10 text-slate-500">
                      <p className="text-sm">No recent scans.</p>
                      <button onClick={onNewAnalysis} className="mt-2 text-indigo-400 text-xs font-bold">Start First Scan</button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {history.slice(0, 4).map((item) => (
                        <div key={item.id} className="group flex items-center justify-between p-3 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer" onClick={() => onViewResult(item)}>
                          <div className="flex items-center gap-3">
                             <div className={`w-2 h-2 rounded-full ${item.disease === 'None detected' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                             <div>
                               <p className="text-sm font-semibold text-slate-200">{item.disease}</p>
                               <p className="text-[10px] text-slate-500">{new Date(item.timestamp).toLocaleDateString()}</p>
                             </div>
                          </div>
                          <ChevronRight size={16} className="text-slate-600 group-hover:text-slate-300" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      case 'routine':
        return history.length > 0 
          ? <SkinCareRoutine language={language} disease={history[0].disease} />
          : <EmptyPlaceholder title="No Routine Yet" text="Complete an analysis to generate your personalized skincare plan." action={onNewAnalysis} />;
      case 'wellness':
        return <DailyWellnessTips language={language} />;
      case 'comparison':
        return <PhotoComparison language={language} />;
      case 'export':
        return <ExportReport language={language} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* --- 1. Sidebar Navigation (Desktop) --- */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-800 bg-slate-950 fixed h-full z-20">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tight">
            Epiderm<span className="text-indigo-500">AI</span>
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                  }
                `}
              >
                <Icon size={20} className={isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'} />
                <span className="font-medium text-sm">{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white"></div>}
              </button>
            );
          })}
        </nav>

        {/* User Profile Snippet */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{user?.username || 'Guest'}</p>
              <p className="text-xs text-slate-500 truncate">Basic Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- 2. Mobile Bottom Navigation --- */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 z-50 px-6 py-4 flex justify-between items-center pb-safe">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* --- 3. Main Content Area --- */}
      <main className="flex-1 lg:ml-64 p-4 lg:p-8 pb-24 lg:pb-8 relative">
        
        {/* Top Header (Mobile & Desktop) */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {navItems.find(i => i.id === activeTab)?.label}
            </h2>
            <p className="text-slate-400 text-sm mt-1">Welcome back, {user?.username || 'Guest'}</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
            </button>
            <button 
              onClick={onNewAnalysis}
              className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-indigo-900/20 transition-all hover:scale-105 active:scale-95"
            >
              <Plus size={20} />
              <span>New Scan</span>
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="max-w-6xl mx-auto">
           {renderContent()}
        </div>

        {/* Mobile Floating Action Button (FAB) */}
        <button 
          onClick={onNewAnalysis}
          className="lg:hidden fixed bottom-24 right-6 w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-indigo-500/40 z-40 active:scale-90 transition-transform"
        >
          <Plus size={28} />
        </button>

      </main>

    </div>
  );
}

// --- Sub-component: Empty State Placeholder ---
const EmptyPlaceholder = ({ title, text, action }) => (
  <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-8 bg-slate-900/50 border border-slate-800 border-dashed rounded-3xl">
    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
      <ClipboardList size={32} className="text-slate-600" />
    </div>
    <h3 className="text-xl font-bold text-slate-200 mb-2">{title}</h3>
    <p className="text-slate-500 max-w-sm mb-6">{text}</p>
    <button 
      onClick={action}
      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-colors"
    >
      Start Analysis
    </button>
  </div>
);