import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart as RechartsPie,
  Pie,
  Cell,
  Legend
} from 'recharts';
import {
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  PieChart as PieIcon,
  Receipt,
  Search,
  Filter,
  CheckCircle2,
  Clock
} from 'lucide-react';
import {
  mockMetricCards,
  mockIncomeVsExpense,
  mockExpenseBreakdown,
  mockTransactions
} from '../data/mockData';
import { formatINR } from '../utils/formatters';
import type { Transaction } from '../types';

export const DashboardPage: React.FC = () => {
  const [filterType, setFilterType] = useState<'All' | 'Income' | 'Expense'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = mockTransactions.filter((tx) => {
    const matchesType = filterType === 'All' || tx.type === filterType;
    const matchesSearch =
      tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.account.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockMetricCards.slice(0, 4).map((card) => (
          <div
            key={card.id}
            className="p-5 rounded-2xl glass-panel border border-zinc-800/80 bg-zinc-900/40 relative overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 w-1 h-full"
              style={{ backgroundColor: card.accentColor }}
            />
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span>{card.title}</span>
              <span
                className={`inline-flex items-center space-x-0.5 text-[10px] font-bold ${
                  card.isPositive ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {card.isPositive ? '+' : ''}{card.trend}%
              </span>
            </div>
            <div className="text-xl font-extrabold text-white">{card.formattedValue}</div>
            <div className="text-[10px] text-zinc-500 mt-1">{card.trendText}</div>
          </div>
        ))}
      </div>

      {/* Graphical Analysis Section: Income vs Expense & Expense Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Income vs Expense Bar Chart */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-zinc-800 bg-zinc-900/40">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                <span>Income vs. Expense Breakdown</span>
              </h3>
              <p className="text-xs text-zinc-400">Monthly cash flow trends across past 6 months</p>
            </div>
            <div className="flex items-center space-x-3 text-xs font-medium">
              <span className="flex items-center space-x-1.5 text-emerald-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>Income</span>
              </span>
              <span className="flex items-center space-x-1.5 text-amber-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span>Expenses</span>
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockIncomeVsExpense} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                <XAxis dataKey="month" stroke="#71717A" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#71717A"
                  fontSize={10}
                  tickLine={false}
                  tickFormatter={(val) => `₹${val / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#09090B',
                    borderColor: '#27272A',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}
                  formatter={(val: any) => [`₹${Number(val).toLocaleString('en-IN')}`, '']}
                />
                <Bar dataKey="Income" fill="#10B981" radius={[6, 6, 0, 0]} maxBarSize={28} />
                <Bar dataKey="Expense" fill="#F59E0B" radius={[6, 6, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense Category Donut */}
        <div className="p-6 rounded-3xl glass-panel border border-zinc-800 bg-zinc-900/40 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2 mb-1">
              <PieIcon className="w-5 h-5 text-indigo-400" />
              <span>Expense Categories</span>
            </h3>
            <p className="text-xs text-zinc-400 mb-4">Monthly outlay distribution</p>

            <div className="h-48 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPie>
                  <Pie
                    data={mockExpenseBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="amount"
                  >
                    {mockExpenseBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#09090B" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#09090B',
                      borderColor: '#27272A',
                      borderRadius: '12px',
                      fontSize: '12px'
                    }}
                    formatter={(val: any) => [`₹${Number(val).toLocaleString('en-IN')}`, 'Amount']}
                  />
                </RechartsPie>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-2 mt-2">
            {mockExpenseBreakdown.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-zinc-300">{item.name}</span>
                </div>
                <span className="font-bold text-white">{formatINR(item.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions Section */}
      <div className="p-6 rounded-3xl glass-panel border border-zinc-800 bg-zinc-900/40 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
              <Receipt className="w-5 h-5 text-blue-400" />
              <span>Financial Ledger & Transactions</span>
            </h3>
            <p className="text-xs text-zinc-400">Recorded income and expense activities</p>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800 text-xs">
              {(['All', 'Income', 'Expense'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                    filterType === t
                      ? 'bg-purple-600 text-white shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Title & Category</th>
                <th className="py-3 px-4">Account</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-zinc-400">{tx.date}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-white">{tx.title}</div>
                    <div className="text-[10px] text-zinc-500">{tx.category}</div>
                  </td>
                  <td className="py-3.5 px-4 text-zinc-300">{tx.account}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        tx.type === 'Income'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {tx.type === 'Income' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      <span>{tx.type}</span>
                    </span>
                  </td>
                  <td
                    className={`py-3.5 px-4 text-right font-bold text-sm ${
                      tx.type === 'Income' ? 'text-emerald-400' : 'text-zinc-100'
                    }`}
                  >
                    {tx.type === 'Income' ? '+' : '-'}{formatINR(tx.amount)}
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
