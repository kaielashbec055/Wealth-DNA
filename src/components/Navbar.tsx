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
  AlertTriangle
} from 'lucide-react';
import { mockUserProfile } from '../data/mockData';
import { formatINR } from '../utils/formatters';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isCollapsed
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);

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
    },
    {
      id: 3,
      title: "Goal Milestone 80% Reached!",
      desc: "Europe Tour 2027 fund reached ₹2,00,000",
      time: "3 days ago",
      type: "info"
    }
  ];

  return (
    <header className={`sticky top-0 z-30 h-20 glass-panel border-b border-zinc-800/60 bg-[#09090B]/80 transition-all duration-300 ${
      isCollapsed ? 'ml-20' : 'ml-64'
    }`}>
      <div className="h-full px-6 flex items-center justify-between">
        
        {/* Left Section: Search Bar */}
        <div className="flex items-center space-x-4 flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search goals, investments, loans, reports..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
            <kbd className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-zinc-500 bg-zinc-800 rounded border border-zinc-700">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right Section: Net Worth, Theme Toggle, Notifications, Profile */}
        <div className="flex items-center space-x-4">
          
          {/* Net Worth Badge */}
          <div className="hidden lg:flex items-center space-x-3 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-900/30 to-indigo-900/30 border border-purple-500/30">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-purple-300 font-medium uppercase tracking-wider">
                Current Net Worth
              </div>
              <div className="text-sm font-bold text-white flex items-center space-x-1.5">
                <span>{formatINR(mockUserProfile.netWorth)}</span>
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>
            </div>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
            title="Toggle Theme Mode"
          >
            {isDarkMode ? (
              <Moon className="w-4 h-4 text-purple-400" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" />
            )}
          </button>

          {/* Notifications Button & Popover */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white relative transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-80 sm:w-96 glass-panel rounded-2xl p-4 shadow-2xl z-50 border border-zinc-800 bg-[#09090B]"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <h4 className="font-semibold text-sm text-white">Notifications</h4>
                    </div>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-zinc-500 hover:text-zinc-300"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 space-y-2 max-h-72 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex items-start space-x-3"
                      >
                        {n.type === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                        )}
                        <div>
                          <h5 className="text-xs font-semibold text-zinc-100">{n.title}</h5>
                          <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">{n.desc}</p>
                          <span className="text-[9px] text-zinc-500 mt-1 block">{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Avatar */}
          <div
            onClick={() => setActiveTab('profile')}
            className="flex items-center space-x-3 pl-2 border-l border-zinc-800 cursor-pointer group"
          >
            <div className="relative">
              <img
                src={mockUserProfile.avatarUrl}
                alt={mockUserProfile.name}
                className="w-9 h-9 rounded-xl object-cover ring-2 ring-purple-500/50 group-hover:ring-purple-400 transition-all"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#09090B]" />
            </div>

            <div className="hidden md:block text-left">
              <div className="text-xs font-semibold text-white group-hover:text-purple-300 transition-colors">
                {mockUserProfile.name}
              </div>
              <div className="text-[10px] text-zinc-400 truncate max-w-[120px]">
                {mockUserProfile.occupation}
              </div>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
};
