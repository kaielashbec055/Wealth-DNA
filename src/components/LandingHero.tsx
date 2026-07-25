import React from 'react';
import { motion } from 'framer-motion';
import {
  Dna,
  ArrowRight,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Target,
  Zap,
  CheckCircle,
  PieChart
} from 'lucide-react';

interface LandingHeroProps {
  onExploreBlueprint: () => void;
  onViewDashboard: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onExploreBlueprint,
  onViewDashboard
}) => {
  const floatingIcons = [
    { Icon: TrendingUp, color: "text-purple-400", top: "15%", left: "10%", delay: 0 },
    { Icon: ShieldCheck, color: "text-blue-400", top: "25%", right: "12%", delay: 1 },
    { Icon: Target, color: "text-emerald-400", bottom: "20%", left: "15%", delay: 2 },
    { Icon: PieChart, color: "text-amber-400", bottom: "30%", right: "18%", delay: 1.5 },
  ];

  return (
    <div className="relative overflow-hidden py-16 px-6 lg:py-24 rounded-3xl glass-panel border border-zinc-800/80 mb-8 bg-gradient-to-b from-purple-950/20 via-[#09090B] to-[#09090B]">
      {/* Glow Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Animated Icons */}
      {floatingIcons.map((item, index) => {
        const Icon = item.Icon;
        return (
          <motion.div
            key={index}
            style={{ position: 'absolute', top: item.top, bottom: item.bottom, left: item.left, right: item.right }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay
            }}
            className="hidden md:flex p-3.5 rounded-2xl glass-panel border border-zinc-700/50 shadow-xl"
          >
            <Icon className={`w-6 h-6 ${item.color}`} />
          </motion.div>
        );
      })}

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Pill Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-6 shadow-inner"
        >
          <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
          <span>Next-Generation Financial Ecosystem Visualization</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 leading-tight"
        >
          Wealth <span className="animate-shimmer">DNA</span>
          <span className="block text-2xl sm:text-4xl lg:text-5xl text-zinc-300 font-bold mt-2">
            Financial Life Blueprint
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
        >
          Visualize your complete financial ecosystem through interactive financial blueprints, milestone tracking, and intelligent real-time analytics.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onExploreBlueprint}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-bold text-base shadow-xl shadow-purple-600/30 hover:shadow-purple-600/50 hover:scale-105 transition-all flex items-center justify-center space-x-3 group"
          >
            <Dna className="w-5 h-5 text-purple-200 group-hover:rotate-180 transition-transform duration-700" />
            <span>Explore Blueprint Node Graph</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onViewDashboard}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-panel border border-zinc-700 text-zinc-200 font-semibold text-base hover:bg-zinc-800/80 hover:border-zinc-600 hover:scale-105 transition-all flex items-center justify-center space-x-2"
          >
            <span>View Dashboard</span>
          </button>
        </motion.div>

        {/* Feature Highlights Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 pt-8 border-t border-zinc-800/60 grid grid-cols-2 md:grid-cols-4 gap-4 text-left"
        >
          {[
            { title: "React Flow Engine", desc: "Dynamic interactive graph" },
            { title: "INR Currency Model", desc: "Realistic Indian benchmarks" },
            { title: "Recharts Analytics", desc: "9+ dynamic charts & sparklines" },
            { title: "Framer Motion", desc: "Ultra-smooth 60fps UI" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start space-x-2.5">
              <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-xs font-semibold text-zinc-200">{item.title}</h4>
                <p className="text-[11px] text-zinc-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};
