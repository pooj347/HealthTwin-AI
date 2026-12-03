import React, { useState } from 'react';
import {
  Stethoscope,
  Watch,
  Camera,
  Utensils,
  CloudSun,
  Dna,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  RefreshCw,
  UploadCloud,
  X
} from 'lucide-react';
import { MULTIMODAL_PILLARS, TWIN_CONFIDENCE } from '../../data/syntheticPatient';
import { MultimodalPillar } from '../../types/healthTwin';

export const MultimodalDataCenter: React.FC = () => {
  const [pillars, setPillars] = useState<MultimodalPillar[]>(MULTIMODAL_PILLARS);
  const [confidence, setConfidence] = useState(TWIN_CONFIDENCE);
  const [showImproveModal, setShowImproveModal] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [hasImproved, setHasImproved] = useState(false);

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope': return Stethoscope;
      case 'Watch': return Watch;
      case 'Camera': return Camera;
      case 'Utensils': return Utensils;
      case 'CloudSun': return CloudSun;
      case 'Dna': return Dna;
      default: return Stethoscope;
    }
  };

  const handleSimulateSync = () => {
    setIsImproving(true);
    setTimeout(() => {
      setPillars(prev =>
        prev.map(p => {
          if (p.id === 'omics') return { ...p, completeness: 88, confidence: 90, lastUpdated: 'Just now' };
          if (p.id === 'lifestyle') return { ...p, completeness: 92, confidence: 92, lastUpdated: 'Just now' };
          return p;
        })
      );
      setConfidence(92);
      setIsImproving(false);
      setHasImproved(true);
      setShowImproveModal(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
              MULTIMODAL SYNTHESIS ENGINE
            </span>
            <span className="text-xs text-slate-400 font-mono">
              6 Independent Data Ingestion Pillars
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Multimodal Health Data Center
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Synchronizing clinical, physiological, behavioral, environmental, and molecular signals into the HealthTwin state tensor.
          </p>
        </div>

        <button
          onClick={() => setShowImproveModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold flex items-center gap-2 shadow-glow-cyan transition-all self-start sm:self-auto"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Improve Confidence ({confidence}%)</span>
        </button>
      </div>

      {/* Data Quality & Twin Confidence Section (Section 9) */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 space-y-6">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              Data Quality Engine
            </div>
            <h2 className="text-2xl font-extrabold text-white mt-0.5 flex items-center gap-3">
              Twin Confidence: <span className="font-mono text-cyan-300">{confidence}%</span>
              {hasImproved && (
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold">
                  +8% BOOSTED VIA SYNC
                </span>
              )}
            </h2>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 max-w-md">
            <strong className="text-cyan-300 font-medium">Quality Awareness:</strong>{' '}
            {confidence < 90
              ? 'Prediction confidence is slightly reduced because recent molecular and lifestyle information is incomplete.'
              : 'High confidence state verified. Molecular and lifestyle streams have been augmented with fresh telemetry.'}
          </div>
        </div>

        {/* Quality Bar Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {pillars.map((pillar) => (
            <div key={pillar.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium truncate">{pillar.name.split(' ')[0]}</span>
                <span className="font-mono font-bold text-cyan-400">{pillar.confidence}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-400 rounded-full transition-all duration-700"
                  style={{ width: `${pillar.confidence}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-500 font-mono flex items-center justify-between">
                <span>Updated:</span>
                <span className="truncate ml-1 text-slate-400">{pillar.lastUpdated}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 6 Multimodal Pillar Cards (Section 8) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pillars.map((pillar) => {
          const Icon = getPillarIcon(pillar.icon);

          return (
            <div
              key={pillar.id}
              className="glass-panel p-6 rounded-3xl border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-200 flex flex-col justify-between space-y-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">{pillar.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5 text-xs font-mono text-slate-400">
                      <span className="text-emerald-400">● {pillar.status.toUpperCase()}</span>
                      <span>•</span>
                      <span>{pillar.lastUpdated}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] uppercase font-mono text-slate-400">Confidence</div>
                  <span className="text-lg font-bold font-mono text-cyan-300">{pillar.confidence}%</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-400 leading-relaxed">
                {pillar.description}
              </p>

              {/* Sample Metrics Chips */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Active Features
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {pillar.sampleMetrics.map((metric, idx) => (
                    <div key={idx} className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/90 text-xs">
                      <span className="text-slate-400 block text-[10px] truncate">{metric.name}</span>
                      <span className="font-mono font-semibold text-slate-100 truncate block mt-0.5">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Completeness bar */}
              <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Completeness: {pillar.completeness}%</span>
                <span className="text-cyan-400 flex items-center gap-1">
                  Active <CheckCircle2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Improve Confidence Simulated Modal */}
      {showImproveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-cyan-500/30 p-6 space-y-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">Improve Twin Confidence</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Simulate syncing fresh molecular assays and 7-day nutritional logs to elevate model certainty.
                </p>
              </div>
              <button onClick={() => setShowImproveModal(false)} className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span>Updated Fasting Serum Metabolomics</span>
                <span className="text-cyan-400 font-mono">+6% Confidence</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span>Complete 7-Day Macronutrient Diary</span>
                <span className="text-cyan-400 font-mono">+4% Confidence</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span>Recalibrated Sleep Epoch Staging</span>
                <span className="text-cyan-400 font-mono">+2% Confidence</span>
              </div>
            </div>

            <button
              onClick={handleSimulateSync}
              disabled={isImproving}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-glow-cyan"
            >
              {isImproving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Harmonizing Multimodal Tensor...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Execute Simulated Ingestion (➔ 92%)</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
