import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  UserPlus,
  ArrowRight,
  ShieldCheck,
  Mail,
  Lock,
  User,
  CheckCircle2,
  ArrowLeft,
  Dna,
  Sparkles,
  Eye,
  EyeOff,
  Target
} from 'lucide-react';

interface SignupPageProps {
  onSignupSuccess: (data: { name: string; email: string }) => void;
  onNavigateLogin: () => void;
  onNavigateLanding?: () => void;
}

export const SignupPage: React.FC<SignupPageProps> = ({
  onSignupSuccess,
  onNavigateLogin,
  onNavigateLanding
}) => {
  const [fullName, setFullName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav.sharma@fintwin.io');
  const [password, setPassword] = useState('FinTwin@2026');
  const [confirmPassword, setConfirmPassword] = useState('FinTwin@2026');
  const [primaryFocus, setPrimaryFocus] = useState('Wealth Accumulation & Net Worth Growth');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onSignupSuccess({ name: fullName, email });
    }, 400);
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center py-8 px-4">
      
      {/* Back to landing */}
      {onNavigateLanding && (
        <button
          onClick={onNavigateLanding}
          className="mb-6 flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Landing Page</span>
        </button>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg p-8 rounded-3xl glass-panel border border-indigo-500/20 bg-[#0d101a]/95 shadow-2xl relative overflow-hidden"
      >
        {/* Glow Line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1.5 bg-gradient-to-r from-emerald-500 via-indigo-500 to-cyan-500 rounded-b-full" />
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-3 shadow-lg shadow-indigo-500/10">
            <UserPlus className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Create Your Fin<span className="text-indigo-400">Twin</span> Account
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Build your autonomous Financial Twin & optimize across 5 Indian bank sectors
          </p>
          <div className="mt-3 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[11px] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Step 1 of 2: Registration → Profile Blueprint Creation</span>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs text-center font-semibold">
            {error}
          </div>
        )}

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Full Legal Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="e.g. Aarav Sharma"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="aarav.sharma@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Primary Wealth Objective
            </label>
            <div className="relative">
              <Target className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <select
                value={primaryFocus}
                onChange={(e) => setPrimaryFocus(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
              >
                <option value="Wealth Accumulation & Net Worth Growth">Wealth Accumulation & Net Worth Growth</option>
                <option value="Home Purchase & 5-Bank Sector Mortgage Search">Home Purchase & 5-Bank Sector Mortgage Search</option>
                <option value="Retirement & Financial Independence (FIRE)">Retirement & Financial Independence (FIRE)</option>
                <option value="Debt Payoff & High Interest Loan Reduction">Debt Payoff & High Interest Loan Reduction</option>
                <option value="Child Higher Education Fund">Child Higher Education Fund</option>
              </select>
            </div>
          </div>

          <div className="pt-1">
            <label className="flex items-start space-x-2 text-xs text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                required
                defaultChecked
                className="mt-0.5 rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-0"
              />
              <span>
                I agree to the bank-grade session privacy protocols and verified RBI rate terms.
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 mt-4 cursor-pointer disabled:opacity-50"
          >
            {isLoading ? (
              <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                <span>Continue to Profile Blueprint Setup</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 pt-5 border-t border-slate-800/80 text-center text-xs text-slate-400">
          <span>Already registered with FinTwin? </span>
          <button
            onClick={onNavigateLogin}
            className="text-indigo-400 font-semibold hover:underline cursor-pointer"
          >
            Sign in now
          </button>
        </div>
      </motion.div>
    </div>
  );
};
