import React from 'react';
import {
  HelpCircle,
  ShieldCheck,
  Zap,
  TrendingUp,
  Activity,
  Sparkles,
  Info,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { XAI_CONTRIBUTIONS, TWIN_CONFIDENCE, PatientDataBundle } from '../../data/syntheticPatient';

interface ExplainableAiViewProps {
  activePatientData?: PatientDataBundle;
}

export const ExplainableAiView: React.FC<ExplainableAiViewProps> = ({ activePatientData }) => {
  const contributions = activePatientData?.xaiContributions || XAI_CONTRIBUTIONS;
  const confidence = activePatientData?.confidence ?? TWIN_CONFIDENCE;
  const patientName = activePatientData?.patient.name || 'Your';
  const primaryRisk = activePatientData?.risks[0]?.name || 'Metabolic Risk';
  const primaryRiskPercent = activePatientData?.risks[0]?.scorePercent || 62;

  // Find most influential modifiable factor
  const modifiable = contributions.filter(c => c.isModifiable);
  const topModifiable = modifiable.sort((a, b) => Math.abs(b.contributionPercent) - Math.abs(a.contributionPercent))[0];

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
              EXPLAINABLE AI (XAI) • SHAPLEY ATTRIBUTION
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Interpretable Model Diagnostics
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Why is my risk changing?
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Transparent decomposition of biometric and multi-omics weights driving {patientName}’s current risk trajectory.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 self-start sm:self-auto">
          <span>Model Confidence:</span>
          <span className="text-cyan-400 font-bold">{confidence}%</span>
        </div>
      </div>

      {/* Key Insights Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-cyan-500/30 space-y-2">
          <div className="text-xs font-mono uppercase text-cyan-400 font-bold flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Most Influential Modifiable Factor</span>
          </div>
          <div className="text-2xl font-extrabold text-white">
            {topModifiable?.featureName || 'Physical Activity & Sleep Regularity'}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Accounting for {topModifiable ? Math.abs(topModifiable.contributionPercent) : 18}% attribution in the digital twin state. Targeted behavioral interventions in this axis provide the greatest modeled risk mitigation.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="text-xs font-mono uppercase text-slate-400 font-bold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Calibration & Interpretability Standard</span>
          </div>
          <div className="text-2xl font-extrabold text-white">
            TreeSHAP Feature Attributions
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Feature weights satisfy local accuracy and consistency axioms. Each bar represents how much that specific biometric shifted your metabolic trajectory above or below population baseline.
          </p>
        </div>

      </div>

      {/* Horizontal Feature Contribution Waterfall Chart */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            Feature Attribution for {primaryRisk} ({primaryRiskPercent}%)
          </h2>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-500" />
              Risk Increasing
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500" />
              Protective Buffer
            </span>
          </div>
        </div>

        {/* Feature Contribution Bars */}
        <div className="space-y-4">
          {contributions.map((feat, idx) => {
            const isPositive = feat.contributionPercent > 0;
            const absPercent = Math.abs(feat.contributionPercent);

            return (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-200">{feat.featureName}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.2 rounded ${
                      feat.isModifiable 
                        ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20' 
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {feat.isModifiable ? 'Modifiable' : 'Non-Modifiable'}
                    </span>
                  </div>
                  <span className={`font-mono font-bold ${isPositive ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {isPositive ? `+${feat.contributionPercent}%` : `${feat.contributionPercent}%`}
                  </span>
                </div>

                {/* Bar */}
                <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800 flex">
                  {isPositive ? (
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"
                      style={{ width: `${Math.min(100, (absPercent / 28) * 100)}%` }}
                    />
                  ) : (
                    <div
                      className="h-full bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full"
                      style={{ width: `${Math.min(100, (absPercent / 28) * 100)}%` }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Attribution algorithm: KernelSHAP (N=10,000 background samples)</span>
          <span className="text-cyan-400">Model Confidence: {confidence}%</span>
        </div>

      </div>

    </div>
  );
};
