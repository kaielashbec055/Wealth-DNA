import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import {
  mockNetWorthTrend,
  mockIncomeVsExpense,
  mockAssetDistribution,
  mockExpenseBreakdown,
  mockGoalNodes
} from '../data/mockData';
import { formatINR } from '../utils/formatters';
import { BarChart3, TrendingUp, DollarSign, PieChart as PieIcon, Layers } from 'lucide-react';

// Custom Tooltip Formatter for Dark Theme Glassmorphism
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-3 rounded-xl border border-zinc-700 bg-zinc-950/90 text-xs shadow-2xl space-y-1">
        <p className="font-bold text-white mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center space-x-2 text-zinc-300">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="capitalize">{entry.name}:</span>
            <span className="font-bold text-white">{formatINR(entry.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const AnalyticsDashboard: React.FC = () => {
  const goalProgressData = mockGoalNodes.map((g) => ({
    name: g.title,
    Target: g.targetAmount,
    Saved: g.currentAmount,
    color: g.color
  }));

  return (
    <div className="space-y-8 mb-12">
      
      {/* Section Header */}
      <div className="flex items-center space-x-3">
        <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
          <BarChart3 className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Premium Financial Analytics Dashboard
          </h3>
          <p className="text-xs text-zinc-400">
            Real-time projection charts, cash flow metrics, asset distribution, and debt reduction tracks
          </p>
        </div>
      </div>

      {/* Row 1: Net Worth Trend & Income vs Expense */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Net Worth Trend Chart */}
        <motion.div
          whileHover={{ y: -2 }}
          className="rounded-3xl glass-panel border border-zinc-800/80 p-6 bg-[#09090B]/80 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-base font-bold text-white flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-purple-400" />
                <span>Net Worth Growth Trajectory</span>
              </h4>
              <span className="text-xs text-zinc-400">7-Month Historical Portfolio Performance</span>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/30">
              +12.4% YTD
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockNetWorthTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorInvestments" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                <XAxis dataKey="month" stroke="#71717A" tick={{ fontSize: 11 }} />
                <YAxis
                  stroke="#71717A"
                  tick={{ fontSize: 10 }}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="netWorth" name="Net Worth" stroke="#7C3AED" strokeWidth={3} fillOpacity={1} fill="url(#colorNetWorth)" />
                <Area type="monotone" dataKey="investments" name="Investments" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorInvestments)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Income vs Expense Bar Chart */}
        <motion.div
          whileHover={{ y: -2 }}
          className="rounded-3xl glass-panel border border-zinc-800/80 p-6 bg-[#09090B]/80 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-base font-bold text-white flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>Monthly Cash Flow (Income vs Expense)</span>
              </h4>
              <span className="text-xs text-zinc-400">Monthly Surplus & Savings Allocation</span>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              50.5% Savings Rate
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockIncomeVsExpense} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                <XAxis dataKey="month" stroke="#71717A" tick={{ fontSize: 11 }} />
                <YAxis stroke="#71717A" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
                <Bar dataKey="Income" fill="#10B981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Expense" fill="#EF4444" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Savings" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>

      {/* Row 2: Asset Distribution Pie & Expense Breakdown Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Asset Distribution */}
        <motion.div
          whileHover={{ y: -2 }}
          className="rounded-3xl glass-panel border border-zinc-800/80 p-6 bg-[#09090B]/80 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-base font-bold text-white flex items-center space-x-2">
                <PieIcon className="w-4 h-4 text-purple-400" />
                <span>Investment Asset Allocation</span>
              </h4>
              <span className="text-xs text-zinc-400">Total Portfolio Value: ₹8,50,000</span>
            </div>
          </div>

          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockAssetDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {mockAssetDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#09090B" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Expense Breakdown */}
        <motion.div
          whileHover={{ y: -2 }}
          className="rounded-3xl glass-panel border border-zinc-800/80 p-6 bg-[#09090B]/80 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-base font-bold text-white flex items-center space-x-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Monthly Expense Breakdown</span>
              </h4>
              <span className="text-xs text-zinc-400">Total Outflow: ₹42,000 / month</span>
            </div>
          </div>

          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockExpenseBreakdown}
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  dataKey="amount"
                >
                  {mockExpenseBreakdown.map((entry, index) => (
                    <Cell key={`cell-exp-${index}`} fill={entry.color} stroke="#09090B" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>

      {/* Row 3: Goal Target vs Saved Horizontal Bar Chart */}
      <motion.div
        whileHover={{ y: -2 }}
        className="rounded-3xl glass-panel border border-zinc-800/80 p-6 bg-[#09090B]/80 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-base font-bold text-white">Financial Goals Accumulation Progress</h4>
            <span className="text-xs text-zinc-400">Target Capital vs Saved Amount Comparison</span>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={goalProgressData} margin={{ top: 10, right: 30, left: 60, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" horizontal={false} />
              <XAxis type="number" stroke="#71717A" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
              <YAxis type="category" dataKey="name" stroke="#71717A" tick={{ fontSize: 11 }} width={120} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="Saved" fill="#7C3AED" radius={[0, 4, 4, 0]} />
              <Bar dataKey="Target" fill="#27272A" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

    </div>
  );
};
