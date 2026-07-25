import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  GitCommit,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import type { Milestone } from '../types';
import { formatINR } from '../utils/formatters';

interface MilestoneTimelineProps {
  milestones: Milestone[];
}

export const MilestoneTimeline: React.FC<MilestoneTimelineProps> = ({ milestones }) => {
  return (
    <div className="rounded-3xl glass-panel border border-zinc-800/80 p-6 mb-8 bg-[#09090B]/80 shadow-2xl relative overflow-hidden">
      
      {/* Background Accent Gradient */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Title */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
            <GitCommit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
              <span>Financial Life Milestone Timeline</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Chronological
              </span>
            </h3>
            <p className="text-xs text-zinc-400">
              Interactive timeline mapping your journey from Emergency Fund to FIRE Retirement
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="hidden md:flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-zinc-400">Completed</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-ping" />
            <span className="text-zinc-400">Current Focus</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
            <span className="text-zinc-400">Future Horizon</span>
          </div>
        </div>
      </div>

      {/* Horizontal Timeline Container */}
      <div className="relative overflow-x-auto pb-6 pt-4 custom-scrollbar">
        <div className="flex items-center space-x-8 min-w-[900px] px-4">
          
          {milestones.map((item, index) => {
            const isCompleted = item.status === 'Completed';
            const isCurrent = item.status === 'Current';
            const isFuture = item.status === 'Future';

            return (
              <React.Fragment key={item.id}>
                {/* Node Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className={`relative flex-1 min-w-[180px] p-4 rounded-2xl glass-panel border transition-all duration-300 ${
                    isCurrent
                      ? 'border-purple-500 shadow-[0_0_20px_rgba(124,58,237,0.3)] bg-purple-950/20'
                      : isCompleted
                      ? 'border-emerald-500/40 bg-zinc-950/60'
                      : 'border-zinc-800/80 bg-zinc-950/40'
                  }`}
                >
                  {/* Status Indicator Icon */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                      {item.targetYear}
                    </span>
                    
                    {isCompleted && (
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Done</span>
                      </span>
                    )}

                    {isCurrent && (
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold border border-purple-500/40 animate-pulse">
                        <Sparkles className="w-3 h-3" />
                        <span>Active</span>
                      </span>
                    )}

                    {isFuture && (
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-medium border border-zinc-700">
                        <Clock className="w-3 h-3" />
                        <span>Horizon</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Amount */}
                  <h4 className="text-sm font-bold text-white mb-1 truncate">{item.title}</h4>
                  <div className="text-xs font-semibold text-purple-300">
                    {formatINR(item.targetAmount)}
                  </div>

                  <span className="text-[10px] text-zinc-500 mt-2 block">
                    Category: {item.category}
                  </span>

                  {/* Animated Center Connecting Dot */}
                  <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ring-4 ring-[#09090B] ${
                      isCompleted ? 'bg-emerald-500' : isCurrent ? 'bg-purple-500 animate-ping' : 'bg-zinc-700'
                    }`} />
                  </div>
                </motion.div>

                {/* Arrow Connector between nodes */}
                {index < milestones.length - 1 && (
                  <div className="flex-shrink-0 flex items-center justify-center text-zinc-600">
                    <ArrowRight className="w-5 h-5 animate-pulse" />
                  </div>
                )}
              </React.Fragment>
            );
          })}

        </div>
      </div>
    </div>
  );
};
