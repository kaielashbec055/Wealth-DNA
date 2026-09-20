import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Sparkles,
  TrendingUp,
  X,
  CheckCircle2,
  AlertTriangle,
  LogOut,
  Globe
} from 'lucide-react';
import { mockUserProfile } from '../data/mockData';
import { formatINR } from '../utils/formatters';
import type { UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  userProfile?: UserProfile;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isCollapsed,
  isDarkMode,
  setIsDarkMode,
  searchQuery,
  setSearchQuery,
  userProfile = mockUserProfile
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "SIP Executed Successfully",
      desc: "₹18,000 invested in Parag Parikh Flexi Cap Fund",
      time: "2 hours ago",
      type: "success"
    },
    {
      id: 2,
      title: "Insurance Renewal Reminder",
      desc: "Star Health premium due on 28 Aug 2026",
      time: "1 day ago",
      type: "warning"
    }
  ];

  return (
    <header className={`sticky top-0 z-30 h-20 glass-panel border-b border-slate-800/60 transition-all duration-300 ${
      isCollapsed ? 'ml-20' : 'ml-64'
    }`}>
      <div className="h-full px-6 flex items-center justify-between">
        
        {/* Search Bar */}
        <div className="flex items-center space-x-4 flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search banks, loans, investments, reports..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          
          {/* Net Worth Badge */}
          <div className="hidden lg:flex items-center space-x-3 px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-indigo-300 font-medium uppercase tracking-wider">
                Current Net Worth
              </div>
              <div className="text-sm font-bold text-white flex items-center space-x-1.5">
                <span>{formatINR(userProfile.netWorth)}</span>
              </div>
            </div>
          </div>

          {/* Return to Landing Page Button */}
          <button
            onClick={() => setActiveTab('landing')}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
            title="Go to Landing Page"
          >
            <Globe className="w-3.5 h-3.5 text-indigo-400" />
            <span>Landing Page</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Toggle Light/Dark Theme"
          >
            {isDarkMode ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          {/* Profile Avatar */}
          <div
            onClick={() => setActiveTab('profile')}
            className="flex items-center space-x-3 pl-2 border-l border-slate-800 cursor-pointer group"
          >
            <img
              src={userProfile.avatarUrl || mockUserProfile.avatarUrl}
              alt={userProfile.name}
              className="w-9 h-9 rounded-xl object-cover ring-2 ring-indigo-500/50"
            />
            <div className="hidden md:block text-left">
              <div className="text-xs font-semibold text-white group-hover:text-indigo-300 transition-colors">
                {userProfile.name}
              </div>
              <div className="text-[10px] text-slate-400 truncate max-w-[120px]">
                {userProfile.occupation}
              </div>
            </div>
          </div>

          {/* Sign Out / Exit to Landing */}
          <button
            onClick={() => setActiveTab('landing')}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
            title="Sign Out to Landing Page"
          >
            <LogOut className="w-4 h-4" />
          </button>

        </div>

      </div>
    </header>
  );
};
