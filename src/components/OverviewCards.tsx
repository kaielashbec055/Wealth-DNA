import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowUpRight,
  ShieldCheck,
  CreditCard,
  PiggyBank,
  PieChart,
  DollarSign
} from 'lucide-react';
import type { MetricCardData } from '../types';

interface OverviewCardsProps {
  cards: MetricCardData[];
  onSelectCategory?: (category: string) => void;
}

export const OverviewCards: React.FC<OverviewCardsProps> = ({
  cards,
  onSelectCategory
}) => {
  // Helper to get matching icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'overview': return Wallet;
      case 'income': return TrendingUp;
      case 'expense': return DollarSign;
      case 'savings': return PiggyBank;
      case 'investments': return PieChart;
      case 'loans': return CreditCard;
      case 'insurance': return ShieldCheck;
      case 'emergency': return ArrowUpRight;
      default: return Wallet;
    }
  };

  // Mini Sparkline SVG Renderer
  const renderSparkline = (data: number[], color: string) => {
    if (!data || data.length === 0) return null;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const width = 100;
    const height = 35;

    const points = data
      .map((val, idx) => {
        const x = (idx / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * (height - 8) - 4;
        return `${x},${y}`;
      })
      .join(' ');

    return (
      <svg className="w-24 h-10 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.4" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Fill area */}
        <polygon
          points={`0,${height} ${points} ${width},${height}`}
          fill={`url(#grad-${color})`}
        />
        {/* Stroke Line */}
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, index) => {
        const Icon = getCategoryIcon(card.category);

        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -4, scale: 1.02 }}
            onClick={() => onSelectCategory && onSelectCategory(card.category)}
            className="glass-panel glass-panel-hover rounded-2xl p-5 cursor-pointer relative group overflow-hidden border border-zinc-800/80 bg-zinc-950/40"
          >
            {/* Top Bar: Title & Icon */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-zinc-400 group-hover:text-zinc-200 transition-colors">
                {card.title}
              </span>
              <div 
                className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300"
                style={{ backgroundColor: `${card.accentColor}1A`, color: card.accentColor }}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            {/* Middle Section: Large Number & Sparkline */}
            <div className="flex items-end justify-between my-2">
              <div>
                <div className="text-2xl font-bold text-white tracking-tight">
                  {card.formattedValue}
                </div>
                {/* Trend Badge */}
                <div className="flex items-center space-x-1.5 mt-1.5">
                  {card.trend !== 0 && (
                    <span className={`inline-flex items-center text-xs font-medium px-1.5 py-0.5 rounded-md ${
                      card.isPositive
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                        : 'bg-red-500/15 text-red-400 border border-red-500/20'
                    }`}>
                      {card.isPositive ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      {card.trend > 0 ? `+${card.trend}%` : `${card.trend}%`}
                    </span>
                  )}
                  <span className="text-[11px] text-zinc-500 truncate max-w-[120px]">
                    {card.trendText}
                  </span>
                </div>
              </div>

              {/* Sparkline Graphic */}
              <div className="pb-1">
                {renderSparkline(card.sparklineData, card.accentColor)}
              </div>
            </div>

            {/* Glowing Accent line at bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ backgroundColor: card.accentColor }}
            />
          </motion.div>
        );
      })}
    </div>
  );
};
