import React from 'react';
import { X, Activity, AlertCircle, ArrowRight, Sparkles, ShieldAlert } from 'lucide-react';
import { OrganNode } from '../../types/healthTwin';

interface OrganDetailModalProps {
  organ: OrganNode | null;
  onClose: () => void;
  onSimulateForOrgan: (organId: string) => void;
}

export const OrganDetailModal: React.FC<OrganDetailModalProps> = ({
  organ,
  onClose,
  onSimulateForOrgan,
}) => {
  if (!organ) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'optimal':
        return <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono">Resilient / Optimal</span>;
      case 'stable':
        return <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-mono">Stable Baseline</span>;
      case 'attention':
        return <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-mono">Attention Required</span>;
      case 'high-risk':
        return <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-mono">High Risk Vector</span>;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg rounded-3xl bg-slate-900/95 border border-cyan-500/30 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase text-cyan-400 tracking-wider">
                {organ.system}
              </span>
              {getStatusBadge(organ.status)}
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              {organ.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Health Score Banner */}
        <div className="glass-panel p-4 rounded-2xl flex items-center justify-between border border-cyan-500/20">
          <div>
            <div className="text-xs text-slate-400">Biological Resilience Index</div>
            <div className="text-3xl font-extrabold text-white font-mono flex items-baseline gap-2">
              {organ.healthPercent}%
              <span className="text-xs font-normal text-slate-400">estimated efficiency</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400">Total Risk Contribution</div>
            <div className="text-xl font-bold text-rose-400 font-mono">
              {organ.riskContribution}%
            </div>
          </div>
        </div>

        {/* Primary Metrics Grid */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
            Active Telemetry & Biosignals
          </div>
          <div className="grid grid-cols-2 gap-3">
            {organ.primaryMetrics.map((metric, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-xs text-slate-400">{metric.label}</div>
                <div className="text-base font-bold text-slate-100 font-mono mt-0.5">{metric.value}</div>
                <div className="text-[11px] text-cyan-400/90 mt-0.5">{metric.trend}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Description */}
        <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 text-xs text-slate-300 leading-relaxed">
          <strong className="text-cyan-400 block mb-1">Physiological Status:</strong>
          {organ.summary}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
            Model-based estimate
          </span>
          <button
            onClick={() => {
              onClose();
              onSimulateForOrgan(organ.id);
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs flex items-center gap-2 shadow-glow-cyan transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Simulate Interventions</span>
          </button>
        </div>

      </div>
    </div>
  );
};
