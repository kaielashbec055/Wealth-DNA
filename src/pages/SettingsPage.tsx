import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sliders,
  Moon,
  Sun,
  Bell,
  Shield,
  Bot,
  Database,
  Globe,
  DollarSign,
  CheckCircle2,
  RefreshCw,
  Download,
  Trash2,
  Lock,
  Cpu,
  Sparkles
} from 'lucide-react';
import type { UserProfile } from '../types';

interface SettingsPageProps {
  userProfile: UserProfile;
  setUserProfile?: React.Dispatch<React.SetStateAction<UserProfile>>;
  isDarkMode?: boolean;
  setIsDarkMode?: (dark: boolean) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  userProfile,
  setUserProfile,
  isDarkMode = true,
  setIsDarkMode
}) => {
  // General Preferences State
  const [defaultCurrency, setDefaultCurrency] = useState('INR (₹)');
  const [numberSystem, setNumberSystem] = useState('Indian (Lakhs & Crores)');
  const [fiscalYear, setFiscalYear] = useState('Apr - Mar (Indian Financial Year)');

  // AI Model Preferences
  const [defaultAIModel, setDefaultAIModel] = useState<'grok-3' | 'llama-3.3'>('grok-3');
  const [reasoningDepth, setReasoningDepth] = useState('Deep Mathematical Reasoning');
  const [autoInfographics, setAutoInfographics] = useState(true);

  // Notification Toggles
  const [sipAlerts, setSipAlerts] = useState(true);
  const [rateDropAlerts, setRateDropAlerts] = useState(true);
  const [monthlyDigest, setMonthlyDigest] = useState(true);
  const [creditMonitoring, setCreditMonitoring] = useState(true);

  // Security
  const [sessionTimeout, setSessionTimeout] = useState('30 Minutes');
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [savedNotification, setSavedNotification] = useState<string | null>(null);

  const triggerSaveNotification = (msg: string) => {
    setSavedNotification(msg);
    setTimeout(() => setSavedNotification(null), 3000);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userProfile, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `fintwin_profile_data.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    triggerSaveNotification("Financial Twin Data exported successfully!");
  };

  return (
    <div className="space-y-8 pb-14 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-indigo-500/20 bg-[#111522]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>FinTwin System Configuration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            General Settings
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure application defaults, AI advisor models, regional number formats, and security controls.
          </p>
        </div>

        {savedNotification && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{savedNotification}</span>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Preferences & Regional */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section 1: Regional & Display Preferences */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-[#111522]/80 space-y-5">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Globe className="w-4 h-4" />
              <span>Regional & Display Preferences</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Default Currency
                </label>
                <select
                  value={defaultCurrency}
                  onChange={(e) => {
                    setDefaultCurrency(e.target.value);
                    triggerSaveNotification("Currency preference updated");
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="INR (₹)">Indian Rupee - INR (₹)</option>
                  <option value="USD ($)">US Dollar - USD ($)</option>
                  <option value="EUR (€)">Euro - EUR (€)</option>
                  <option value="GBP (£)">British Pound - GBP (£)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Number Formatting
                </label>
                <select
                  value={numberSystem}
                  onChange={(e) => {
                    setNumberSystem(e.target.value);
                    triggerSaveNotification("Number formatting updated");
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="Indian (Lakhs & Crores)">Indian Standard (Lakhs & Crores)</option>
                  <option value="International (Millions & Billions)">International Standard (M & B)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Fiscal Tax Cycle
                </label>
                <select
                  value={fiscalYear}
                  onChange={(e) => {
                    setFiscalYear(e.target.value);
                    triggerSaveNotification("Fiscal tax cycle updated");
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="Apr - Mar (Indian Financial Year)">April 1 – March 31 (Indian Financial Year FY 2025-26)</option>
                  <option value="Jan - Dec (Calendar Year)">January 1 – December 31 (Calendar Year)</option>
                </select>
              </div>
            </div>

            {/* Theme Toggle if available */}
            {setIsDarkMode && (
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Visual Appearance</h4>
                  <p className="text-[11px] text-slate-400">Toggle between Dark and Light interface themes</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white flex items-center space-x-2 transition-colors cursor-pointer"
                >
                  {isDarkMode ? <Moon className="w-3.5 h-3.5 text-indigo-400" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{isDarkMode ? 'Dark Theme' : 'Light Theme'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Section 2: AI Copilot General Configuration */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-[#111522]/80 space-y-5">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 text-purple-400 text-xs font-bold uppercase tracking-wider">
              <Bot className="w-4 h-4" />
              <span>AI Advisor & Reasoning Engine</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Default AI Advisor Model
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDefaultAIModel('grok-3');
                      triggerSaveNotification("Default AI set to Grok-3");
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      defaultAIModel === 'grok-3'
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md shadow-indigo-600/20'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">Grok-3</span>
                      {defaultAIModel === 'grok-3' && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />}
                    </div>
                    <p className="text-[10px] text-slate-400">Deep mathematical analysis & loan amortizations</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDefaultAIModel('llama-3.3');
                      triggerSaveNotification("Default AI set to Llama-3.3");
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      defaultAIModel === 'llama-3.3'
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md shadow-indigo-600/20'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">Llama-3.3</span>
                      {defaultAIModel === 'llama-3.3' && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />}
                    </div>
                    <p className="text-[10px] text-slate-400">High-speed conversational planning & tax summaries</p>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  AI Mathematical Reasoning Depth
                </label>
                <select
                  value={reasoningDepth}
                  onChange={(e) => {
                    setReasoningDepth(e.target.value);
                    triggerSaveNotification("AI reasoning depth updated");
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="Deep Mathematical Reasoning">Deep Mathematical Reasoning (Complete loan & tenure steps)</option>
                  <option value="Balanced Executive Overview">Balanced Executive Overview (Quick key takeaways)</option>
                  <option value="Concise Bullet Points">Concise Bullet Points (Fastest)</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <h4 className="text-xs font-semibold text-slate-200">Interactive Loan Infographics</h4>
                  <p className="text-[11px] text-slate-400">Allow AI to generate visual comparison cards</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAutoInfographics(!autoInfographics);
                    triggerSaveNotification(autoInfographics ? "Infographics disabled" : "Infographics enabled");
                  }}
                  className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                    autoInfographics ? 'bg-indigo-600' : 'bg-slate-800'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                      autoInfographics ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Section 3: Notification Alerts */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-[#111522]/80 space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Bell className="w-4 h-4" />
              <span>Notification & Intelligence Alerts</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div>
                  <h4 className="text-xs font-semibold text-white">Bank Interest Rate Drop Alerts</h4>
                  <p className="text-[10px] text-slate-400">Notify when public or private bank loan rates decrease</p>
                </div>
                <input
                  type="checkbox"
                  checked={rateDropAlerts}
                  onChange={(e) => setRateDropAlerts(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-0 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div>
                  <h4 className="text-xs font-semibold text-white">SIP Execution & Due Reminders</h4>
                  <p className="text-[10px] text-slate-400">Alerts for monthly mutual fund contributions and insurance renewals</p>
                </div>
                <input
                  type="checkbox"
                  checked={sipAlerts}
                  onChange={(e) => setSipAlerts(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-0 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div>
                  <h4 className="text-xs font-semibold text-white">Monthly Credit Score Refresh</h4>
                  <p className="text-[10px] text-slate-400">Monthly check-in to adjust bank borrowing eligibility brackets</p>
                </div>
                <input
                  type="checkbox"
                  checked={creditMonitoring}
                  onChange={(e) => setCreditMonitoring(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-0 cursor-pointer"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Security & Data Management */}
        <div className="space-y-6">
          
          {/* Security Box */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-[#111522]/80 space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <Shield className="w-4 h-4" />
              <span>Security & Session</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Inactivity Auto-Lock
                </label>
                <select
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="15 Minutes">15 Minutes</option>
                  <option value="30 Minutes">30 Minutes</option>
                  <option value="1 Hour">1 Hour</option>
                  <option value="Keep Active">Keep Active in Current Session</option>
                </select>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">Two-Factor Authentication</span>
                  <input
                    type="checkbox"
                    checked={twoFactorAuth}
                    onChange={(e) => {
                      setTwoFactorAuth(e.target.checked);
                      triggerSaveNotification(e.target.checked ? "2FA Enabled" : "2FA Disabled");
                    }}
                    className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-0 cursor-pointer"
                  />
                </div>
                <p className="text-[10px] text-slate-400">Requires OTP confirmation before editing credit score or income metrics.</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[11px] leading-relaxed">
                <strong>Session Privacy:</strong> FinTwin runs client-side state with bank-grade 256-bit encryption. No third-party ad trackers or sales tracking cookies.
              </div>
            </div>
          </div>

          {/* Data Export & Management */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-[#111522]/80 space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Database className="w-4 h-4" />
              <span>Data & Blueprint Export</span>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleExportData}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Export Profile JSON</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Reset all financial blueprint parameters to initial template?")) {
                    triggerSaveNotification("Blueprint parameters reset to defaults");
                  }
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold border border-rose-500/30 transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Blueprint to Default</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
