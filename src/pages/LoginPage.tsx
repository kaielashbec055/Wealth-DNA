import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Lock,
  Mail,
  ArrowRight,
  Shield,
  CheckCircle,
  Eye,
  EyeOff,
  Dna,
  ArrowLeft,
  Sparkles,
  UserCheck
} from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (credentials?: { email: string }) => void;
  onNavigateSignup: () => void;
  onNavigateLanding?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onNavigateSignup,
  onNavigateLanding
}) => {
  const [email, setEmail] = useState('aarav.sharma@fintwin.io');
  const [password, setPassword] = useState('SecurePass@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({ email });
    }, 400);
  };

  const handleQuickDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('DemoAccount@2026');
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center py-8 px-4">
      
      {/* Top back to landing link */}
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
        className="w-full max-w-md p-8 rounded-3xl glass-panel border border-indigo-500/20 bg-[#0d101a]/95 shadow-2xl relative overflow-hidden"
      >
        {/* Glow Line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500 rounded-b-full" />
        
        {/* Header */}
        <div className="text-center mb-7">
          <div className="inline-flex p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-3 shadow-lg shadow-indigo-500/10">
            <Dna className="w-6 h-6 animate-pulse" />
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Sign In to Fin<span className="text-indigo-400">Twin</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Access your autonomous Financial Life Blueprint & AI Copilot
          </p>
          <div className="mt-3 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[11px] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Next: Profile Blueprint Setup → Project Homepage</span>
          </div>
        </div>

        {/* Quick Demo Pre-fill Pills */}
        <div className="mb-6 p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-400 mb-2 flex items-center justify-between">
            <span>One-Click Demo Profiles</span>
            <span className="text-indigo-400">Tap to load</span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo('aarav.sharma@fintwin.io')}
              className="flex-1 py-1.5 px-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-[11px] text-slate-200 border border-slate-700/60 font-medium transition-colors text-center cursor-pointer"
            >
              Aarav (Lead Architect)
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('priya.patel@fintwin.io')}
              className="flex-1 py-1.5 px-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-[11px] text-slate-200 border border-slate-700/60 font-medium transition-colors text-center cursor-pointer"
            >
              Priya (Health Specialist)
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Registered Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="name@fintwin.io"
              />
            </div>
          </div>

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
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-0"
              />
              <span>Remember this device</span>
            </label>
            <span className="text-indigo-400 hover:underline cursor-pointer">Forgot password?</span>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 mt-6 cursor-pointer disabled:opacity-50"
          >
            {isLoading ? (
              <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                <span>Sign In & Proceed to Profile</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 text-center text-xs text-slate-400">
          <span>New to FinTwin? </span>
          <button
            onClick={onNavigateSignup}
            className="text-indigo-400 font-semibold hover:underline cursor-pointer"
          >
            Create an account
          </button>
        </div>
      </motion.div>
    </div>
  );
};
