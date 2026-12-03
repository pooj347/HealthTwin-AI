import React, { useState } from 'react';
import {
  Stethoscope,
  FileText,
  Activity,
  AlertCircle,
  TrendingUp,
  Download,
  ShieldCheck,
  Dna,
  Watch,
  CloudSun,
  Sliders,
  CheckCircle2,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { DEMO_PATIENT, INITIAL_HEALTH_SCORE, TWIN_CONFIDENCE, HEALTH_DOMAINS, HEALTH_RISKS, PatientDataBundle } from '../../data/syntheticPatient';
import { ClinicalReportModal } from './ClinicalReportModal';

interface ClinicalIntelligenceViewProps {
  onNavigateToSimulator: () => void;
  activePatientData?: PatientDataBundle;
}

export const ClinicalIntelligenceView: React.FC<ClinicalIntelligenceViewProps> = ({
  onNavigateToSimulator,
  activePatientData
}) => {
  const [showReportModal, setShowReportModal] = useState(false);

  const patient = activePatientData?.patient || DEMO_PATIENT;
  const risks = activePatientData?.risks || HEALTH_RISKS;

  const getInitials = (name?: string) => {
    if (!name) return 'PT';
    const parts = name.split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`;
    return name.slice(0, 2).toUpperCase();
  };

  const heartOrgan = activePatientData?.organs.find(o => o.id === 'heart');
  const bpMetric = heartOrgan?.primaryMetrics.find(m => m.label.includes('BP'))?.value || '124 / 82 mmHg';
  const liverOrgan = activePatientData?.organs.find(o => o.id === 'liver');
  const glucoseMetric = liverOrgan?.primaryMetrics.find(m => m.label.includes('Glucose'))?.value || '98 mg/dL';
  const hba1cMetric = liverOrgan?.primaryMetrics.find(m => m.label.includes('HbA1c'))?.value || '5.4%';

  // Dynamic high density lab panel table data
  const labPanels = [
    { analyte: 'Fasting Plasma Glucose', val: glucoseMetric, ref: '70 - 99 mg/dL', flag: parseInt(glucoseMetric) > 100 ? 'High' : 'Normal', date: '2026-08-20' },
    { analyte: 'Hemoglobin A1c (HbA1c)', val: hba1cMetric, ref: '< 5.7%', flag: parseFloat(hba1cMetric) >= 5.7 ? 'Prediabetes' : 'Normal', date: '2026-08-20' },
    { analyte: 'Total Serum Cholesterol', val: '198 mg/dL', ref: '< 200 mg/dL', flag: 'Normal', date: '2026-08-20' },
    { analyte: 'Serum Triglycerides', val: '142 mg/dL', ref: '< 150 mg/dL', flag: 'Normal', date: '2026-08-20' },
    { analyte: 'High-Sensitivity CRP (hs-CRP)', val: '1.6 mg/L', ref: '< 1.0 mg/L', flag: 'Moderate Risk', date: '2026-08-20' },
    { analyte: 'Estimated GFR (CKD-EPI)', val: '96 mL/min', ref: '> 90 mL/min', flag: 'Normal', date: '2026-08-20' },
    { analyte: 'Serum ALT / SGPT', val: '28 U/L', ref: '< 45 U/L', flag: 'Normal', date: '2026-08-20' },
    { analyte: 'Fasting Insulin', val: '11.4 µIU/mL', ref: '< 10.0 µIU/mL', flag: 'Borderline', date: '2026-08-20' },
  ];

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-mono font-bold">
              PHYSICIAN & RESEARCHER INTERFACE
            </span>
            <span className="text-xs text-slate-400 font-mono">
              EHR Integration (FHIR R4 Compliant)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Clinical Intelligence View
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            High-density multimodal telemetry, longitudinal lab trends, and Bayesian counterfactual estimates for {patient.name}.
          </p>
        </div>

        {/* Generate Health Summary Button */}
        <button
          onClick={() => setShowReportModal(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-semibold text-xs flex items-center gap-2 shadow-glow-purple transition-all self-start sm:self-auto"
        >
          <FileText className="w-4 h-4" />
          <span>Generate Health Summary</span>
        </button>
      </div>

      {/* Patient Dossier Strip */}
      <div className="glass-panel p-5 rounded-3xl border border-purple-500/30 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 flex items-center justify-center font-bold">
            {getInitials(patient.name)}
          </div>
          <div>
            <div className="font-bold text-white text-sm">{patient.name}</div>
            <div className="text-slate-400">MRN: {patient.id} • DOB: Estimated ({patient.age}Y {patient.gender})</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-slate-300">
          <div>
            <span className="text-slate-500 block">BMI:</span>
            <span>{patient.bmi} kg/m²</span>
          </div>
          <div className="h-6 w-px bg-slate-800 hidden sm:block" />
          <div>
            <span className="text-slate-500 block">Blood Pressure:</span>
            <span className="text-amber-400 font-bold">{bpMetric}</span>
          </div>
          <div className="h-6 w-px bg-slate-800 hidden sm:block" />
          <div>
            <span className="text-slate-500 block">Condition Vector:</span>
            <span className="text-purple-300 truncate max-w-[220px]">{patient.primaryCondition}</span>
          </div>
        </div>
      </div>

      {/* Primary Clinical Grid: Lab Panels + Risk Trajectories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Longitudinal Laboratory Trends */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-purple-400" />
              <h2 className="font-bold text-white text-base">Venous Chemistry & Biomarkers</h2>
            </div>
            <span className="text-xs font-mono text-slate-400">Status: Verified Tensor</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono">
                  <th className="pb-2.5 font-medium">Biochemical Analyte</th>
                  <th className="pb-2.5 font-medium">Result</th>
                  <th className="pb-2.5 font-medium hidden sm:table-cell">Reference</th>
                  <th className="pb-2.5 font-medium">Clinical Flag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {labPanels.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-2.5 font-sans font-medium text-slate-200">{row.analyte}</td>
                    <td className="py-2.5 text-white font-bold">{row.val}</td>
                    <td className="py-2.5 text-slate-400 hidden sm:table-cell">{row.ref}</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.flag === 'Normal'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : row.flag === 'Moderate Risk' || row.flag === 'Borderline'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-rose-500/20 text-rose-400'
                      }`}>
                        {row.flag}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-800">
            <span>Automated cross-check with continuous biometric sensors correlates at r=0.91</span>
            <button onClick={() => setShowReportModal(true)} className="text-purple-400 hover:text-purple-300 font-mono flex items-center gap-1">
              <span>Export Full Panel</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right Column: Predictive Clinical Risk Vector Trajectories */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-white text-base">Model Predictive Trajectories</h2>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                180-Day Horizon
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Bayesian multi-task hazard ratios without preventive intervention.
            </p>
          </div>

          <div className="space-y-3">
            {risks.slice(0, 4).map((r) => (
              <div key={r.id} className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-200 font-semibold">{r.name}</span>
                  <span className="font-mono text-rose-400 font-bold">{r.trajectory.days180}% (180d)</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rose-500 rounded-full"
                    style={{ width: `${Math.min(100, r.trajectory.days180)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>Today: {r.scorePercent}%</span>
                  <span>Trend: {r.deltaPercent > 0 ? `+${r.deltaPercent}%` : `${r.deltaPercent}%`}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Action to launch simulation */}
          <button
            onClick={onNavigateToSimulator}
            className="w-full py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-500/30 flex items-center justify-center gap-2 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open Clinical Counterfactual Simulator</span>
          </button>
        </div>

      </div>

      {/* Modal Report */}
      {showReportModal && (
        <ClinicalReportModal onClose={() => setShowReportModal(false)} activePatientData={activePatientData} />
      )}

    </div>
  );
};
