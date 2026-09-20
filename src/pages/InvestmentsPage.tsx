import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  PieChart as PieIcon,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  Search,
  X
} from 'lucide-react';
import { mockInvestmentAssets } from '../data/mockData';
import { formatINR, formatPercent } from '../utils/formatters';
import type { InvestmentAsset } from '../types';

export const InvestmentsPage: React.FC = () => {
  const [investments, setInvestments] = useState<InvestmentAsset[]>(mockInvestmentAssets);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Investment Form
  const [newAsset, setNewAsset] = useState<{
    name: string;
    category: 'Stocks' | 'Mutual Funds' | 'Gold' | 'Fixed Deposit' | 'Crypto' | 'Bonds';
    investedAmount: number;
    currentValue: number;
    returnsPercent: number;
    riskScore: 'Low' | 'Moderate' | 'High';
  }>({
    name: '',
    category: 'Mutual Funds',
    investedAmount: 50000,
    currentValue: 55000,
    returnsPercent: 10,
    riskScore: 'Moderate'
  });

  const handleAddInvestment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsset.name.trim()) return;

    const added: InvestmentAsset = {
      id: `inv_${Date.now()}`,
      name: newAsset.name,
      category: newAsset.category,
      investedAmount: newAsset.investedAmount,
      currentValue: newAsset.currentValue,
      returnsPercent: newAsset.returnsPercent,
      allocationPercent: 10,
      riskScore: newAsset.riskScore,
      icon: 'TrendingUp'
    };

    setInvestments([added, ...investments]);
    setShowAddModal(false);
    setNewAsset({
      name: '',
      category: 'Mutual Funds',
      investedAmount: 50000,
      currentValue: 55000,
      returnsPercent: 10,
      riskScore: 'Moderate'
    });
  };

  const filteredInvestments = investments.filter(
    (inv) =>
      inv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalInvested = investments.reduce((acc, curr) => acc + curr.investedAmount, 0);
  const totalCurrentValue = investments.reduce((acc, curr) => acc + curr.currentValue, 0);
  const totalGain = totalCurrentValue - totalInvested;
  const overallReturnPercent = totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0;

  return (
    <div className="space-y-8 mb-12">
      
      {/* Top Header & Search / Add Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-purple-400" />
            <span>Investment Portfolio & Wealth Creator</span>
          </h2>
          <p className="text-xs text-slate-400">
            Multi-asset investment tracking across Equity Mutual Funds, Stocks, Sovereign Gold Bonds, FDs, and Crypto.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search investments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs hover:scale-105 transition-all flex items-center space-x-2 shadow-lg shadow-indigo-600/30 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Investment</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl glass-panel border border-slate-800 bg-[#131826]">
          <span className="text-xs text-slate-400 font-medium">Total Invested Capital</span>
          <div className="text-2xl font-bold text-white mt-1">{formatINR(totalInvested)}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">Across {investments.length} holdings</span>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-slate-800 bg-[#131826]">
          <span className="text-xs text-slate-400 font-medium">Current Portfolio Value</span>
          <div className="text-2xl font-bold text-indigo-300 mt-1">{formatINR(totalCurrentValue)}</div>
          <span className="text-[11px] text-emerald-400 font-medium mt-1 flex items-center space-x-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Total Gain: +{formatINR(totalGain)}</span>
          </span>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-slate-800 bg-[#131826]">
          <span className="text-xs text-slate-400 font-medium">Unrealized Portfolio CAGR / Return</span>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{formatPercent(overallReturnPercent)}</div>
          <span className="text-[11px] text-slate-400 mt-1 block">Outperforming benchmark Nifty by +4.2%</span>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="rounded-3xl glass-panel border border-slate-800 p-6 bg-[#131826]/80 shadow-2xl">
        <h3 className="text-base font-bold text-white mb-4">Individual Asset Holdings ({filteredInvestments.length})</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Asset Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Invested</th>
                <th className="py-3 px-4 text-right">Current Value</th>
                <th className="py-3 px-4 text-right">Return %</th>
                <th className="py-3 px-4 text-center">Risk Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredInvestments.map((asset) => (
                <tr key={asset.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                    <span>{asset.name}</span>
                  </td>
                  <td className="py-3.5 px-4 text-indigo-300 font-medium">{asset.category}</td>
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

      {/* Add Investment Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md p-6 rounded-3xl glass-panel border border-slate-800 bg-[#111522] shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white">Add New Investment Asset</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddInvestment} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Asset Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Axis Small Cap Fund"
                    value={newAsset.name}
                    onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={newAsset.category}
                    onChange={(e) => setNewAsset({ ...newAsset, category: e.target.value as any })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                  >
                    <option value="Mutual Funds">Mutual Funds</option>
                    <option value="Stocks">Stocks</option>
                    <option value="Gold">Gold</option>
                    <option value="Fixed Deposit">Fixed Deposit</option>
                    <option value="Crypto">Crypto</option>
                    <option value="Bonds">Bonds</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Invested Amount (₹)</label>
                    <input
                      type="number"
                      required
                      value={newAsset.investedAmount}
                      onChange={(e) => setNewAsset({ ...newAsset, investedAmount: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Current Value (₹)</label>
                    <input
                      type="number"
                      required
                      value={newAsset.currentValue}
                      onChange={(e) => setNewAsset({ ...newAsset, currentValue: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
                  >
                    Save Investment
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
