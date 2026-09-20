import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  DollarSign,
  CreditCard,
  Building,
  Award,
  User,
  Briefcase,
  MapPin,
  TrendingUp,
  ShieldCheck,
  Zap,
  CheckCircle2,
  PieChart,
  Target
} from 'lucide-react';
import type { UserProfile } from '../types';
import { formatINR, formatFullINR } from '../utils/formatters';

interface ProfileCreationPageProps {
  initialProfile: UserProfile;
  onCompleteProfile: (updated: UserProfile) => void;
  onBack?: () => void;
}

export const ProfileCreationPage: React.FC<ProfileCreationPageProps> = ({
  initialProfile,
  onCompleteProfile,
  onBack
}) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dynamic calculations
  const surplus = Math.max(0, profile.monthlyIncome - profile.monthlyExpenses);
  const calculatedSavingsRate = profile.monthlyIncome > 0
    ? Math.round((surplus / profile.monthlyIncome) * 100)
    : 0;

  // Calculate dynamic health score
  const creditWeight = (profile.creditScore / 900) * 50;
  const savingsWeight = Math.min(50, (calculatedSavingsRate / 40) * 50);
  const dynamicScore = Math.min(99, Math.round(creditWeight + savingsWeight));

  const getCreditScoreTier = (score: number) => {
    if (score >= 780) return { label: 'Excellent / Prime Tier', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' };
    if (score >= 720) return { label: 'Good / Prime Tier', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/30' };
    if (score >= 650) return { label: 'Fair / Standard Rates', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' };
    return { label: 'Needs Improvement', color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/30' };
  };

  const creditTier = getCreditScoreTier(profile.creditScore);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const finalizedProfile: UserProfile = {
      ...profile,
      savingsRate: calculatedSavingsRate,
      financialScore: dynamicScore,
      annualSalary: profile.monthlyIncome * 12
    };

    setTimeout(() => {
      setIsSubmitting(false);
      onCompleteProfile(finalizedProfile);
    }, 450);
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6">
      
      {/* Onboarding Breadcrumb Tracker */}
      <div className="mb-8 text-center space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 2 of 2: Blueprint Setup</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Initialize Your Financial Life Blueprint
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Configure your baseline metrics. These power our 5-sector bank rate matching and Grok-3 / Llama-3.3 copilot recommendations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left / Main: Profile Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-panel border border-indigo-500/20 bg-[#0d101a]/95 shadow-2xl space-y-6 relative"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Section 1: Identity & Occupation */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                <User className="w-4 h-4" />
                <span>1. Personal & Professional Profile</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="Aarav Sharma"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Occupation / Industry
                  </label>
                  <input
                    type="text"
                    required
                    value={profile.occupation}
                    onChange={(e) => setProfile({ ...profile, occupation: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="Senior Software Architect"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    City / Tier Location
                  </label>
                  <input
                    type="text"
                    required
                    value={profile.city || 'Bangalore, Tier 1'}
                    onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="Bangalore, Tier 1"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Age
                  </label>
                  <input
                    type="number"
                    min={18}
                    max={100}
                    value={profile.age || 29}
                    onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Cash Flow & Net Worth */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <DollarSign className="w-4 h-4" />
                <span>2. Cash Flow & Current Assets (₹)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Monthly Take-Home Income (₹)
                  </label>
                  <input
                    type="number"
                    required
                    step={1000}
                    value={profile.monthlyIncome}
                    onChange={(e) => setProfile({ ...profile, monthlyIncome: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-emerald-400 font-bold focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    {formatFullINR(profile.monthlyIncome)} / month
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Monthly Living Expenses (₹)
                  </label>
                  <input
                    type="number"
                    required
                    step={1000}
                    value={profile.monthlyExpenses}
                    onChange={(e) => setProfile({ ...profile, monthlyExpenses: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-amber-400 font-bold focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    {formatFullINR(profile.monthlyExpenses)} / month
                  </span>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Estimated Current Total Net Worth (₹)
                  </label>
                  <input
                    type="number"
                    required
                    step={10000}
                    value={profile.netWorth}
                    onChange={(e) => setProfile({ ...profile, netWorth: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 font-bold focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    Total current savings, stocks, mutual funds, EPF & physical assets ({formatINR(profile.netWorth)})
                  </span>
                </div>
              </div>
            </div>

            {/* Section 3: Credit & Risk Parameters */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-2 text-purple-400 text-xs font-bold uppercase tracking-wider">
                <Target className="w-4 h-4" />
                <span>3. Credit Score & Risk Appetite</span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold text-slate-300">
                      Credit Score (CIBIL / Experian)
                    </label>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-extrabold text-white">
                        {profile.creditScore}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${creditTier.color} ${creditTier.bg}`}>
                        {creditTier.label}
                      </span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min={300}
                    max={900}
                    step={5}
                    value={profile.creditScore}
                    onChange={(e) => setProfile({ ...profile, creditScore: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>300 (Poor)</span>
                    <span>650 (Fair)</span>
                    <span>750 (Prime)</span>
                    <span>900 (Excellent)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Investment Risk Tolerance
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Conservative', 'Moderate', 'Aggressive'] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setProfile({ ...profile, riskTolerance: tier })}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all text-center cursor-pointer ${
                          profile.riskTolerance === tier
                            ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-md shadow-indigo-600/20'
                            : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Submission Button */}
            <div className="pt-4 border-t border-slate-800">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-base shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                ) : (
                  <>
                    <span>Complete Profile & Enter Homepage</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Right: Live Dynamic Financial Twin Preview */}
        <div className="lg:col-span-5 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-3xl glass-panel border border-indigo-500/30 bg-gradient-to-b from-[#111522] via-[#0d101a] to-[#0d101a] shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Live Financial Twin Preview</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                COMPUTING
              </span>
            </div>

            {/* User Profile Card Header */}
            <div className="flex items-center space-x-3 p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
              <img
                src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                alt={profile.name}
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/50"
              />
              <div>
                <h4 className="text-sm font-bold text-white">{profile.name || 'Your Profile'}</h4>
                <p className="text-[11px] text-slate-400">{profile.occupation || 'Professional'}</p>
                <p className="text-[10px] text-indigo-300">{profile.city || 'India'}</p>
              </div>
            </div>

            {/* Dynamic Real-time Calculations */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Monthly Surplus</span>
                <span className="text-base font-extrabold text-emerald-400 mt-1 block">
                  {formatINR(surplus)}
                </span>
                <span className="text-[9px] text-slate-500">Available to invest / save</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Savings Ratio</span>
                <span className="text-base font-extrabold text-indigo-400 mt-1 block">
                  {calculatedSavingsRate}%
                </span>
                <span className="text-[9px] text-slate-500">Benchmark: 30%+</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Twin Health Score</span>
                <span className="text-base font-extrabold text-purple-400 mt-1 block">
                  {dynamicScore} / 100
                </span>
                <span className="text-[9px] text-purple-300 font-semibold">
                  {dynamicScore >= 80 ? 'Grade A+' : dynamicScore >= 60 ? 'Grade B' : 'Needs Tuning'}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Credit Rating</span>
                <span className={`text-base font-extrabold mt-1 block ${creditTier.color}`}>
                  {profile.creditScore}
                </span>
                <span className="text-[9px] text-slate-400 truncate block">{creditTier.label}</span>
              </div>
            </div>

            {/* Bank Eligibility & AI Highlight */}
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-2">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-indigo-300">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>5-Sector Bank Rate Preview</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {profile.creditScore >= 750
                  ? `Qualified for Public Sector (SBI/PNB) best interest rates starting at 8.40% p.a. with zero prepayment penalties.`
                  : `Interest rates estimated between 9.20% - 10.50%. Our AI Advisor will recommend credit repair steps.`}
              </p>
            </div>

            <div className="text-[11px] text-slate-500 text-center flex items-center justify-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Clicking submit will load your personalized Homepage</span>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};
