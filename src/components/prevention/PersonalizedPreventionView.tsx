import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Moon,
  Activity,
  Utensils,
  Brain,
  Sparkles,
  ArrowRight,
  Clock,
  Watch,
  TrendingDown,
  Info
} from 'lucide-react';
import { PREVENTION_ROADMAP, PatientDataBundle } from '../../data/syntheticPatient';
import { PreventionAction } from '../../types/healthTwin';

interface PersonalizedPreventionViewProps {
  activePatientData?: PatientDataBundle;
}

export const PersonalizedPreventionView: React.FC<PersonalizedPreventionViewProps> = ({
  activePatientData
}) => {
  const currentActions = activePatientData?.preventionRoadmap || PREVENTION_ROADMAP;
  const [actions, setActions] = useState<PreventionAction[]>(currentActions);
  const [adoptedIds, setAdoptedIds] = useState<string[]>([]);

  useEffect(() => {
    const list = activePatientData?.preventionRoadmap || PREVENTION_ROADMAP;
    setActions(list);
    if (list.length > 0) {
      setAdoptedIds([list[0].id]);
    }
  }, [activePatientData?.patient.id]);

  const toggleAdopt = (id: string) => {
    setAdoptedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const getActionIcon = (category: string) => {
    switch (category) {
      case 'sleep': return Moon;
      case 'fitness': return Activity;
      case 'nutrition': return Utensils;
      case 'stress': return Brain;
      default: return Sparkles;
    }
  };

  const baselineRisk180d = activePatientData?.risks[0]?.trajectory.days180 || 71;
  const targetRisk = Math.max(22, baselineRisk180d - 25);
  const targetDelta = baselineRisk180d - targetRisk;
  const patientName = activePatientData?.patient.name || 'Your';

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
              COUNTERFACTUAL-DRIVEN PREVENTION
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Actionable Behavioral Interventions
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Personalized Prevention Plan
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Prioritized clinical recommendations derived from digital twin counterfactual simulations for {patientName}.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono self-start sm:self-auto">
          Active In Twin: <span className="text-emerald-400 font-bold">{adoptedIds.length} of {actions.length}</span> Adopted
        </div>
      </div>

      {/* Overview Status Banner */}
      <div className="p-6 rounded-3xl glass-panel-glow border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
            Simulated Synergistic Efficacy
          </div>
          <h2 className="text-xl font-bold text-white">
            Target: {targetDelta} Percentage Point Risk Reduction
          </h2>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            By executing targeted lifestyle adjustments tailored to your biological twin, your projected 180-day risk profile is expected to drop from {baselineRisk180d}% to {targetRisk}%.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0 font-mono">
          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
            <div className="text-xs text-slate-400">Baseline 180d</div>
            <div className="text-2xl font-bold text-rose-400">{baselineRisk180d}%</div>
          </div>
          <span className="text-xl font-bold text-emerald-400">➔</span>
          <div className="p-3 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 text-center">
            <div className="text-xs text-emerald-300">With Plan</div>
            <div className="text-2xl font-bold text-emerald-400">{targetRisk}%</div>
          </div>
        </div>
      </div>

      {/* Prioritized Action Cards */}
      <div className="space-y-4">
        {actions.map((act) => {
          const Icon = getActionIcon(act.category);
          const isAdopted = adoptedIds.includes(act.id);

          return (
            <div
              key={act.id}
              className={`glass-panel p-6 rounded-3xl border transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                isAdopted ? 'border-emerald-500/40 bg-slate-900/90' : 'border-slate-800'
              }`}
            >
              {/* Left Details */}
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center text-xs font-mono font-bold">
                    #{act.priority}
                  </span>
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                      {act.category}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                    Feasibility: {act.feasibility}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {act.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {act.rationale}
                  </p>
                </div>

                {/* Simulated Impact Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {act.simulatedImpact.map((imp, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono"
                    >
                      {imp}
                    </span>
                  ))}
                </div>

                {/* Monitoring Requirement */}
                <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5 pt-1">
                  <Watch className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Telemetry verification: {act.monitoringRequirement}</span>
                </div>
              </div>

              {/* Right Action Button */}
              <div className="shrink-0">
                <button
                  onClick={() => toggleAdopt(act.id)}
                  className={`w-full md:w-auto px-5 py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    isAdopted
                      ? 'bg-emerald-500 text-slate-950 shadow-glow-cyan'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isAdopted ? 'Adopted in Digital Twin' : 'Adopt Intervention'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
