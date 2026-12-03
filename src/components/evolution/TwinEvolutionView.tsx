import React, { useState } from 'react';
import {
  History,
  Calendar,
  Layers,
  Activity,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { EVOLUTION_MILESTONES } from '../../data/evolutionData';
import { EvolutionMilestone } from '../../types/healthTwin';

export const TwinEvolutionView: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<EvolutionMilestone>(
    EVOLUTION_MILESTONES[EVOLUTION_MILESTONES.length - 1] // Default to Current State
  );

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
              CONTINUOUS DIGITAL TWIN ADAPTATION
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Chronological State History
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Twin Evolution Timeline
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Observing how the digital twin dynamically recalibrated health scores and risk trajectories as each multimodal layer was integrated.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400 self-start sm:self-auto">
          ● 6 Evolution Epochs Ingested
        </div>
      </div>

      {/* Horizontal Timeline Scrubber / Milestones */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 space-y-6">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
            <History className="w-4 h-4 text-cyan-400" />
            <span>Click any epoch to inspect twin state</span>
          </div>
          <span className="text-xs font-mono text-cyan-300">
            Active: {selectedMilestone.dayLabel} ({selectedMilestone.relativeTime})
          </span>
        </div>

        {/* Timeline Horizontal Rail */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {EVOLUTION_MILESTONES.map((m, idx) => {
            const isSelected = selectedMilestone.id === m.id;

            return (
              <button
                key={m.id}
                onClick={() => setSelectedMilestone(m)}
                className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-400 shadow-glow-cyan text-white'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className={`font-bold ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`}>
                    {m.dayLabel}
                  </span>
                  <span className="text-[10px] text-slate-500">{m.relativeTime.split(' ')[0]} {m.relativeTime.split(' ')[1]}</span>
                </div>

                <div className="font-bold text-xs text-white line-clamp-1 group-hover:text-cyan-300 transition-colors">
                  {m.title}
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400">Score:</span>
                  <span className="font-bold text-white">{m.resultingHealthScore}</span>
                </div>

                {isSelected && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500" />
                )}
              </button>
            );
          })}
        </div>

      </div>

      {/* Selected Milestone Deep-Dive Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: What Changed & Observation */}
        <div className="lg:col-span-8 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 flex flex-col justify-between">
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 font-bold">
                {selectedMilestone.dayLabel}
              </span>
              <span>•</span>
              <span className="text-slate-400">{selectedMilestone.relativeTime}</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              {selectedMilestone.title}
            </h2>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1">
            <span className="text-xs font-mono text-slate-400 uppercase font-bold block">
              Primary Data Ingestion Trigger:
            </span>
            <p className="text-sm font-semibold text-cyan-300">
              {selectedMilestone.triggerSource}
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono uppercase text-slate-400 font-bold">
              What Changed in the Digital Twin:
            </div>
            <p className="text-sm text-slate-200 leading-relaxed bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
              {selectedMilestone.keyObservation}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {selectedMilestone.details}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Autonomous Bayesian state update recorded in audit ledger</span>
          </div>

        </div>

        {/* Right: Health Score & Risk Delta Telemetry */}
        <div className="lg:col-span-4 glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 flex flex-col justify-between space-y-6">
          
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              Epoch Shift Metrics
            </div>
            <h3 className="text-lg font-bold text-white mt-1">Twin State Delta</h3>
          </div>

          <div className="space-y-4">
            
            {/* Health Score Result */}
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
              <div className="text-xs text-slate-400">Resulting Health Score</div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-3xl font-extrabold font-mono text-white">
                  {selectedMilestone.resultingHealthScore} <span className="text-xs text-slate-400">/100</span>
                </span>
                <span className={`text-xs font-mono font-bold ${
                  selectedMilestone.healthScoreDelta > 0 
                    ? 'text-emerald-400' 
                    : selectedMilestone.healthScoreDelta < 0 
                    ? 'text-rose-400' 
                    : 'text-slate-400'
                }`}>
                  {selectedMilestone.healthScoreDelta > 0 ? `+${selectedMilestone.healthScoreDelta}` : selectedMilestone.healthScoreDelta} pts
                </span>
              </div>
            </div>

            {/* Metabolic Risk Result */}
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
              <div className="text-xs text-slate-400">Metabolic Deterioration Risk</div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-3xl font-extrabold font-mono text-rose-400">
                  {selectedMilestone.resultingRiskScore}%
                </span>
                <span className={`text-xs font-mono font-bold ${
                  selectedMilestone.metabolicRiskDelta > 0 
                    ? 'text-rose-400' 
                    : selectedMilestone.metabolicRiskDelta < 0 
                    ? 'text-emerald-400' 
                    : 'text-slate-400'
                }`}>
                  {selectedMilestone.metabolicRiskDelta > 0 ? `+${selectedMilestone.metabolicRiskDelta}` : selectedMilestone.metabolicRiskDelta}% drift
                </span>
              </div>
            </div>

          </div>

          <p className="text-xs text-slate-400 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-800/80">
            This chronological progression proves that HealthTwin is not a static one-off snapshot, but a living, continually updating mathematical model of health.
          </p>

        </div>

      </div>

    </div>
  );
};
