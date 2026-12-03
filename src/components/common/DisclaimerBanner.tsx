import React, { useState } from 'react';
import { ShieldCheck, X, Info } from 'lucide-react';
import { PatientProfile } from '../../types/healthTwin';

interface DisclaimerBannerProps {
  activePatient?: PatientProfile;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ activePatient }) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) {
    return (
      <button 
        onClick={() => setIsDismissed(false)}
        className="fixed bottom-4 left-4 z-40 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-xs text-slate-300 hover:text-cyan-300 hover:border-cyan-500/50 flex items-center gap-1.5 shadow-lg backdrop-blur-md transition-all"
        title="Show Research & Synthetic Data Notice"
      >
        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
        <span>AI-Generated Assessment Notice</span>
      </button>
    );
  }

  const patientLabel = activePatient
    ? `${activePatient.name} (${activePatient.age}Y) ${activePatient.isSynthetic ? 'Synthetic Digital Twin' : 'Custom Digital Twin'}`
    : 'Patient Aarav Kumar (42M) Synthetic Digital Twin';

  return (
    <div className="bg-slate-900/95 border-b border-cyan-500/20 text-xs text-slate-300 px-4 py-2 relative z-30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 flex-1 min-w-[280px]">
          <div className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-medium font-mono text-[11px] tracking-wide flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-cyan-400" />
            {activePatient?.isSynthetic === false ? 'DYNAMIC CUSTOM TWIN' : 'SYNTHETIC DEMONSTRATION DATA'}
          </div>
          <span className="text-slate-400 hidden sm:inline">•</span>
          <span className="text-slate-300 font-normal leading-relaxed">
            <strong className="text-slate-100 font-medium">Research Notice:</strong>{' '}
            <span className="text-cyan-300 font-medium">AI-generated prototype assessment — not a medical diagnosis.</span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-slate-400 text-[11px]">
          <span className="hidden md:flex items-center gap-1 text-slate-400">
            <Info className="w-3 h-3 text-slate-400" />
            {patientLabel}
          </span>
          <button 
            onClick={() => setIsDismissed(true)}
            className="text-slate-400 hover:text-slate-200 p-1 rounded hover:bg-slate-800 transition-colors"
            aria-label="Dismiss disclaimer banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
