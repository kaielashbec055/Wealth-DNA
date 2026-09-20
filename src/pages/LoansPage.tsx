import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CreditCard,
  Plus,
  Search,
  X,
  CheckCircle2,
  Calendar,
  DollarSign
} from 'lucide-react';
import { mockLoans } from '../data/mockData';
import { formatINR } from '../utils/formatters';
import type { LoanItem } from '../types';

export const LoansPage: React.FC = () => {
  const [loans, setLoans] = useState<LoanItem[]>(mockLoans);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newLoan, setNewLoan] = useState({
    name: '',
    type: 'Home Loan' as const,
    totalLoanAmount: 1000000,
    remainingBalance: 800000,
    emi: 15000,
    interestRate: 8.5,
    tenureYears: 15,
    startDate: 'Jan 2024',
    lender: 'HDFC Bank'
  });

  const handleAddLoan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLoan.name.trim()) return;

    const added: LoanItem = {
      id: `loan_${Date.now()}`,
      name: newLoan.name,
      type: newLoan.type,
      totalLoanAmount: newLoan.totalLoanAmount,
      remainingBalance: newLoan.remainingBalance,
      emi: newLoan.emi,
      interestRate: newLoan.interestRate,
      tenureYears: newLoan.tenureYears,
      startDate: newLoan.startDate,
      lender: newLoan.lender
    };

    setLoans([added, ...loans]);
    setShowAddModal(false);
    setNewLoan({
      name: '',
      type: 'Home Loan',
      totalLoanAmount: 1000000,
      remainingBalance: 800000,
      emi: 15000,
      interestRate: 8.5,
      tenureYears: 15,
      startDate: 'Jan 2024',
      lender: 'HDFC Bank'
    });
  };

  const filteredLoans = loans.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.lender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalOutstanding = loans.reduce((acc, curr) => acc + curr.remainingBalance, 0);
  const totalMonthlyEmi = loans.reduce((acc, curr) => acc + curr.emi, 0);

  return (
    <div className="space-y-8 mb-12">
      
      {/* Top Header & Search / Add Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <CreditCard className="w-6 h-6 text-indigo-400" />
            <span>Active Loans & Liability Management</span>
          </h2>
          <p className="text-xs text-slate-400">
            Track active home, car, and personal loans, monthly EMIs, interest rates, and lender details.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search loans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs hover:scale-105 transition-all flex items-center space-x-2 shadow-lg shadow-indigo-600/30 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Loan</span>
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-[#131826]">
          <span className="text-xs text-slate-400 font-medium">Total Outstanding Debt</span>
          <div className="text-3xl font-extrabold text-white mt-1">{formatINR(totalOutstanding)}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">Across {loans.length} active credit facilities</span>
        </div>

        <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-[#131826]">
          <span className="text-xs text-slate-400 font-medium">Total Monthly EMI Outflow</span>
          <div className="text-3xl font-extrabold text-amber-400 mt-1">{formatINR(totalMonthlyEmi)} / mo</div>
          <span className="text-[11px] text-emerald-400 font-medium mt-1 block">Well within 30% safety limit</span>
        </div>
      </div>

      {/* Loans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredLoans.map((loan) => (
          <div key={loan.id} className="p-6 rounded-3xl glass-panel border border-slate-800 bg-[#131826]/80 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-indigo-400 block">{loan.type}</span>
                <h3 className="text-lg font-bold text-white">{loan.name}</h3>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                {loan.lender}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Remaining Balance</span>
                <span className="text-base font-bold text-white mt-0.5 block">{formatINR(loan.remainingBalance)}</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Monthly EMI</span>
                <span className="text-base font-bold text-amber-400 mt-0.5 block">{formatINR(loan.emi)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <span>Interest Rate: <strong className="text-emerald-400">{loan.interestRate}% p.a.</strong></span>
              <span>Tenure: <strong className="text-white">{loan.tenureYears} Years</strong></span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Loan Modal */}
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
                <h3 className="text-base font-bold text-white">Add Active Loan</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddLoan} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Loan Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SBI Home Loan"
                    value={newLoan.name}
                    onChange={(e) => setNewLoan({ ...newLoan, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Total Loan (₹)</label>
                    <input
                      type="number"
                      required
                      value={newLoan.totalLoanAmount}
                      onChange={(e) => setNewLoan({ ...newLoan, totalLoanAmount: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Remaining Balance (₹)</label>
                    <input
                      type="number"
                      required
                      value={newLoan.remainingBalance}
                      onChange={(e) => setNewLoan({ ...newLoan, remainingBalance: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">EMI (₹/mo)</label>
                    <input
                      type="number"
                      required
                      value={newLoan.emi}
                      onChange={(e) => setNewLoan({ ...newLoan, emi: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Interest Rate (% p.a.)</label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={newLoan.interestRate}
                      onChange={(e) => setNewLoan({ ...newLoan, interestRate: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Lender Bank Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. State Bank of India"
                    value={newLoan.lender}
                    onChange={(e) => setNewLoan({ ...newLoan, lender: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
                  >
                    Save Loan Record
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
