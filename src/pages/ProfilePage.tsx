import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Briefcase,
  MapPin,
  DollarSign,
  Shield,
  Save,
  Check,
  Sparkles
} from 'lucide-react';
import { mockUserProfile } from '../data/mockData';
import { formatINR } from '../utils/formatters';

export const ProfilePage: React.FC = () => {
  const [profile, setProfile] = useState(mockUserProfile);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 mb-12 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <User className="w-6 h-6 text-purple-400" />
            <span>Profile & Account Settings</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Manage your financial identity, risk profile, monthly income benchmarks, and settings.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs hover:scale-105 transition-all flex items-center space-x-2 shadow-lg shadow-purple-600/30"
        >
          {savedSuccess ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          <span>{savedSuccess ? 'Saved!' : 'Save Changes'}</span>
        </button>
      </div>

      {/* Main Profile Card */}
      <div className="rounded-3xl glass-panel border border-zinc-800/80 p-8 bg-[#09090B] shadow-2xl space-y-8">
        
        {/* Avatar & Top Info */}
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 pb-6 border-b border-zinc-800">
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="w-24 h-24 rounded-2xl object-cover ring-4 ring-purple-500/40 shadow-xl"
          />
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold text-white">{profile.name}</h3>
            <p className="text-xs text-purple-300 font-medium">{profile.occupation} • {profile.city}</p>
            <div className="mt-2 flex items-center justify-center sm:justify-start space-x-2 text-[11px] text-zinc-400">
              <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300">
                Risk Tier: {profile.riskTolerance}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Score: {profile.financialScore}/100
              </span>
            </div>
          </div>
        </div>

        {/* Input Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          
          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">Occupation</label>
            <div className="relative">
              <Briefcase className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={profile.occupation}
                onChange={(e) => setProfile({ ...profile, occupation: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">City & Country</label>
            <div className="relative">
              <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={profile.city}
                onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">Monthly Income (₹)</label>
            <div className="relative">
              <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="number"
                value={profile.monthlyIncome}
                onChange={(e) => setProfile({ ...profile, monthlyIncome: parseFloat(e.target.value) || 0 })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">Monthly Expenses (₹)</label>
            <div className="relative">
              <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="number"
                value={profile.monthlyExpenses}
                onChange={(e) => setProfile({ ...profile, monthlyExpenses: parseFloat(e.target.value) || 0 })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

        </div>

        {/* Risk Tolerance Selector */}
        <div className="pt-4 border-t border-zinc-800 space-y-3">
          <label className="block text-zinc-400 font-medium text-xs">Risk Tolerance Strategy</label>

          <div className="grid grid-cols-3 gap-4">
            {(['Conservative', 'Moderate', 'Aggressive'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setProfile({ ...profile, riskTolerance: tier })}
                className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all ${
                  profile.riskTolerance === tier
                    ? 'bg-purple-600/30 border-purple-500 text-white shadow-lg shadow-purple-500/20'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
