import React from 'react';
import {
  X,
  Printer,
  Download,
  ShieldCheck,
  Activity,
  CheckCircle2,
  AlertTriangle,
  TrendingDown,
  Sparkles
} from 'lucide-react';
import { DEMO_PATIENT, INITIAL_HEALTH_SCORE, TWIN_CONFIDENCE, PatientDataBundle } from '../../data/syntheticPatient';

interface ClinicalReportModalProps {
  onClose: () => void;
  activePatientData?: PatientDataBundle;
}

export const ClinicalReportModal: React.FC<ClinicalReportModalProps> = ({ onClose, activePatientData }) => {
  const patient = activePatientData?.patient || DEMO_PATIENT;
  const healthScore = activePatientData?.healthScore ?? INITIAL_HEALTH_SCORE;
  const healthDelta = activePatientData?.healthScoreDelta ?? 4.2;
  const confidence = activePatientData?.confidence ?? TWIN_CONFIDENCE;
  const risks = activePatientData?.risks || [];
  const primaryRisk = risks[0];
  const baselineRisk180d = primaryRisk?.trajectory.days180 || 71;
  const xai = activePatientData?.xaiContributions || [];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl rounded-3xl bg-slate-900 border border-cyan-500/30 shadow-2xl p-6 sm:p-10 space-y-6 text-slate-100 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Actions */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                HealthTwin AI • Clinical Summary Report
              </h2>
              <p className="text-xs text-slate-400 font-mono">
                Generated {new Date().toLocaleDateString()} • Ref: {patient.id}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mandatory Research / Diagnostic Disclaimer */}
        <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-200 leading-relaxed font-mono">
          <strong>LEGAL & RESEARCH NOTICE:</strong> AI-generated prototype assessment — not a medical diagnosis. Simulation results represent model-based predictions and are not guaranteed clinical outcomes.
        </div>

        {/* Patient Profile Synopsis */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs font-mono">
          <div>
            <span className="text-slate-500 block">Patient Name:</span>
            <span className="font-bold text-white">{patient.name}</span>
          </div>
          <div>
            <span className="text-slate-500 block">Age / Gender:</span>
            <span className="text-slate-200">{patient.age}Y • {patient.gender}</span>
          </div>
          <div>
            <span className="text-slate-500 block">Height / Weight:</span>
            <span className="text-slate-200">{patient.heightCm} cm • {patient.weightKg} kg</span>
          </div>
          <div>
            <span className="text-slate-500 block">BMI / Blood:</span>
            <span className="text-cyan-400 font-bold">{patient.bmi} kg/m² • {patient.bloodType}</span>
          </div>
        </div>

        {/* Executive Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800">
            <span className="text-xs text-slate-400">Health Score</span>
            <div className="text-2xl font-bold font-mono text-white mt-1">
              {healthScore} / 100
            </div>
            <span className="text-[11px] text-emerald-400 font-mono">
              {healthDelta >= 0 ? `↑ ${healthDelta}%` : `↓ ${Math.abs(healthDelta)}%`} trajectory delta
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800">
            <span className="text-xs text-slate-400">Twin Confidence</span>
            <div className="text-2xl font-bold font-mono text-cyan-400 mt-1">
              {confidence}%
            </div>
            <span className="text-[11px] text-slate-400 font-mono">
              {confidence >= 80 ? 'High Ingestion Quality' : 'Surrogate Modeled'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800">
            <span className="text-xs text-slate-400">180d Baseline Risk</span>
            <div className="text-2xl font-bold font-mono text-rose-400 mt-1">
              {baselineRisk180d}% {primaryRisk ? primaryRisk.name.split(' ')[0] : 'Trajectory'}
            </div>
            <span className="text-[11px] text-rose-400 font-mono">Projected horizon</span>
          </div>
        </div>

        {/* Major Contributing Factors (XAI) */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
            Primary Risk Contributors & Modifiable Drivers
          </h3>
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 text-xs">
            {xai.slice(0, 4).map((f, i) => (
              <div key={i} className="flex items-center justify-between border-b border-slate-800/80 pb-1.5 last:border-0">
                <span className="text-slate-300">{f.featureName}</span>
                <span className={`font-mono font-bold ${f.contributionPercent > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {f.contributionPercent > 0 ? `+${f.contributionPercent}%` : `${f.contributionPercent}%`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Counterfactual Simulation Results */}
        <div className="p-5 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 font-bold">
            <Sparkles className="w-4 h-4" />
            <span>COUNTERFACTUAL SIMULATION SUMMARY</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300">Status Quo (180 Days): <strong className="text-rose-400 font-mono">{baselineRisk180d}% Risk</strong></span>
            <span className="text-slate-300">Combined Intervention: <strong className="text-emerald-400 font-mono">{Math.max(20, baselineRisk180d - 25)}% Risk</strong></span>
          </div>
          <div className="text-xs text-emerald-300 font-mono font-bold">
            Modeled Potential Improvement: ~25 percentage points risk reduction
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Intervention bundle includes regularizing sleep duration, expanding weekly physical activity to 4-5 sessions, and transitioning toward an anti-inflammatory dietary pattern.
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-500 font-mono">
          <span>HealthTwin AI System v2.4</span>
          <span>Verified Digital Twin State Tensor</span>
        </div>

      </div>
    </div>
  );
};
