import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  ShieldAlert,
  Heart,
  Plus,
  Calendar,
  AlertTriangle,
  FileCheck
} from 'lucide-react';
import { mockInsurancePolicies } from '../data/mockData';
import { formatINR } from '../utils/formatters';

export const InsurancePage: React.FC = () => {
  const totalCoverage = mockInsurancePolicies.reduce((acc, curr) => acc + curr.sumAssured, 0);

  return (
    <div className="space-y-8 mb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
            <span>Insurance Protection & Risk Cover</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Family protection policies, term life safety nets, health top-ups, and auto insurance policies.
          </p>
        </div>

        <button className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-all flex items-center space-x-2 shadow-lg shadow-cyan-600/30">
          <Plus className="w-4 h-4" />
          <span>Add Policy</span>
        </button>
      </div>

      {/* Coverage Banner Card */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        className="p-6 rounded-3xl glass-panel border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-zinc-950 to-indigo-950/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Total Family Protection Shield
            </span>
            <h3 className="text-3xl font-extrabold text-white mt-0.5">{formatINR(totalCoverage)}</h3>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs">
          <div className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800">
            <span className="text-zinc-400 block text-[10px]">Life Cover</span>
            <span className="font-bold text-white">₹1.00 Crore</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800">
            <span className="text-zinc-400 block text-[10px]">Health Buffer</span>
            <span className="font-bold text-white">₹25.00 Lakhs</span>
          </div>
        </div>
      </motion.div>

      {/* Policy List Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockInsurancePolicies.map((pol) => {
          const isDue = pol.status === 'Renewal Due';

          return (
            <motion.div
              key={pol.id}
              whileHover={{ y: -4 }}
              className={`p-6 rounded-3xl glass-panel border bg-zinc-950/70 shadow-xl space-y-4 ${
                isDue ? 'border-amber-500/60 shadow-[0_0_20px_rgba(245,158,11,0.15)]' : 'border-zinc-800'
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                  {pol.type}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  pol.status === 'Active'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse'
                }`}>
                  {pol.status}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white">{pol.policyName}</h3>
                <span className="text-xs text-zinc-400">{pol.provider} • {pol.policyNumber}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs pt-2">
                <div>
                  <span className="text-zinc-500 block text-[10px]">Sum Assured</span>
                  <span className="text-base font-bold text-white">{formatINR(pol.sumAssured)}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">Annual Premium</span>
                  <span className="text-base font-bold text-cyan-300">{formatINR(pol.annualPremium)}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                <span className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Renewal: {pol.renewalDate}</span>
                </span>
                <button className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold">
                  Policy Doc
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
