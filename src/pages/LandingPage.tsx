import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Bot,
  Building2,
  PieChart,
  ShieldCheck,
  Zap,
  ArrowRight,
  TrendingUp,
  Compass,
  ArrowUpRight,
  CheckCircle2,
  BarChart3,
  Layers,
  Cpu,
  Lock,
  Globe2,
  Award,
  ChevronRight,
  Sliders,
  DollarSign,
  Activity,
  Check,
  X as CloseIcon,
  Dna,
  LogIn,
  UserPlus
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen text-slate-100 selection:bg-indigo-500 selection:text-white pb-16">
      
      {/* Landing Dedicated Header Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0d0f17]/85 border-b border-slate-800/80 px-4 sm:px-8 py-3.5 mb-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo */}
          <div
            onClick={() => onNavigate('landing')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 group-hover:scale-105 transition-transform">
              <Dna className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg tracking-tight text-white">
                  Fin<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Twin</span>
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-md uppercase tracking-wider">
                  ENGINE
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Financial Life Blueprint Platform</p>
            </div>
          </div>

          {/* Quick Nav Anchors (hidden on small screens) */}
          <nav className="hidden md:flex items-center space-x-6 text-xs font-medium text-slate-300">
            <a href="#overview" className="hover:text-indigo-400 transition-colors">Overview</a>
            <a href="#pillars" className="hover:text-indigo-400 transition-colors">Core Pillars</a>
            <a href="#how-it-works" className="hover:text-indigo-400 transition-colors">How It Works</a>
            <a href="#matrix" className="hover:text-indigo-400 transition-colors">5-Sector Matrix</a>
            <a href="#security" className="hover:text-indigo-400 transition-colors">Security</a>
          </nav>

          {/* Auth Action Buttons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigate('login')}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-700/60 transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
            <button
              onClick={() => onNavigate('signup')}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-md shadow-indigo-600/25 transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Get Started</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="space-y-28 max-w-7xl mx-auto px-4 sm:px-6">

        {/* 1. Hero Section */}
        <section id="overview" className="relative rounded-3xl glass-panel border border-indigo-500/20 bg-gradient-to-b from-indigo-950/40 via-[#0d0f17] to-[#0d0f17] p-8 sm:p-16 lg:p-20 text-center overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-indigo-600/15 rounded-full blur-[160px] pointer-events-none" />
          <div className="absolute top-1/2 right-[-10%] w-[450px] h-[450px] bg-purple-600/15 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-0 left-[-5%] w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-8">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold shadow-xl shadow-indigo-500/10"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Next-Gen Financial Twin & Autonomous Wealth Engineering</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12]"
            >
              Engineer Your Financial Future <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
                With AI Precision & Blueprint Graphs
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed"
            >
              <strong>FinTwin</strong> turns fragmented personal finances into an intelligent living system. 
              Map your financial life graph with interactive node blueprints, compare verified rates across 
              <strong> 5 Indian banking sectors</strong>, and harness <strong>Grok-3 & Llama-3.3 AI advisors</strong> to unlock true wealth.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
            >
              <button
                onClick={() => onNavigate('signup')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-base shadow-xl shadow-indigo-500/30 transition-all flex items-center justify-center space-x-3 cursor-pointer group"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('login')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700 text-slate-200 font-semibold text-base transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <LogIn className="w-5 h-5 text-indigo-400" />
                <span>Sign In to Your Blueprint</span>
              </button>

              <button
                onClick={() => onNavigate('home')}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-semibold text-base transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Compass className="w-5 h-5 text-cyan-400" />
                <span>Explore Live Demo</span>
              </button>
            </motion.div>

            {/* Floating Live Dashboard Preview Panel */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="pt-8 max-w-4xl mx-auto"
            >
              <div className="p-6 rounded-3xl glass-panel border border-indigo-500/30 bg-[#111522]/90 shadow-2xl space-y-5 text-left">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="text-xs font-mono text-slate-400 ml-2">wealth-dna-engine.v2-active</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-bold">
                      LIVE FINANCIAL TWIN
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Net Worth Valuation</span>
                    <span className="text-xl font-extrabold text-white mt-0.5 block">₹18,40,000</span>
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1 mt-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>+14.2% Annual CAGR</span>
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Twin Health Score</span>
                    <span className="text-xl font-extrabold text-indigo-400 mt-0.5 block">92 / 100</span>
                    <span className="text-[10px] text-indigo-300 font-semibold">Grade A (Optimal)</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Dual AI Copilots</span>
                    <span className="text-xl font-extrabold text-purple-400 mt-0.5 block">Grok-3 & Llama</span>
                    <span className="text-[10px] text-purple-300 font-semibold">Infographic Reasoner</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">5-Sector Bank Matrix</span>
                    <span className="text-xl font-extrabold text-cyan-400 mt-0.5 block">5 Bank Sectors</span>
                    <span className="text-[10px] text-cyan-300 font-semibold">Direct Official Links</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 2. Platform Core Pillars */}
        <section id="pillars" className="space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
              <span>Architectural Pillars</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Four Pillars of Financial Sovereignty
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
              Engineered with advanced algorithms, live bank comparison tables, and dual AI neural reasoning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Pillar 1: Blueprint Graph */}
            <div className="p-7 rounded-3xl glass-panel border border-slate-800 hover:border-indigo-500/50 bg-[#111522]/80 transition-all group flex flex-col justify-between hover:shadow-xl hover:shadow-indigo-500/10">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                  <Dna className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                  Interactive Goal Blueprints
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Full-canvas React Flow node ecosystem mapping your personal goals (Home, Retirement, Education, Emergency Fund) directly to your financial twin with dynamic contribution simulation.
                </p>
              </div>
              <button
                onClick={() => onNavigate('blueprint')}
                className="mt-6 text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1.5 cursor-pointer pt-4 border-t border-slate-800/80"
              >
                <span>Explore Goal Blueprints</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pillar 2: Dual AI Advisor */}
            <div className="p-7 rounded-3xl glass-panel border border-slate-800 hover:border-purple-500/50 bg-[#111522]/80 transition-all group flex flex-col justify-between hover:shadow-xl hover:shadow-purple-500/10">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                  Dual AI Advisors (Grok & Llama)
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Switch between Grok-3 and Llama-3.3 models. Ask tough questions on debt restructuring, tax deductions, and auto-generate side-by-side visual loan comparison infographics.
                </p>
              </div>
              <button
                onClick={() => onNavigate('ai_advisor')}
                className="mt-6 text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center space-x-1.5 cursor-pointer pt-4 border-t border-slate-800/80"
              >
                <span>Chat with AI Advisors</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pillar 3: 5-Sector Bank Matrix */}
            <div className="p-7 rounded-3xl glass-panel border border-slate-800 hover:border-cyan-500/50 bg-[#111522]/80 transition-all group flex flex-col justify-between hover:shadow-xl hover:shadow-cyan-500/10">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  5-Sector Bank Comparison
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Transparent comparative analytics across Public Sector, Private, Small Finance, Regional Rural, and Cooperative Banks. Test your credit score eligibility with direct links.
                </p>
              </div>
              <button
                onClick={() => onNavigate('compare')}
                className="mt-6 text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1.5 cursor-pointer pt-4 border-t border-slate-800/80"
              >
                <span>Compare Bank Sectors</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pillar 4: Real-time Analytics & Audit */}
            <div className="p-7 rounded-3xl glass-panel border border-slate-800 hover:border-emerald-500/50 bg-[#111522]/80 transition-all group flex flex-col justify-between hover:shadow-xl hover:shadow-emerald-500/10">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Financial Twin Analytics
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Real-time surplus calculation, expense breakdown donuts, emergency fund coverage gauge, credit score simulation (300-900), and printable audit health reports.
                </p>
              </div>
              <button
                onClick={() => onNavigate('dashboard')}
                className="mt-6 text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1.5 cursor-pointer pt-4 border-t border-slate-800/80"
              >
                <span>View Live Dashboard</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </section>

        {/* 3. Step-by-Step "How It Works" */}
        <section id="how-it-works" className="p-8 sm:p-12 rounded-3xl glass-panel border border-slate-800 bg-[#0f131f] space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How FinTwin Works</h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              Follow our seamless 4-step workflow to engineer, monitor, and scale your financial wealth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 relative">
              <span className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-400 flex items-center justify-center text-sm font-bold">
                1
              </span>
              <h4 className="text-sm font-bold text-white">Sign Up & Authenticate</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Create your secure FinTwin credentials in seconds or log in using your registered profile.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 relative">
              <span className="w-8 h-8 rounded-xl bg-purple-600/30 border border-purple-500/40 text-purple-400 flex items-center justify-center text-sm font-bold">
                2
              </span>
              <h4 className="text-sm font-bold text-white">Profile Creation & Blueprint</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Input your income, expenses, credit rating, and risk tolerance to spawn your personal Financial Twin.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 relative">
              <span className="w-8 h-8 rounded-xl bg-cyan-600/30 border border-cyan-500/40 text-cyan-400 flex items-center justify-center text-sm font-bold">
                3
              </span>
              <h4 className="text-sm font-bold text-white">AI Analysis & Bank Sectors</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Run Grok-3 and Llama-3.3 queries and compare actual loan interest rates across 5 banking categories.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 relative">
              <span className="w-8 h-8 rounded-xl bg-emerald-600/30 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-sm font-bold">
                4
              </span>
              <h4 className="text-sm font-bold text-white">Simulate & Scale Freedom</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Adjust contribution sliders, trace milestone dependencies, and watch your goal nodes turn completed.
              </p>
            </div>

          </div>
        </section>

        {/* 4. 5-Sector Bank Matrix Showcase */}
        <section id="matrix" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-2">
                <Building2 className="w-3.5 h-3.5" />
                <span>Transparent Loan Economics</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Covering All 5 Banking Sectors in India
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-xl mt-1">
                Direct comparisons without middlemen commissions or misleading sales targets.
              </p>
            </div>

            <button
              onClick={() => onNavigate('compare')}
              className="px-5 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition-all flex items-center space-x-2 self-start cursor-pointer"
            >
              <span>Explore Full Bank Comparison Table</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            <div className="p-5 rounded-2xl glass-panel border border-slate-800 bg-[#111522]/90 space-y-3">
              <span className="px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] font-bold">
                PUBLIC SECTOR
              </span>
              <h4 className="text-base font-bold text-white">SBI, PNB, BoB</h4>
              <p className="text-[11px] text-slate-400">
                Lowest interest rates starting from <strong>8.40% p.a.</strong>, backed by sovereign government guarantees and high borrowing limits.
              </p>
            </div>

            <div className="p-5 rounded-2xl glass-panel border border-slate-800 bg-[#111522]/90 space-y-3">
              <span className="px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold">
                PRIVATE SECTOR
              </span>
              <h4 className="text-base font-bold text-white">HDFC, ICICI, Axis</h4>
              <p className="text-[11px] text-slate-400">
                Instant digital disbursement, pre-approved offers, and seamless app integrations from <strong>8.65% p.a.</strong>
              </p>
            </div>

            <div className="p-5 rounded-2xl glass-panel border border-slate-800 bg-[#111522]/90 space-y-3">
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
                SMALL FINANCE
              </span>
              <h4 className="text-base font-bold text-white">AU Small, Equitas</h4>
              <p className="text-[11px] text-slate-400">
                High FD returns up to <strong>8.50%</strong> and flexible lending underwriting for micro-entrepreneurs & MSMEs.
              </p>
            </div>

            <div className="p-5 rounded-2xl glass-panel border border-slate-800 bg-[#111522]/90 space-y-3">
              <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                REGIONAL RURAL
              </span>
              <h4 className="text-base font-bold text-white">NABARD & RRBs</h4>
              <p className="text-[11px] text-slate-400">
                Priority sector lending, agricultural equipment financing, and rural development loan schemes at concessional interest.
              </p>
            </div>

            <div className="p-5 rounded-2xl glass-panel border border-slate-800 bg-[#111522]/90 space-y-3">
              <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold">
                COOPERATIVE
              </span>
              <h4 className="text-base font-bold text-white">Urban Cooperative</h4>
              <p className="text-[11px] text-slate-400">
                Grassroots community banking, customized local collateral evaluations, and personalized branch-level advisory.
              </p>
            </div>

          </div>
        </section>

        {/* 5. Traditional Finance vs FinTwin */}
        <section className="p-8 sm:p-12 rounded-3xl glass-panel border border-indigo-500/20 bg-gradient-to-br from-[#111522] via-[#0d0f17] to-indigo-950/20 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Traditional Finance vs. FinTwin</h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              Why spreadsheet templates and fragmented banking apps are a thing of the past.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="p-3.5 font-semibold">Dimension</th>
                  <th className="p-3.5 font-semibold text-rose-400">Traditional Banking & Spreadsheets</th>
                  <th className="p-3.5 font-semibold text-emerald-400">FinTwin Financial Twin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="p-3.5 font-bold text-white">Goal Architecture</td>
                  <td className="p-3.5 text-slate-400">Static, isolated numbers in separate spreadsheets</td>
                  <td className="p-3.5 text-emerald-300 font-semibold">Interactive React Flow node graph with live dependency mapping</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-white">Loan Comparisons</td>
                  <td className="p-3.5 text-slate-400">Biased agents pushing whichever bank gives highest commission</td>
                  <td className="p-3.5 text-emerald-300 font-semibold">All 5 banking sectors with official rates and direct RBI/bank links</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-white">Advisory Intelligence</td>
                  <td className="p-3.5 text-slate-400">Generic rule-of-thumb online calculators</td>
                  <td className="p-3.5 text-emerald-300 font-semibold">Dual AI (Grok-3 & Llama-3.3) with visual loan comparison infographics</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-white">Audit & Health Scoring</td>
                  <td className="p-3.5 text-slate-400">Expensive manual financial planner consultations</td>
                  <td className="p-3.5 text-emerald-300 font-semibold">Instant A-Grade Financial Twin score & printable executive audit reports</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Security & Privacy Assurance */}
        <section id="security" className="p-8 rounded-3xl glass-panel border border-slate-800 bg-[#111522] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Bank-Grade Session Privacy & Data Sovereignty</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Your financial parameters and simulations stay securely in your active session. Zero selling of user data, zero spam.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigate('login')}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={() => onNavigate('signup')}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-colors cursor-pointer"
            >
              Sign Up Free
            </button>
          </div>
        </section>

        {/* 7. Bottom Call to Action Banner */}
        <section className="relative rounded-3xl overflow-hidden glass-panel border border-indigo-500/30 bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-[#0d0f17] p-10 sm:p-14 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to Decode Your FinTwin?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Step through our fast sign-in or sign-up, set up your personal financial blueprint, and unlock your 
              Financial Twin command center today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('signup')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('login')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Sign In to Account</span>
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* Landing Footer */}
      <footer className="mt-20 border-t border-slate-800/80 pt-8 px-4 text-center text-xs text-slate-500 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-md bg-indigo-600 flex items-center justify-center text-white text-[10px] font-bold">
              W
            </div>
            <span className="font-semibold text-slate-400">FinTwin Platform © 2026</span>
          </div>
          <p className="text-[11px] text-slate-500">
            Engineered for financial autonomy. Public bank rates verified against official RBI and schedule banking guidelines.
          </p>
          <div className="flex items-center space-x-4 text-slate-400">
            <button onClick={() => onNavigate('login')} className="hover:text-white cursor-pointer">Sign In</button>
            <button onClick={() => onNavigate('signup')} className="hover:text-white cursor-pointer">Sign Up</button>
            <button onClick={() => onNavigate('home')} className="hover:text-white cursor-pointer">Home Dashboard</button>
          </div>
        </div>
      </footer>

    </div>
  );
};
