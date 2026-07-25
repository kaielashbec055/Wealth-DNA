import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ShieldCheck,
  TrendingUp,
  Home,
  Rocket,
  Palmtree,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Layers
} from 'lucide-react';
import { formatINR } from '../utils/formatters';

export const DependencyGraph: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      name: "Emergency Fund",
      amount: 300000,
      icon: ShieldCheck,
      color: "#10B981",
      status: "Completed (100%)",
      unlocks: "Unlocks market risk tolerance for long-term equity compounding",
      reasoning: "Without a 6-month liquidity buffer, market dips force panic liquidations of growth assets."
    },
    {
      id: 2,
      name: "Investments Portfolio",
      amount: 850000,
      icon: TrendingUp,
      color: "#8B5CF6",
      status: "Active Compounding (₹8.5L)",
      unlocks: "Generates down payment capital for real estate without debt overload",
      reasoning: "Systematic SIP compounding generates capital faster than saving pure cash against inflation."
    },
    {
      id: 3,
      name: "Buy Dream House",
      amount: 5000000,
      icon: Home,
      color: "#7C3AED",
      status: "In Progress (15% Saved)",
      unlocks: "Provides primary asset security & stabilizes living expenses",
      reasoning: "Owning primary shelter removes rent escalation risk and anchors family net worth."
    },
    {
      id: 4,
      name: "SaaS Micro-Venture",
      amount: 2000000,
      icon: Rocket,
      color: "#F97316",
      status: "Seed Capital Phase (5%)",
      unlocks: "Uncapped equity upside & cashflow multiplier",
      reasoning: "Entrepreneurship acceleration is funded safely after shelter stability is locked in."
    },
    {
      id: 5,
      name: "FIRE Retirement Corpus",
      amount: 20000000,
      icon: Palmtree,
      color: "#EC4899",
      status: "Long-term Target (₹2 Cr)",
      unlocks: "Complete financial independence and life autonomy",
      reasoning: "Venture upside and compounding investment dividends merge to fund perpetual freedom."
    }
  ];

  return (
    <div className="rounded-3xl glass-panel border border-zinc-800/80 p-6 mb-8 bg-[#09090B]/90 shadow-2xl relative">
      
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
          <Layers className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
            <span>Goal Dependency Blueprint Graph</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Sequential Prerequisites
            </span>
          </h3>
          <p className="text-xs text-zinc-400">
            Hover or click any prerequisite step to analyze its financial unlocking mechanism
          </p>
        </div>
      </div>

      {/* Vertical Dependency Chain */}
      <div className="max-w-2xl mx-auto py-4 space-y-3">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isSelected = activeStep === step.id;

          return (
            <React.Fragment key={step.id}>
              {/* Step Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                onClick={() => setActiveStep(isSelected ? null : step.id)}
                className={`p-5 rounded-2xl glass-panel border cursor-pointer transition-all duration-300 relative overflow-hidden ${
                  isSelected
                    ? 'border-purple-500 shadow-[0_0_25px_rgba(124,58,237,0.3)] bg-purple-950/30'
                    : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg flex-shrink-0"
                      style={{ backgroundColor: step.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                          Phase {step.id}
                        </span>
                        <span className="text-[10px] font-semibold text-purple-400 px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20">
                          {step.status}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white">{step.name}</h4>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-zinc-400 block">Target Target</span>
                    <span className="text-base font-extrabold text-white">{formatINR(step.amount)}</span>
                  </div>
                </div>

                {/* Expanded Details */}
                <div className="mt-3 pt-3 border-t border-zinc-800/80 text-xs space-y-1.5">
                  <div className="flex items-center space-x-2 text-purple-300 font-medium">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span>Unlocks Next Step: {step.unlocks}</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed text-[11px] pl-6">
                    {step.reasoning}
                  </p>
                </div>
              </motion.div>

              {/* Connecting Animated Arrow */}
              {idx < steps.length - 1 && (
                <div className="flex justify-center py-1">
                  <motion.div
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="p-1.5 rounded-full bg-zinc-900 border border-purple-500/40 text-purple-400"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </motion.div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
