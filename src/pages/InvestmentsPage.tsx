import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  PieChart as PieIcon,
  Coins,
  Landmark,
  Zap,
  DollarSign,
  Plus,
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { mockInvestmentAssets } from '../data/mockData';
import { formatINR, formatPercent } from '../utils/formatters';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

export const InvestmentsPage: React.FC = () => {
  const totalInvested = mockInvestmentAssets.reduce((acc, curr) => acc + curr.investedAmount, 0);
  const totalCurrentValue = mockInvestmentAssets.reduce((acc, curr) => acc + curr.currentValue, 0);
  const totalGain = totalCurrentValue - totalInvested;
  const overallReturnPercent = (totalGain / totalInvested) * 100;

  const pieData = mockInvestmentAssets.map((asset) => ({
    name: asset.name,
    value: asset.currentValue,
  }));

  const COLORS = ['#7C3AED', '#3B82F6', '#F59E0B', '#10B981', '#EC4899', '#06B6D4'];

  return (
    <div className="space-y-8 mb-12">
      
      {/* Top Header & Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-purple-400" />
            <span>Investment Portfolio & Wealth Creator</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Multi-asset investment tracking across Equity Mutual Funds, Stocks, Sovereign Gold Bonds, FDs, and Crypto.
          </p>
        </div>

        <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs hover:scale-105 transition-all flex items-center space-x-2 shadow-lg shadow-purple-600/30">
          <Plus className="w-4 h-4" />
          <span>Add Investment</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl glass-panel border border-zinc-800 bg-zinc-950/60">
          <span className="text-xs text-zinc-400 font-medium">Total Invested Capital</span>
          <div className="text-2xl font-bold text-white mt-1">{formatINR(totalInvested)}</div>
          <span className="text-[11px] text-zinc-500 mt-1 block">Across 5 distinct asset classes</span>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl glass-panel border border-zinc-800 bg-zinc-950/60">
          <span className="text-xs text-zinc-400 font-medium">Current Portfolio Value</span>
          <div className="text-2xl font-bold text-purple-300 mt-1">{formatINR(totalCurrentValue)}</div>
          <span className="text-[11px] text-emerald-400 font-medium mt-1 flex items-center space-x-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Total Gain: +{formatINR(totalGain)}</span>
          </span>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl glass-panel border border-zinc-800 bg-zinc-950/60">
          <span className="text-xs text-zinc-400 font-medium">Unrealized Portfolio CAGR / Return</span>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{formatPercent(overallReturnPercent)}</div>
          <span className="text-[11px] text-zinc-400 mt-1 block">Outperforming benchmark Nifty by +4.2%</span>
        </motion.div>
      </div>

      {/* Investments Table / Cards */}
      <div className="rounded-3xl glass-panel border border-zinc-800/80 p-6 bg-[#09090B]/80 shadow-2xl">
        <h3 className="text-base font-bold text-white mb-4">Individual Asset Holdings</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-900/60 text-zinc-400 uppercase text-[10px] tracking-wider border-b border-zinc-800">
              <tr>
                <th className="py-3 px-4">Asset Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Invested</th>
                <th className="py-3 px-4 text-right">Current Value</th>
                <th className="py-3 px-4 text-right">Return %</th>
                <th className="py-3 px-4 text-center">Risk Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {mockInvestmentAssets.map((asset) => (
                <tr key={asset.id} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <span>{asset.name}</span>
                  </td>
                  <td className="py-3.5 px-4 text-purple-300 font-medium">{asset.category}</td>
                  <td className="py-3.5 px-4 text-right font-semibold">{formatINR(asset.investedAmount)}</td>
                  <td className="py-3.5 px-4 text-right font-bold text-white">{formatINR(asset.currentValue)}</td>
                  <td className="py-3.5 px-4 text-right font-bold text-emerald-400">{formatPercent(asset.returnsPercent)}</td>
                  <td className="py-3.5 px-4 text-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      asset.riskScore === 'Low'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : asset.riskScore === 'Moderate'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        : 'bg-red-500/20 text-red-300 border border-red-500/30'
                    }`}>
                      {asset.riskScore}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
