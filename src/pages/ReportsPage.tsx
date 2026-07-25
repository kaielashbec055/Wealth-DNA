import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Printer,
  Download,
  Award,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { mockFinancialReport, mockUserProfile } from '../data/mockData';
import { formatINR } from '../utils/formatters';

export const ReportsPage: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 mb-12">
      
      {/* Action Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <FileText className="w-6 h-6 text-purple-400" />
            <span>Financial DNA Blueprint Report</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Comprehensive audit report, credit & savings ratings, risk breakdown, and actionable suggestions.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl glass-panel border border-zinc-700 text-zinc-200 text-xs font-semibold hover:bg-zinc-800 transition-all flex items-center space-x-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>

          <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs hover:scale-105 transition-all flex items-center space-x-2 shadow-lg shadow-purple-600/30">
            <Download className="w-4 h-4" />
            <span>Export PDF Blueprint</span>
          </button>
        </div>
      </div>

      {/* Printable Report Canvas */}
      <div className="rounded-3xl glass-panel border border-zinc-800/80 p-8 bg-[#09090B] shadow-2xl space-y-8 text-zinc-100">
        
        {/* Report Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-xs">
                DNA
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Wealth DNA Blueprint</span>
            </div>
            <p className="text-xs text-zinc-400">Prepared for: {mockUserProfile.name} • {mockUserProfile.city}</p>
          </div>

          <div className="text-right">
            <span className="text-xs text-zinc-500 block">Report Generation Date</span>
            <span className="text-xs font-bold text-purple-300">July 25, 2026</span>
          </div>
        </div>

        {/* Financial Scores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/40 flex items-center justify-center text-2xl font-black">
              {mockFinancialReport.financialScore}
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Overall Financial Score</span>
              <span className="text-[11px] text-emerald-400 font-medium">Grade A (Excellent)</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center text-2xl font-black">
              {mockFinancialReport.savingsScore}
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Savings Efficiency</span>
              <span className="text-[11px] text-emerald-400 font-medium">Top 5% Discipline</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/40 flex items-center justify-center text-2xl font-black">
              {mockFinancialReport.investmentHealth}
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Investment Health Score</span>
              <span className="text-[11px] text-blue-400 font-medium">Strong Allocation</span>
            </div>
          </div>
        </div>

        {/* Executive Risk Analysis */}
        <div className="p-6 rounded-2xl bg-purple-950/20 border border-purple-500/30 space-y-2">
          <h4 className="text-sm font-bold text-purple-300 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            <span>Risk Assessment & Asset Cushion</span>
          </h4>
          <p className="text-xs text-zinc-300 leading-relaxed">
            {mockFinancialReport.riskAnalysis}
          </p>
        </div>

        {/* Monthly Financial Cash Flow Summary */}
        <div>
          <h4 className="text-sm font-bold text-white mb-3">Monthly Cash Flow Audit</h4>
          <div className="grid grid-cols-3 gap-4 text-center text-xs">
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
              <span className="text-zinc-400 block text-[10px]">Monthly Income</span>
              <span className="text-sm font-extrabold text-emerald-400">{formatINR(mockFinancialReport.monthlySummary.income)}</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
              <span className="text-zinc-400 block text-[10px]">Monthly Expenses</span>
              <span className="text-sm font-extrabold text-red-400">{formatINR(mockFinancialReport.monthlySummary.expenses)}</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
              <span className="text-zinc-400 block text-[10px]">Net Monthly Surplus</span>
              <span className="text-sm font-extrabold text-purple-300">{formatINR(mockFinancialReport.monthlySummary.surplus)}</span>
            </div>
          </div>
        </div>

        {/* Strategic Recommendations */}
        <div>
          <h4 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>AI Life Blueprint Recommendations</span>
          </h4>

          <div className="space-y-3">
            {mockFinancialReport.keyInsights.map((insight, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800 flex items-start space-x-3 text-xs text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>{insight}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
