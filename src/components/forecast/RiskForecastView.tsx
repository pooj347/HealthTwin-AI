import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  AlertTriangle,
  Sparkles,
  HelpCircle,
  ShieldAlert,
  ArrowRight,
  Info,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { HEALTH_RISKS, PatientDataBundle } from '../../data/syntheticPatient';
import { HealthRiskItem } from '../../types/healthTwin';

interface RiskForecastViewProps {
  onNavigateToXai: () => void;
  onNavigateToSimulator: () => void;
  activePatientData?: PatientDataBundle;
}

export const RiskForecastView: React.FC<RiskForecastViewProps> = ({
  onNavigateToXai,
  onNavigateToSimulator,
  activePatientData
}) => {
  const currentRisks = activePatientData?.risks || HEALTH_RISKS;
  const [selectedRisk, setSelectedRisk] = useState<HealthRiskItem>(currentRisks[0]);
  const [activeHorizon, setActiveHorizon] = useState<'all' | '30' | '90' | '180'>('all');

  useEffect(() => {
    if (activePatientData?.risks?.length) {
      setSelectedRisk(activePatientData.risks[0]);
    }
  }, [activePatientData?.patient.id]);

  const getStatusColor = (score: number) => {
    if (score >= 65) return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    if (score >= 45) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
  };

  // Trajectory curve SVG renderer with shaded confidence area
  const renderTrajectoryChart = (risk: HealthRiskItem) => {
    const width = 580;
    const height = 220;

    const points = [
      { label: 'Today', val: risk.trajectory.today, lower: risk.trajectory.today - 3, upper: risk.trajectory.today + 3, x: 50 },
      { label: '30 Days', val: risk.trajectory.days30, lower: risk.trajectory.days30 - 5, upper: risk.trajectory.days30 + 6, x: 210 },
      { label: '90 Days', val: risk.trajectory.days90, lower: risk.trajectory.days90 - 7, upper: risk.trajectory.days90 + 8, x: 370 },
      { label: '180 Days', val: risk.trajectory.days180, lower: risk.trajectory.lowerBound180, upper: risk.trajectory.upperBound180, x: 530 },
    ];

    // Coordinate mapping (scale 0 - 100%)
    const getY = (val: number) => height - 30 - (val / 100) * (height - 60);

    const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${getY(p.val)}`).join(' ');
    
    // Confidence envelope area (upper forward, lower backward)
    const upperPoints = points.map(p => `${p.x} ${getY(p.upper)}`).join(' L ');
    const lowerPoints = [...points].reverse().map(p => `${p.x} ${getY(p.lower)}`).join(' L ');
    const envelopePath = `M ${upperPoints} L ${lowerPoints} Z`;

    return (
      <svg className="w-full h-56 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        {/* Horizontal reference gridlines */}
        <line x1="30" y1={getY(80)} x2={width} y2={getY(80)} stroke="#1E293B" strokeDasharray="3 3" />
        <line x1="30" y1={getY(60)} x2={width} y2={getY(60)} stroke="#1E293B" strokeDasharray="3 3" />
        <line x1="30" y1={getY(40)} x2={width} y2={getY(40)} stroke="#1E293B" strokeDasharray="3 3" />
        
        <text x="5" y={getY(80) + 4} fill="#64748B" fontSize="10" fontFamily="monospace">80%</text>
        <text x="5" y={getY(60) + 4} fill="#64748B" fontSize="10" fontFamily="monospace">60%</text>
        <text x="5" y={getY(40) + 4} fill="#64748B" fontSize="10" fontFamily="monospace">40%</text>

        {/* Shaded 95% Bayesian Uncertainty Region */}
        <path d={envelopePath} fill="rgba(244,63,94,0.12)" />

        {/* Median Forecast Trajectory Curve */}
        <path
          d={linePath}
          fill="none"
          stroke="#F43F5E"
          strokeWidth="3"
          strokeLinecap="round"
          className="drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]"
        />

        {/* Data Markers */}
        {points.map((p, idx) => {
          const y = getY(p.val);
          return (
            <g key={idx}>
              <line x1={p.x} y1={y} x2={p.x} y2={height - 18} stroke="rgba(255,255,255,0.06)" strokeDasharray="2 2" />
              <circle cx={p.x} cy={y} r="6" fill="#0F172A" stroke="#F43F5E" strokeWidth="2.5" />
              <circle cx={p.x} cy={y} r="2.5" fill="#FFFFFF" />

              {/* Value pill */}
              <text x={p.x} y={y - 12} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="monospace">
                {p.val}%
              </text>

              {/* X Axis label */}
              <text x={p.x} y={height - 2} textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 text-xs font-mono font-bold">
              PREDICTIVE HEALTH INTELLIGENCE
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Autoregressive Multi-Task Risk Forecaster
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Health Risk Vectors & Trajectories
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Calibrated probabilistic time-series projections modeling phenotypic drift across 30, 90, and 180-day horizons.
          </p>
        </div>

        <button
          onClick={onNavigateToSimulator}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold flex items-center gap-2 shadow-glow-cyan transition-all self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>Simulate Counterfactual Interventions</span>
        </button>
      </div>

      {/* Medical Safety Disclaimer Banner (Prompt Section 16 & 37) */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>
            <strong>Safety Principle:</strong> Forecasts represent model-based statistical estimates and are not medical diagnoses. Prediction ≠ Diagnosis.
          </span>
        </div>
        <button
          onClick={onNavigateToXai}
          className="text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1 shrink-0 ml-3"
        >
          <span>Feature Attribution (XAI)</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Risk Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {currentRisks.map((risk) => {
          const isSelected = selectedRisk.id === risk.id;
          const statusStyle = getStatusColor(risk.scorePercent);

          return (
            <div
              key={risk.id}
              onClick={() => setSelectedRisk(risk)}
              className={`p-5 rounded-3xl border cursor-pointer transition-all duration-200 flex flex-col justify-between space-y-4 ${
                isSelected
                  ? 'bg-slate-900 border-rose-500 shadow-glow-rose'
                  : 'glass-panel border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 truncate">{risk.name.split(' ')[0]}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusStyle}`}>
                    {risk.scorePercent}%
                  </span>
                </div>
                <h3 className="font-bold text-white text-sm mt-1 line-clamp-1">{risk.name}</h3>
              </div>

              {/* Progress bar */}
              <div className="space-y-1.5">
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      risk.scorePercent >= 65 ? 'bg-rose-500' : risk.scorePercent >= 45 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${risk.scorePercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="text-rose-400">↑ +{risk.deltaPercent}% trend</span>
                  <span>Conf: {risk.confidencePercent}%</span>
                </div>
              </div>

              <div className="text-[11px] text-cyan-400 font-mono pt-2 border-t border-slate-800/80 flex items-center justify-between">
                <span>View Curve</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Section 16: Interactive Future Health Trajectory Graph */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-rose-400">
              Time-Series Projection Engine
            </div>
            <h2 className="text-2xl font-bold text-white mt-0.5 flex items-center gap-2">
              <span>{selectedRisk.name} Trajectory</span>
              <span className="text-xs font-mono text-slate-400 font-normal">
                (Today ➔ 180 Days)
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onNavigateToXai}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-all"
            >
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
              <span>Why is this increasing?</span>
            </button>
          </div>
        </div>

        {/* Trajectory Curve Container */}
        <div className="p-4 sm:p-6 rounded-2xl bg-slate-950/70 border border-slate-800/90">
          {renderTrajectoryChart(selectedRisk)}
        </div>

        {/* Shaded Uncertainty Explanation & Key Contributors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs font-mono uppercase text-slate-400 font-bold block">
              Confidence Band & Epistemic Uncertainty
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              The shaded red envelope represents the 95% Bayesian credible interval (lower: {selectedRisk.trajectory.lowerBound180}%, upper: {selectedRisk.trajectory.upperBound180}% at 180 days). Model confidence remains high at {selectedRisk.confidencePercent}%.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs font-mono uppercase text-slate-400 font-bold block">
              Primary Upward Drivers
            </span>
            <ul className="space-y-1 text-xs text-slate-300">
              {selectedRisk.primaryContributors.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
};
