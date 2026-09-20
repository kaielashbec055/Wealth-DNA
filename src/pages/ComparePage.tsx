import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Search,
  Landmark,
  Building,
  TreePine,
  Users,
  TrendingUp
} from 'lucide-react';
import type { BankType, UserProfile } from '../types';
import { mockBanksList } from '../data/mockData';
import { formatINR } from '../utils/formatters';

interface ComparePageProps {
  userProfile: UserProfile;
}

export const ComparePage: React.FC<ComparePageProps> = ({ userProfile }) => {
  const [selectedType, setSelectedType] = useState<BankType | 'All'>('All');
  const [selectedBankId, setSelectedBankId] = useState<string>(mockBanksList[0].id);
  const [creditScore, setCreditScore] = useState<number>(userProfile.creditScore);
  const [principal, setPrincipal] = useState<number>(3000000);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [searchBankQuery, setSearchBankQuery] = useState('');

  const bankCategories: { name: BankType | 'All'; label: string; icon: any }[] = [
    { name: 'All', label: 'All Sectors', icon: Building2 },
    { name: 'Public Sector', label: 'Public Sector Banks', icon: Landmark },
    { name: 'Private Sector', label: 'Private Sector Banks', icon: Building },
    { name: 'Small Finance Bank', label: 'Small Finance Banks', icon: TrendingUp },
    { name: 'Rural Bank', label: 'Rural Banks (RRBs)', icon: TreePine },
    { name: 'Cooperative Society', label: 'Cooperative Societies', icon: Users }
  ];

  const filteredBanks = mockBanksList.filter((b) => {
    const matchesType = selectedType === 'All' ? true : b.type === selectedType;
    const matchesSearch = b.name.toLowerCase().includes(searchBankQuery.toLowerCase()) ||
                          b.type.toLowerCase().includes(searchBankQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const activeBank = mockBanksList.find((b) => b.id === selectedBankId) || mockBanksList[0];

  const rateMonthly = activeBank.minInterestRate / 100 / 12;
  const numMonths = tenureYears * 12;
  const emi = Math.round(
    (principal * rateMonthly * Math.pow(1 + rateMonthly, numMonths)) /
      (Math.pow(1 + rateMonthly, numMonths) - 1)
  );
  const totalRepayment = emi * numMonths;
  const totalInterest = totalRepayment - principal;

  const isEligible = creditScore >= activeBank.minCreditScore;

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-indigo-500/30 bg-[#131826]">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Compare
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-2xl">
          Evaluate interest rates, credit score compatibility, and EMI calculations across verified banking options in India.
        </p>
      </div>

      {/* Sector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {bankCategories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedType === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => setSelectedType(cat.name)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-24 ${
                isSelected
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-[#131826]/60 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isSelected ? 'text-indigo-400' : 'text-slate-500'}`} />
              <span className="text-xs font-bold leading-tight">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Selector Matrix */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-[#131826]/80 grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Search Bank Name / Sector</label>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="e.g. State Bank of India, HDFC..."
              value={searchBankQuery}
              onChange={(e) => setSearchBankQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Select Bank</label>
          <select
            value={selectedBankId}
            onChange={(e) => setSelectedBankId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
          >
            {filteredBanks.map((b) => (
              <option key={b.id} value={b.id}>{b.logo} {b.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Credit Score</label>
          <input
            type="number"
            value={creditScore}
            onChange={(e) => setCreditScore(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-indigo-400 font-bold focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Principal (₹)</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Selected Bank Details */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-800 bg-[#131826]/80 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <span className="text-3xl p-3 rounded-2xl bg-slate-900 border border-slate-800">{activeBank.logo}</span>
            <div>
              <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider block">{activeBank.type}</span>
              <h2 className="text-xl font-extrabold text-white">{activeBank.name}</h2>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400"><span>Min Rate:</span><span className="font-bold text-emerald-400">{activeBank.minInterestRate}% p.a.</span></div>
            <div className="flex justify-between text-slate-400"><span>Processing Fee:</span><span className="font-semibold text-slate-200">{activeBank.processingFee}</span></div>
            <div className="flex justify-between text-slate-400"><span>Req Credit Score:</span><span className="font-semibold text-indigo-300">{activeBank.minCreditScore}+</span></div>
          </div>

          <div className="space-y-2 pt-2">
            <a
              href={activeBank.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors flex items-center justify-between cursor-pointer"
            >
              <span>Visit Official Website</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">EMI Breakdown</h3>
          <div className="p-5 rounded-2xl bg-indigo-900/20 border border-indigo-500/30 space-y-3">
            <div>
              <span className="text-[10px] uppercase text-indigo-300 font-semibold block">Monthly EMI</span>
              <span className="text-2xl font-extrabold text-white">{formatINR(emi)} / mo</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-indigo-500/20">
              <div><span className="text-[10px] text-slate-400 block">Total Interest</span><span className="font-bold text-amber-400">{formatINR(totalInterest)}</span></div>
              <div><span className="text-[10px] text-slate-400 block">Total Repayment</span><span className="font-bold text-white">{formatINR(totalRepayment)}</span></div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">Approval Probability</h3>
          <div className={`p-4 rounded-2xl border flex items-start space-x-3 text-xs ${
            isEligible ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
          }`}>
            {isEligible ? <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400 mt-0.5" /> : <AlertTriangle className="w-5 h-5 flex-shrink-0 text-amber-400 mt-0.5" />}
            <div>
              <h4 className="font-bold text-white mb-0.5">{isEligible ? "High Approval Probability" : "Credit Score Alert"}</h4>
              <p className="text-[11px]">{isEligible ? `Credit score of ${creditScore} meets minimum required ${activeBank.minCreditScore}.` : `Credit score of ${creditScore} is below ${activeBank.minCreditScore}.`}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
