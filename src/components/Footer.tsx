import React from 'react';
import { Dna, Globe, Share2, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="mt-16 border-t border-zinc-800/80 pt-12 pb-8 text-zinc-400 text-xs bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Col 1: Brand */}
        <div className="space-y-3">
          <div 
            onClick={() => setActiveTab('landing')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-md">
              <Dna className="w-5 h-5" />
            </div>
            <span className="font-bold text-base text-white group-hover:text-purple-300 transition-colors">
              Wealth DNA
            </span>
          </div>
          <p className="text-zinc-500 leading-relaxed text-[11px]">
            Financial Life Blueprint SaaS — Next-generation interactive net worth visualizer & life goal compounding engine.
          </p>
        </div>

        {/* Col 2: Navigation */}
        <div>
          <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-wider">Blueprint Engine</h4>
          <ul className="space-y-2 text-zinc-400">
            <li><button onClick={() => setActiveTab('blueprint')} className="hover:text-purple-400 transition-colors">Interactive Node Graph</button></li>
            <li><button onClick={() => setActiveTab('timeline')} className="hover:text-purple-400 transition-colors">Milestone Timeline</button></li>
            <li><button onClick={() => setActiveTab('goals')} className="hover:text-purple-400 transition-colors">Goals Tracker</button></li>
            <li><button onClick={() => setActiveTab('analytics')} className="hover:text-purple-400 transition-colors">Recharts Dashboard</button></li>
          </ul>
        </div>

        {/* Col 3: Modules */}
        <div>
          <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-wider">Financial Modules</h4>
          <ul className="space-y-2 text-zinc-400">
            <li><button onClick={() => setActiveTab('investments')} className="hover:text-purple-400 transition-colors">Investments & Mutual Funds</button></li>
            <li><button onClick={() => setActiveTab('loans')} className="hover:text-purple-400 transition-colors">Loans & Amortization</button></li>
            <li><button onClick={() => setActiveTab('insurance')} className="hover:text-purple-400 transition-colors">Insurance Shield</button></li>
            <li><button onClick={() => setActiveTab('reports')} className="hover:text-purple-400 transition-colors">Audit & Reports</button></li>
          </ul>
        </div>

        {/* Col 4: Social & Security */}
        <div className="space-y-3">
          <h4 className="font-bold text-white text-xs uppercase tracking-wider">Connect & Security</h4>
          <div className="flex items-center space-x-3">
            <a href="#" className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors" title="Global Network">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors" title="Share Blueprint">
              <Share2 className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors" title="Security Compliance">
              <ShieldCheck className="w-4 h-4" />
            </a>
          </div>
          <div className="flex items-center space-x-1.5 text-[11px] text-zinc-500 pt-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>256-bit Bank Grade Encrypted Simulation</span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-2">
        <span>© 2026 Wealth DNA Inc. All rights reserved.</span>
        <div className="flex items-center space-x-4">
          <a href="#" className="hover:text-zinc-300">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-300">Terms of Service</a>
          <a href="#" className="hover:text-zinc-300">Security</a>
        </div>
      </div>
    </footer>
  );
};
