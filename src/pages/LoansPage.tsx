import React from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  Building,
  Car,
  Plus,
  Percent,
  Calendar,
  AlertCircle,
  TrendingDown
} from 'lucide-react';
import { mockLoans } from '../data/mockData';
import { formatINR } from '../utils/formatters';

export const LoansPage: React.FC = () => {
  const totalLoanPrincipal = mockLoans.reduce((acc, curr) => acc + curr.totalLoanAmount, 0);
  const totalRemaining = mockLoans.reduce((acc, curr) => acc + curr.remainingBalance, 0);
  const totalEMI = mockLoans.reduce((acc, curr) => acc + curr.emi, 0);
  const totalPaid = totalLoanPrincipal - totalRemaining;
  const overallPaidPercent = Math.round((totalPaid / totalLoanPrincipal) * 100);

  return (
    <div className="space-y-8 mb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <CreditCard className="w-6 h-6 text-red-400" />
            <span>Active Loans & Debt Amortization</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Monitor EMI schedules, outstanding principals, interest rates, and loan payoff progress.
          </p>
        </div>

        <button className="px-5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 font-bold text-xs hover:bg-zinc-800 transition-all flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add Loan Account</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl glass-panel border border-zinc-800 bg-zinc-950/60">
          <span className="text-xs text-zinc-400 font-medium">Total Outstanding Principal</span>
          <div className="text-2xl font-bold text-red-400 mt-1">{formatINR(totalRemaining)}</div>
          <span className="text-[11px] text-zinc-500 mt-1 block">Original: {formatINR(totalLoanPrincipal)}</span>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl glass-panel border border-zinc-800 bg-zinc-950/60">
          <span className="text-xs text-zinc-400 font-medium">Total Monthly EMI Outflow</span>
          <div className="text-2xl font-bold text-white mt-1">{formatINR(totalEMI)} / month</div>
          <span className="text-[11px] text-emerald-400 font-medium mt-1 flex items-center space-x-1">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>21.7% of monthly income</span>
          </span>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl glass-panel border border-zinc-800 bg-zinc-950/60">
          <span className="text-xs text-zinc-400 font-medium">Debt Payoff Progress</span>
          <div className="text-2xl font-bold text-purple-300 mt-1">{overallPaidPercent}% Paid Off</div>
          <div className="w-full h-2 rounded-full bg-zinc-800 mt-2 overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${overallPaidPercent}%` }} />
          </div>
        </motion.div>
      </div>

      {/* Loan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockLoans.map((loan) => {
          const paidAmount = loan.totalLoanAmount - loan.remainingBalance;
          const pct = Math.round((paidAmount / loan.totalLoanAmount) * 100);

          return (
            <motion.div
              key={loan.id}
              whileHover={{ y: -4 }}
              className="p-6 rounded-3xl glass-panel border border-zinc-800 bg-zinc-950/70 shadow-xl space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
                    {loan.type === 'Home Loan' ? <Building className="w-5 h-5" /> : <Car className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{loan.name}</h3>
                    <span className="text-xs text-zinc-400">{loan.lender}</span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-300 text-xs font-bold border border-red-500/30">
                  {loan.interestRate}% Interest
                </span>
              </div>

              {/* Loan Details Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-zinc-500 block text-[10px]">Monthly EMI</span>
                  <span className="text-base font-extrabold text-white">{formatINR(loan.emi)}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">Remaining Balance</span>
                  <span className="text-base font-extrabold text-red-400">{formatINR(loan.remainingBalance)}</span>
                </div>
              </div>

              {/* Progress */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-zinc-400">Repayment Progress</span>
                  <span className="text-emerald-400 font-bold">{pct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-zinc-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>

              <div className="pt-2 text-[11px] text-purple-300 bg-purple-950/20 p-2.5 rounded-xl border border-purple-500/20 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span>Prepaying 1 extra EMI yearly closes this loan 3.5 years early!</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
