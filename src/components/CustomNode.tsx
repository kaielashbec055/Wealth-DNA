import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import {
  ShieldCheck,
  Home,
  Car,
  GraduationCap,
  Palmtree,
  ShieldAlert,
  TrendingUp,
  CreditCard,
  Plane,
  Rocket,
  User,
  Sparkles
} from 'lucide-react';
import { formatINR } from '../utils/formatters';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  ShieldCheck,
  Home,
  Car,
  GraduationCap,
  Palmtree,
  ShieldAlert,
  TrendingUp,
  CreditCard,
  Plane,
  Rocket,
  User
};

export const CustomNode = memo(({ data, selected }: NodeProps) => {
  const isCenter = data.isCenter;
  const IconComponent = iconMap[data.iconName] || Sparkles;
  const percent = Math.min(100, Math.round((data.currentAmount / data.targetAmount) * 100));

  if (isCenter) {
    return (
      <div className="relative group cursor-pointer">
        <Handle type="source" position={Position.Top} className="opacity-0" />
        <Handle type="source" position={Position.Bottom} className="opacity-0" />
        <Handle type="source" position={Position.Left} className="opacity-0" />
        <Handle type="source" position={Position.Right} className="opacity-0" />
        
        {/* Pulsing Outer Glow Ring */}
        <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 opacity-60 blur-lg group-hover:opacity-90 transition-opacity animate-pulse" />

        <div className="relative px-6 py-5 rounded-2xl bg-zinc-950 border-2 border-purple-500 shadow-2xl flex flex-col items-center justify-center min-w-[170px]">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-500 to-blue-500 flex items-center justify-center text-white shadow-lg mb-2 group-hover:scale-110 transition-transform">
            <User className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-purple-300">
            Center Blueprint
          </span>
          <h3 className="text-lg font-black text-white tracking-tight">YOU</h3>
          <span className="text-[11px] text-zinc-400 font-medium">Aarav Sharma</span>
          <div className="mt-2 px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-semibold border border-purple-500/40">
            Net Worth: ₹18.4L
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative group cursor-pointer transition-all duration-300 ${
        selected ? 'scale-105' : ''
      }`}
    >
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <Handle type="target" position={Position.Bottom} className="opacity-0" />
      <Handle type="target" position={Position.Left} className="opacity-0" />
      <Handle type="target" position={Position.Right} className="opacity-0" />

      {/* Card Body */}
      <div 
        className={`px-4 py-3.5 rounded-2xl glass-panel border transition-all duration-300 min-w-[190px] shadow-xl group-hover:scale-105 ${
          selected
            ? 'border-purple-500 shadow-[0_0_25px_rgba(124,58,237,0.4)] bg-zinc-900/90'
            : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/70'
        }`}
      >
        {/* Node Header */}
        <div className="flex items-center space-x-3 mb-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md flex-shrink-0"
            style={{ backgroundColor: data.color }}
          >
            <IconComponent className="w-5 h-5" />
          </div>

          <div className="overflow-hidden">
            <h4 className="text-xs font-bold text-white truncate group-hover:text-purple-300 transition-colors">
              {data.title}
            </h4>
            <span className="text-[10px] text-zinc-400 block font-medium">
              {formatINR(data.targetAmount)}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-2">
          <div className="flex items-center justify-between text-[10px] font-semibold mb-1">
            <span className="text-zinc-400">Progress</span>
            <span style={{ color: data.color }}>{percent}%</span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${percent}%`,
                backgroundColor: data.color,
                boxShadow: `0 0 10px ${data.color}`
              }}
            />
          </div>
        </div>

        {/* Amount Saved Badge */}
        <div className="mt-2.5 pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[10px]">
          <span className="text-zinc-500">Saved</span>
          <span className="text-zinc-200 font-bold">{formatINR(data.currentAmount)}</span>
        </div>
      </div>

      {/* Hover Tooltip */}
      <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-50 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-700 text-[10px] text-zinc-200 whitespace-nowrap shadow-xl">
        Click to view detailed blueprint breakdown
      </div>
    </div>
  );
});

CustomNode.displayName = 'CustomNode';
