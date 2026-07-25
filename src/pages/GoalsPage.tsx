import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Plus,
  Filter,
  CheckCircle2,
  Clock,
  Sparkles,
  Search
} from 'lucide-react';
import type { FinancialGoalNode } from '../types';
import { formatINR } from '../utils/formatters';

interface GoalsPageProps {
  goals: FinancialGoalNode[];
  onSelectGoal: (goal: FinancialGoalNode) => void;
}

export const GoalsPage: React.FC<GoalsPageProps> = ({ goals, onSelectGoal }) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['all', 'asset', 'protection', 'lifestyle', 'education', 'retirement', 'business'];

  const filteredGoals = goals.filter((g) => {
    const matchesCat = filterCategory === 'all' || g.category === filterCategory;
    const matchesSearch = g.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 mb-12">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <Target className="w-6 h-6 text-purple-400" />
            <span>Financial Goals & Milestones</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Track and manage your multi-year life goals, savings targets, and compounding progress.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search goals..."
              className="pl-9 pr-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs hover:scale-105 transition-all flex items-center space-x-1.5 shadow-lg shadow-purple-600/30">
            <Plus className="w-4 h-4" />
            <span>Create Goal</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 custom-scrollbar">
        <Filter className="w-4 h-4 text-zinc-400 mr-2 flex-shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex-shrink-0 ${
              filterCategory === cat
                ? 'bg-purple-600 text-white border border-purple-400 shadow-md'
                : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Goal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGoals.map((goal, idx) => {
          const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              onClick={() => onSelectGoal(goal)}
              className="rounded-3xl glass-panel glass-panel-hover border border-zinc-800/80 bg-zinc-950/60 cursor-pointer overflow-hidden flex flex-col justify-between group shadow-xl"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={goal.image}
                    alt={goal.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

                  {/* Category & Status badges */}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-purple-300 border border-purple-500/30">
                      {goal.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    {goal.status === 'Completed' ? (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-500/80 text-white text-[10px] font-bold backdrop-blur-md">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Completed</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-purple-500/80 text-white text-[10px] font-bold backdrop-blur-md">
                        <Clock className="w-3 h-3" />
                        <span>In Progress</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {goal.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 mb-4">
                    {goal.description}
                  </p>

                  {/* Target vs Current */}
                  <div className="flex items-center justify-between text-xs mb-2">
                    <div>
                      <span className="text-zinc-500 block text-[10px]">Saved</span>
                      <span className="text-sm font-bold text-emerald-400">{formatINR(goal.currentAmount)}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-zinc-500 block text-[10px]">Target</span>
                      <span className="text-sm font-bold text-white">{formatINR(goal.targetAmount)}</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                      <span className="text-zinc-400">Achieved</span>
                      <span style={{ color: goal.color }}>{percent}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${percent}%`,
                          backgroundColor: goal.color,
                          boxShadow: `0 0 10px ${goal.color}`
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Footer Info */}
              <div className="px-5 py-3 border-t border-zinc-800/60 bg-zinc-900/40 flex items-center justify-between text-xs text-zinc-400">
                <span>Monthly: <strong className="text-zinc-200">{formatINR(goal.monthlyContribution)}</strong></span>
                <span className="text-purple-400 font-semibold flex items-center space-x-1">
                  <span>View Details</span>
                  <Sparkles className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
