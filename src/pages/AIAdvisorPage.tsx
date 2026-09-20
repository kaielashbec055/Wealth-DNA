import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Sparkles,
  Send,
  Image as ImageIcon,
  Building2,
  Cpu,
  Layers,
  MessageSquare,
  Plus,
  ChevronRight,
  User,
  ShieldCheck
} from 'lucide-react';
import type { ChatMessage, UserProfile } from '../types';
import { mockBanksList } from '../data/mockData';
import { formatINR } from '../utils/formatters';

interface AIAdvisorPageProps {
  userProfile: UserProfile;
}

export const AIAdvisorPage: React.FC<AIAdvisorPageProps> = ({ userProfile }) => {
  const [selectedModel, setSelectedModel] = useState<'grok-3' | 'llama-3.3'>('grok-3');
  const [input, setInput] = useState('');
  const [activeThreadId, setActiveThreadId] = useState<string>('thread_1');

  // Sidebar Chat Threads
  const [threads, setThreads] = useState([
    { id: 'thread_1', title: 'Wealth Management Strategy', date: 'Today' },
    { id: 'thread_2', title: 'SBI vs HDFC Home Loan Rate', date: 'Yesterday' },
    { id: 'thread_3', title: 'Tax Optimization Advice', date: '3 days ago' }
  ]);

  // Comparison Tool Generator State
  const [showComparisonTool, setShowComparisonTool] = useState(false);
  const [bankAId, setBankAId] = useState('sbi_bank');
  const [bankBId, setBankBId] = useState('hdfc_bank');
  const [loanPrincipal, setLoanPrincipal] = useState(3000000);
  const [loanTenure, setLoanTenure] = useState(20);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg_1",
      sender: "ai",
      model: "grok-3",
      text: `Hello ${userProfile.name}! I am your FinTwin AI Wealth Advisor. I have loaded your profile parameters: Credit Score of ${userProfile.creditScore}, Net Worth of ${formatINR(userProfile.netWorth)}, and monthly surplus of ${formatINR(userProfile.monthlyIncome - userProfile.monthlyExpenses)}. Ask me any query regarding tax savings, portfolio allocation, or loan prepayments!`,
      timestamp: "10:30 AM"
    }
  ]);

  const suggestions = [
    "Compare SBI Home Loan vs HDFC Bank for ₹30 Lakhs",
    "Should I switch to the New Tax Regime or stay Old?",
    "How to rebalance my mutual funds for 15% CAGR?",
    "Is my 6-month Emergency Fund of ₹3 Lakhs enough?"
  ];

  const generateIntelligentAnswer = (query: string, model: 'grok-3' | 'llama-3.3'): string => {
    const q = query.toLowerCase();

    if (q.includes('sbi') || q.includes('hdfc') || q.includes('home loan') || q.includes('loan')) {
      return model === 'grok-3'
        ? `[Grok-3 Mathematical Analysis]: Comparing SBI Home Loan (8.40% p.a.) vs HDFC Bank (8.50% p.a.) for ₹30 Lakhs over 20 years:\n\n• SBI Monthly EMI: ${formatINR(25845)} | Total Interest: ${formatINR(3202800)}\n• HDFC Monthly EMI: ${formatINR(26035)} | Total Interest: ${formatINR(3248400)}\n\n💡 Verdict: SBI saves you ${formatINR(45600)} in interest over tenure. Your credit score of ${userProfile.creditScore} qualifies you for SBI's lowest interest bracket.`
        : `[Llama-3.3 Speed Strategy]: For ₹30 Lakhs loan, SBI offers the lowest rate at 8.40% p.a. with zero prepayment penalty. HDFC offers faster digital processing (30 mins). Given your monthly surplus of ${formatINR(userProfile.monthlyIncome - userProfile.monthlyExpenses)}, SBI is the more cost-effective choice.`;
    }

    if (q.includes('tax') || q.includes('regime') || q.includes('80c')) {
      return model === 'grok-3'
        ? `[Grok-3 Tax Breakdown]: With an annual gross income of ${formatINR(userProfile.monthlyIncome * 12)}, if your total deductions (80C + 80D + HRA + Sec 24b) exceed ₹3,75,000, the Old Tax Regime is superior. Otherwise, the New Tax Regime (FY 2024-25) with its ₹75,000 standard deduction yields lower tax liability.`
        : `[Llama-3.3 Quick Advice]: For income around ${formatINR(userProfile.monthlyIncome * 12)}, switch to the New Tax Regime unless you claim home loan interest (>₹2L) and full 80C (₹1.5L). You save ~₹15,000 in paperwork effortlessly under New Regime.`;
    }

    if (q.includes('fund') || q.includes('mutual') || q.includes('cagr') || q.includes('stock')) {
      return model === 'grok-3'
        ? `[Grok-3 Portfolio Optimizer]: To target 15% CAGR with ${userProfile.riskTolerance} risk tolerance, allocate:\n\n• 50% Nifty 50 & Large Cap Index Funds (Stability)\n• 30% Flexi-Cap / Mid-Cap Funds (Alpha growth)\n• 10% Gold SGBs (Hedge)\n• 10% High-Yield Debt / Liquid Buffer.`
        : `[Llama-3.3 Growth Blueprint]: Continue your ${formatINR(18000)} monthly SIP in Flexi-Cap funds. Step up your SIP by 10% annually with every appraisal to hit your ₹2 Crore retirement target 3 years ahead of schedule!`;
    }

    return model === 'grok-3'
      ? `[Grok-3 Deep Reasoning]: Analyzing "${query}". Based on your Net Worth of ${formatINR(userProfile.netWorth)} and credit score of ${userProfile.creditScore}, we recommend maintaining loan EMIs below 30% of income and deploying monthly surplus (${formatINR(userProfile.monthlyIncome - userProfile.monthlyExpenses)}) into disciplined SIPs.`
      : `[Llama-3.3 Strategic Takeaway]: For "${query}", maintain a 6-month liquid emergency cushion (${formatINR(userProfile.monthlyExpenses * 6)}), pay high-interest debts first, and compare bank rates before taking new credit facilities.`;
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    setTimeout(() => {
      const replyText = generateIntelligentAnswer(query, selectedModel);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        model: selectedModel,
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    }, 500);
  };

  const handleNewChat = () => {
    const newId = `thread_${Date.now()}`;
    setThreads([{ id: newId, title: 'New Wealth Session', date: 'Just now' }, ...threads]);
    setActiveThreadId(newId);
    setMessages([
      {
        id: Date.now().toString(),
        sender: "ai",
        model: selectedModel,
        text: `New session started. Ask any wealth query or select a preset option below.`,
        timestamp: "Just now"
      }
    ]);
  };

  const handleGenerateComparisonGraphic = () => {
    const bankA = mockBanksList.find((b) => b.id === bankAId) || mockBanksList[0];
    const bankB = mockBanksList.find((b) => b.id === bankBId) || mockBanksList[1];

    const rateA = bankA.minInterestRate / 100 / 12;
    const rateB = bankB.minInterestRate / 100 / 12;
    const n = loanTenure * 12;

    const emiA = Math.round((loanPrincipal * rateA * Math.pow(1 + rateA, n)) / (Math.pow(1 + rateA, n) - 1));
    const emiB = Math.round((loanPrincipal * rateB * Math.pow(1 + rateB, n)) / (Math.pow(1 + rateB, n) - 1));

    const totalPaidA = emiA * n;
    const totalPaidB = emiB * n;
    const savings = Math.abs(totalPaidA - totalPaidB);

    const graphicMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "ai",
      model: selectedModel,
      text: `🎨 Visual Bank Comparison Card generated for ${bankA.name} vs ${bankB.name} (${formatINR(loanPrincipal)} over ${loanTenure} Years):`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      comparisonChart: {
        bankA: bankA.name,
        bankB: bankB.name,
        rateA: bankA.minInterestRate,
        rateB: bankB.minInterestRate,
        emiA,
        emiB,
        savings
      }
    };

    setMessages((prev) => [...prev, graphicMsg]);
    setShowComparisonTool(false);
  };

  return (
    <div className="h-[calc(100vh-120px)] flex rounded-3xl glass-panel border border-indigo-500/20 overflow-hidden bg-[#0d0f17]">
      
      {/* 1. Left Sidebar - Chat History */}
      <div className="w-64 border-r border-slate-800 bg-[#111522]/90 flex flex-col justify-between hidden md:flex">
        <div className="p-4 space-y-4">
          
          <button
            onClick={handleNewChat}
            className="w-full py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New AI Chat Session</span>
          </button>

          <div className="p-1 rounded-xl bg-slate-900 border border-slate-800 flex text-[11px] font-bold">
            <button
              onClick={() => setSelectedModel('grok-3')}
              className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                selectedModel === 'grok-3'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Grok-3
            </button>
            <button
              onClick={() => setSelectedModel('llama-3.3')}
              className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                selectedModel === 'llama-3.3'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Llama-3.3
            </button>
          </div>

          <div className="space-y-1 pt-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 px-2 tracking-wider">Recent AI Sessions</span>
            {threads.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveThreadId(t.id)}
                className={`w-full p-2.5 rounded-xl text-left text-xs transition-colors flex items-center space-x-2.5 cursor-pointer ${
                  activeThreadId === t.id
                    ? 'bg-indigo-500/15 border border-indigo-500/30 text-white font-medium'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                <span className="truncate">{t.title}</span>
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* 2. Main Chat Workspace */}
      <div className="flex-1 flex flex-col justify-between bg-[#0d0f17]/60 relative">
        
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3 bg-[#111522]/60 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <span>AI Advisor</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30 uppercase">
                  {selectedModel}
                </span>
              </h2>
              <p className="text-[11px] text-slate-400">
                {selectedModel === 'grok-3' ? 'Grok-3 Wealth Intelligence Engine' : 'Llama-3.3 Wealth Intelligence Engine'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* AI Model Selector as requested in pic 2 */}
            <div className="p-1 rounded-xl bg-slate-900 border border-slate-800 flex text-xs font-bold shadow-inner">
              <button
                type="button"
                onClick={() => setSelectedModel('grok-3')}
                className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  selectedModel === 'grok-3'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Grok-3
              </button>
              <button
                type="button"
                onClick={() => setSelectedModel('llama-3.3')}
                className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  selectedModel === 'llama-3.3'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Llama-3.3
              </button>
            </div>

            {/* Single Infographic Tool Button */}
            <button
              type="button"
              onClick={() => setShowComparisonTool(!showComparisonTool)}
              className="px-3 py-1.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 hover:text-white text-xs font-semibold transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Infographic Tool</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-4xl mx-auto w-full">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start space-x-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-none shadow-lg shadow-indigo-500/20'
                    : 'bg-[#131826] border border-slate-800 text-slate-200 rounded-tl-none space-y-3'
                }`}
              >
                {m.sender === 'ai' && (
                  <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2 mb-1">
                    <span className="font-bold text-indigo-400">Model: {m.model}</span>
                    <span>{m.timestamp}</span>
                  </div>
                )}

                <p className="whitespace-pre-wrap">{m.text}</p>

                {m.comparisonChart && (
                  <div className="p-5 rounded-2xl bg-[#090b10] border border-indigo-500/30 space-y-4 mt-2">
                    <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs">
                      <ImageIcon className="w-4 h-4" />
                      <span>Side-by-Side Bank Loan Comparison Infographic</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-4 rounded-xl bg-[#111522] border border-slate-800">
                        <span className="text-[10px] text-slate-400 font-semibold block">{m.comparisonChart.bankA}</span>
                        <span className="text-base font-extrabold text-white mt-1 block">{m.comparisonChart.rateA}% p.a.</span>
                        <span className="text-xs text-indigo-300 font-bold mt-1 block">{formatINR(m.comparisonChart.emiA)} / mo</span>
                      </div>

                      <div className="p-4 rounded-xl bg-[#111522] border border-slate-800">
                        <span className="text-[10px] text-slate-400 font-semibold block">{m.comparisonChart.bankB}</span>
                        <span className="text-base font-extrabold text-white mt-1 block">{m.comparisonChart.rateB}% p.a.</span>
                        <span className="text-xs text-purple-300 font-bold mt-1 block">{formatINR(m.comparisonChart.emiB)} / mo</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold text-center">
                      🎉 Interest Savings Difference: {formatINR(m.comparisonChart.savings)} over {loanTenure} Years
                    </div>
                  </div>
                )}
              </div>

              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 flex-shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 sm:p-6 border-t border-slate-800/80 max-w-4xl mx-auto w-full space-y-3">
          {messages.length < 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(s)}
                  className="p-2.5 rounded-xl bg-[#131826] hover:bg-slate-800 border border-slate-800 text-left text-xs text-slate-300 hover:text-white transition-all truncate cursor-pointer flex items-center justify-between"
                >
                  <span className="truncate">{s}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                </button>
              ))}
            </div>
          )}

          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={`Ask AI Advisor (${selectedModel}) about loans, tax savings, or investments...`}
              className="w-full pl-5 pr-14 py-4 rounded-2xl bg-[#131826] border border-slate-700/80 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 shadow-2xl transition-all"
            />
            <button
              onClick={() => handleSend()}
              className="absolute right-2.5 p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      <AnimatePresence>
        {showComparisonTool && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="w-80 border-l border-slate-800 bg-[#111522] p-6 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                  <ImageIcon className="w-4 h-4 text-cyan-400" />
                  <span>Infographic Generator</span>
                </h3>
                <button onClick={() => setShowComparisonTool(false)} className="text-xs text-slate-500 hover:text-white">✕</button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Bank 1</label>
                  <select
                    value={bankAId}
                    onChange={(e) => setBankAId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                  >
                    {mockBanksList.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Bank 2</label>
                  <select
                    value={bankBId}
                    onChange={(e) => setBankBId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                  >
                    {mockBanksList.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Principal (₹)</label>
                  <input
                    type="number"
                    value={loanPrincipal}
                    onChange={(e) => setLoanPrincipal(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Tenure (Years)</label>
                  <input
                    type="number"
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerateComparisonGraphic}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Graphic Card</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
