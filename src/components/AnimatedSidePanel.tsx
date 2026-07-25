import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Target,
  Clock,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  PlusCircle,
  Edit3,
  Calendar,
  Layers,
  Shield
} from 'lucide-react';
import type { FinancialGoalNode } from '../types';
import { formatINR } from '../utils/formatters';

interface AnimatedSidePanelProps {
  selectedNode: FinancialGoalNode | null;
  onClose: () => void;
  onSimulateContribution: (nodeId: string, amount: number) => void;
}

export const AnimatedSidePanel: React.FC<AnimatedSidePanelProps> = ({
  selectedNode,
  onClose,
  onSimulateContribution
}) => {
  const [contributionInput, setContributionInput] = useState('');
  const [isContributing, setIsContributing] = useState(false);

  if (!selectedNode) return null;

  const remainingAmount = Math.max(0, selectedNode.targetAmount - selectedNode.currentAmount);
  const progressPercent = Math.min(100, Math.round((selectedNode.currentAmount / selectedNode.targetAmount) * 100));

  const handleAddContribution = () => {
    const val = parseFloat(contributionInput);
    if (!isNaN(val) && val > 0) {
      onSimulateContribution(selectedNode.id, val);
      setContributionInput('');
      setIsContributing(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
        {/* Backdrop blur overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        />

        {/* Slide-over Right Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-lg h-full glass-panel border-l border-zinc-800 bg-[#09090B] p-6 overflow-y-auto shadow-2xl flex flex-col justify-between"
        >
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: selectedNode.color }}
                />
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  {selectedNode.category} Node Detail
                </span>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Goal Hero Card */}
            <div className="mt-5 relative rounded-2xl overflow-hidden border border-zinc-800 group">
              <img
                src={selectedNode.image}
                alt={selectedNode.title}
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-700 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/50 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                    selectedNode.priority === 'High'
                      ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                      : 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                  }`}>
                    {selectedNode.priority} Priority
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-zinc-800/80 text-zinc-300 border border-zinc-700">
                    Risk: {selectedNode.riskLevel}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white tracking-tight">{selectedNode.title}</h2>
              </div>
            </div>

            {/* Description */}
            <p className="mt-4 text-xs text-zinc-400 leading-relaxed">
              {selectedNode.description}
            </p>

            {/* Progress Metrics Grid */}
            <div className="mt-5 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-zinc-400">Target Amount</span>
                  <div className="text-lg font-extrabold text-white">{formatINR(selectedNode.targetAmount)}</div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-zinc-400">Saved Amount</span>
                  <div className="text-lg font-extrabold text-emerald-400">{formatINR(selectedNode.currentAmount)}</div>
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-400">Completion</span>
                  <span style={{ color: selectedNode.color }}>{progressPercent}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-zinc-800 overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${progressPercent}%`,
                      backgroundColor: selectedNode.color,
                      boxShadow: `0 0 12px ${selectedNode.color}`
                    }}
                  />
                </div>
              </div>

              {/* Remaining & Monthly SIP */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-800 text-xs">
                <div className="flex items-center space-x-2">
                  <Target className="w-4 h-4 text-purple-400" />
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Remaining</span>
                    <span className="text-zinc-200 font-semibold">{formatINR(remainingAmount)}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Est. Completion</span>
                    <span className="text-zinc-200 font-semibold">{selectedNode.estimatedCompletion}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Life Blueprint Suggestions */}
            <div className="mt-5">
              <div className="flex items-center space-x-2 mb-3">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Intelligent Recommendations
                </h4>
              </div>

              <div className="space-y-2">
                {selectedNode.suggestions.map((tip, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 text-xs text-purple-200 flex items-start space-x-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="mt-6 pt-4 border-t border-zinc-800 space-y-3">
            {isContributing ? (
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={contributionInput}
                  onChange={(e) => setContributionInput(e.target.value)}
                  placeholder="Enter amount (₹)"
                  className="flex-1 px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-white focus:outline-none focus:border-purple-500"
                />
                <button
                  onClick={handleAddContribution}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-colors"
                >
                  Add
                </button>
                <button
                  onClick={() => setIsContributing(false)}
                  className="px-3 py-2.5 rounded-xl bg-zinc-800 text-zinc-400 text-xs hover:text-white"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsContributing(true)}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs hover:scale-[1.02] transition-all flex items-center justify-center space-x-2 shadow-lg shadow-purple-600/30"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Simulate Contribution</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-3.5 rounded-xl glass-panel border border-zinc-700 text-zinc-300 text-xs font-semibold hover:bg-zinc-800"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
