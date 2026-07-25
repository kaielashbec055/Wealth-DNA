import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Target,
  Dna,
  GitCommit,
  TrendingUp,
  CreditCard,
  ShieldCheck,
  PiggyBank,
  BarChart3,
  FileText,
  Settings,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isCollapsed,
  setIsCollapsed
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'blueprint', label: 'Financial Blueprint', icon: Dna, badge: 'AI' },
    { id: 'timeline', label: 'Timeline', icon: GitCommit },
    { id: 'investments', label: 'Investments', icon: TrendingUp },
    { id: 'loans', label: 'Loans', icon: CreditCard },
    { id: 'insurance', label: 'Insurance', icon: ShieldCheck },
    { id: 'emergency', label: 'Emergency Fund', icon: PiggyBank },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 h-screen z-40 flex flex-col glass-panel border-r border-zinc-800/60 bg-[#09090B]/90 transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Sidebar Header / Logo */}
      <div className="h-20 flex items-center justify-between px-5 border-b border-zinc-800/50">
        {!isCollapsed && (
          <div 
            onClick={() => setActiveTab('landing')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform duration-300">
              <Dna className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none tracking-tight text-white group-hover:text-purple-400 transition-colors">
                Wealth DNA
              </h1>
              <span className="text-[10px] font-medium text-purple-400/90 tracking-wider uppercase">
                Life Blueprint
              </span>
            </div>
          </div>
        )}

        {isCollapsed && (
          <div 
            onClick={() => setActiveTab('landing')}
            className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center cursor-pointer shadow-md"
          >
            <Dna className="w-6 h-6 text-white" />
          </div>
        )}

        {/* Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-colors"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Menu List */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 group relative ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600/30 to-indigo-600/20 text-white font-semibold border border-purple-500/40 shadow-[0_0_15px_rgba(124,58,237,0.15)]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40 border border-transparent'
              }`}
            >
              {/* Active bar indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 top-2 bottom-2 w-1 bg-gradient-to-b from-purple-500 to-indigo-500 rounded-r-full"
                />
              )}

              <Icon className={`w-5 h-5 flex-shrink-0 transition-colors ${
                isActive ? 'text-purple-400' : 'text-zinc-400 group-hover:text-zinc-200'
              }`} />

              {!isCollapsed && (
                <span className="text-sm tracking-wide truncate flex-1 text-left">
                  {item.label}
                </span>
              )}

              {!isCollapsed && item.badge && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {item.badge}
                </span>
              )}

              {/* Tooltip when collapsed */}
              {isCollapsed && (
                <div className="absolute left-full ml-3 px-3 py-1.5 bg-zinc-900 border border-zinc-700 text-white text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-lg z-50">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Upgrade / User Logout */}
      <div className="p-3 border-t border-zinc-800/50">
        {!isCollapsed && (
          <div className="p-3 mb-2 rounded-xl bg-gradient-to-br from-purple-900/40 via-zinc-900 to-indigo-900/30 border border-purple-500/30">
            <div className="flex items-center space-x-2 text-xs font-semibold text-purple-300 mb-1">
              <Zap className="w-4 h-4 text-purple-400" />
              <span>Pro Plan Active</span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-tight">
              AI Life Blueprint engine active. 99.8% precision rate.
            </p>
          </div>
        )}

        <button
          onClick={() => setActiveTab('landing')}
          className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-all ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <LogOut className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm font-medium">Exit / Landing</span>}
        </button>
      </div>
    </motion.aside>
  );
};
