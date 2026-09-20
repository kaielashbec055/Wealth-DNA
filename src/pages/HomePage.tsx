import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  ShieldCheck,
  Bot,
  Building2,
  PieChart,
  Target,
  ArrowRight,
  Sparkles,
  Zap,
  Award,
  Edit3,
  Globe,
  Dna
} from 'lucide-react';
import { formatINR } from '../utils/formatters';
import type { UserProfile } from '../types';

interface HomePageProps {
  userProfile: UserProfile;
  onNavigate: (tab: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ userProfile, onNavigate }) => {
  const surplus = Math.max(0, userProfile.monthlyIncome - userProfile.monthlyExpenses);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl glass-panel border border-indigo-500/30 bg-gradient-to-r from-indigo-950/50 via-purple-950/30 to-[#0d101a] p-8 md:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-indigo-600/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Financial Twin Command Center</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Welcome to Your Dashboard, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">{userProfile.name}</span> 👋
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Your Financial Twin Health Score is{' '}
              <strong className="text-emerald-400">{userProfile.financialScore}/100 ({userProfile.financialScore >= 80 ? 'Grade A+' : 'Grade A'})</strong>. 
              Your active monthly surplus is <span className="text-emerald-300 font-bold">{formatINR(surplus)}</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('create_profile')}
              className="px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Edit Blueprint</span>
            </button>

            <button
              onClick={() => onNavigate('dashboard')}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>View Full Analytics</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Action Matrix Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => onNavigate('compare')}
          className="p-5 rounded-2xl glass-panel border border-slate-800 hover:border-cyan-500/50 bg-[#111522]/80 cursor-pointer group transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Building2 className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
            Compare
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            Evaluate banking options, test credit score eligibility & get official links.
          </p>
        </div>

        <div
          onClick={() => onNavigate('ai_advisor')}
          className="p-5 rounded-2xl glass-panel border border-slate-800 hover:border-purple-500/50 bg-[#111522]/80 cursor-pointer group transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Bot className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
            AI Advisor 
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            Dual AI copilot with real-time reasoning and graphical loan comparison infographics.
          </p>
        </div>

        <div
          onClick={() => onNavigate('blueprint')}
          className="p-5 rounded-2xl glass-panel border border-slate-800 hover:border-indigo-500/50 bg-[#111522]/80 cursor-pointer group transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Dna className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
            Interactive Goal Graph
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            React Flow canvas mapping all your financial milestones to center "YOU".
          </p>
        </div>

        <div
          onClick={() => onNavigate('reports')}
          className="p-5 rounded-2xl glass-panel border border-slate-800 hover:border-emerald-500/50 bg-[#111522]/80 cursor-pointer group transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
            Audit Report & Health Scores
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            Executive printable financial audit with action plan and stress testing.
          </p>
        </div>
      </div>

      {/* Parameters & Health Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-800 bg-[#111522]/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white tracking-tight">Active Financial Blueprint Parameters</h3>
            <button
              onClick={() => onNavigate('create_profile')}
              className="text-xs text-indigo-400 hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <Edit3 className="w-3 h-3" />
              <span>Modify</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total Net Worth</span>
              <span className="text-base font-extrabold text-white mt-1 block">{formatINR(userProfile.netWorth)}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Monthly Income</span>
              <span className="text-base font-extrabold text-emerald-400 mt-1 block">{formatINR(userProfile.monthlyIncome)}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Monthly Outflow</span>
              <span className="text-base font-extrabold text-amber-400 mt-1 block">{formatINR(userProfile.monthlyExpenses)}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Credit Score</span>
              <span className="text-base font-extrabold text-purple-400 mt-1 block">{userProfile.creditScore} Score</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Savings Rate</span>
              <span className="text-base font-extrabold text-indigo-400 mt-1 block">{userProfile.savingsRate}%</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Risk Appetite</span>
              <span className="text-base font-extrabold text-cyan-300 mt-1 block">{userProfile.riskTolerance}</span>
            </div>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="p-6 rounded-3xl glass-panel border border-indigo-500/30 bg-gradient-to-b from-indigo-950/20 to-[#111522]/90 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold mb-3">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>AI Advisor Recommendation</span>
            </div>
            <h4 className="text-base font-bold text-white mb-2">Banking Rate Optimization</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              With your credit score of <strong>{userProfile.creditScore}</strong>, you qualify for prime interest brackets starting at <strong>8.40% p.a.</strong> from Public Sector banks (e.g. SBI) or <strong>8.65%</strong> from Top Private Banks.
            </p>
          </div>

          <button
            onClick={() => onNavigate('compare')}
            className="mt-6 w-full py-2.5 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 text-xs font-semibold hover:bg-indigo-600/50 transition-colors cursor-pointer"
          >
            Run Bank Comparison Math
          </button>
        </div>
      </div>

      {/* Bottom Bar: Back to Landing Option */}
      <div className="p-4 rounded-2xl glass-panel border border-slate-800/80 bg-slate-900/40 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center space-x-2">
        </div>
      </div>

    </div>
  );
};
