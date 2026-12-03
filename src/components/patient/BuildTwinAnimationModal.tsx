import React, { useEffect, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Cpu,
  Dna,
  Heart,
  Brain,
  Sparkles,
  Layers,
  Zap,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

interface BuildTwinAnimationModalProps {
  isOpen: boolean;
  patientName: string;
  onComplete: () => void;
}

const PHASES = [
  {
    id: 1,
    title: 'Validating Input Data',
    subtitle: 'Checking physiological boundaries, BMI validity & demographic baselines',
    icon: ShieldCheck,
    tag: 'VALIDATION'
  },
  {
    id: 2,
    title: 'Processing Multimodal Signals',
    subtitle: 'Normalizing circadian rhythms, hemodynamic vitals & lifestyle vectors',
    icon: Activity,
    tag: 'SIGNAL_PROCESSING'
  },
  {
    id: 3,
    title: 'Multimodal Fusion',
    subtitle: 'Synthesizing clinical, wearable biosensor & environmental data streams',
    icon: Layers,
    tag: 'FUSION_ENGINE'
  },
  {
    id: 4,
    title: 'Building Digital Twin Topology',
    subtitle: 'Instantiating organ node state vectors & autonomic system coupling',
    icon: Dna,
    tag: 'TWIN_SYNTHESIS'
  },
  {
    id: 5,
    title: 'Predicting Risk Trajectories',
    subtitle: 'Executing Bayesian forecasting models across 30d, 90d & 180d horizons',
    icon: TrendingUp,
    tag: 'RISK_PROJECTION'
  },
  {
    id: 6,
    title: 'Generating Explainable Insights',
    subtitle: 'Computing SHAP attribution weights & personalized prevention roadmap',
    icon: Sparkles,
    tag: 'XAI_SYNTHESIS'
  }
];

export const BuildTwinAnimationModal: React.FC<BuildTwinAnimationModalProps> = ({
  isOpen,
  patientName,
  onComplete
}) => {
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(12);

  useEffect(() => {
    if (!isOpen) {
      setCurrentPhaseIndex(0);
      setProgressPercent(12);
      return;
    }

    // Step through the 6 phases sequentially
    const stepDuration = 520; // ms per phase
    const timer = setInterval(() => {
      setCurrentPhaseIndex((prev) => {
        const next = prev + 1;
        if (next < PHASES.length) {
          setProgressPercent(Math.round(((next + 1) / PHASES.length) * 100));
          return next;
        } else {
          clearInterval(timer);
          // Allow the final step checkmark to show briefly before completing
          setTimeout(() => {
            onComplete();
          }, 600);
          return prev;
        }
      });
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const currentPhase = PHASES[currentPhaseIndex] || PHASES[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="w-full max-w-xl rounded-3xl bg-slate-900/95 border border-cyan-500/40 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100 relative overflow-hidden">
        
        {/* Ambient Top Light Beam Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-cyan-500/20 to-transparent blur-2xl pointer-events-none" />

        {/* Header Tag */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[11px] font-mono font-bold tracking-wider">
              MULTIMODAL DIGITAL TWIN SYNTHESIS
            </span>
          </div>
          <span className="text-xs font-mono text-cyan-400 font-bold">
            {progressPercent}% Complete
          </span>
        </div>

        {/* Central Graphic: Animated Pulse Radar / Bio-Topology */}
        <div className="flex flex-col items-center justify-center py-4 relative z-10">
          <div className="relative w-32 h-32 flex items-center justify-center">
            {/* Outer Rotating Scan Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin duration-1000" />
            {/* Middle Pulse Ring */}
            <div className="absolute inset-2 rounded-full border border-blue-500/20 animate-ping duration-1000" />
            {/* Inner Hologram Core */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-600/30 to-indigo-600/30 border border-cyan-400/50 flex flex-col items-center justify-center text-cyan-300 shadow-glow-cyan">
              <Cpu className="w-8 h-8 animate-pulse text-cyan-400" />
            </div>

            {/* Orbiting Mini Organ System Badges */}
            <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-slate-900 border border-rose-500/50 flex items-center justify-center shadow">
              <Heart className="w-3.5 h-3.5 text-rose-400" />
            </div>
            <div className="absolute -bottom-1 -left-1 w-7 h-7 rounded-full bg-slate-900 border border-purple-500/50 flex items-center justify-center shadow">
              <Brain className="w-3.5 h-3.5 text-purple-400" />
            </div>
          </div>

          <div className="mt-4 text-center space-y-1">
            <h3 className="text-xl font-bold text-white tracking-tight">
              Building HealthTwin for <span className="text-cyan-400">{patientName || 'Judge'}</span>
            </h3>
            <p className="text-xs font-mono text-slate-400">
              Transforming self-reported metrics & clinical streams into digital twin state
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5 relative z-10">
          <div className="w-full h-2.5 rounded-full bg-slate-800/80 overflow-hidden p-0.5 border border-slate-700/50">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-400 transition-all duration-300 shadow-glow-cyan"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Sequence List with 6 Steps */}
        <div className="space-y-2 relative z-10 bg-slate-950/60 rounded-2xl p-4 border border-slate-800/80">
          {PHASES.map((phase, idx) => {
            const isCompleted = idx < currentPhaseIndex;
            const isCurrent = idx === currentPhaseIndex;
            const Icon = phase.icon;

            return (
              <div
                key={phase.id}
                className={`flex items-center justify-between p-2 rounded-xl text-xs transition-all duration-200 ${
                  isCurrent
                    ? 'bg-cyan-500/10 border border-cyan-500/40 text-cyan-200 font-medium scale-[1.01]'
                    : isCompleted
                    ? 'text-slate-400 opacity-80'
                    : 'text-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                      isCompleted
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : isCurrent
                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 animate-pulse'
                        : 'bg-slate-800/50 text-slate-600'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Icon className="w-3.5 h-3.5" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className={isCurrent ? 'font-bold text-white' : ''}>
                        {phase.title}
                      </span>
                    </div>
                    {isCurrent && (
                      <p className="text-[11px] text-cyan-300/80 font-mono mt-0.5">
                        {phase.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="shrink-0">
                  {isCompleted && (
                    <span className="text-[10px] font-mono text-emerald-400 uppercase font-semibold">Done</span>
                  )}
                  {isCurrent && (
                    <span className="text-[10px] font-mono text-cyan-400 uppercase animate-pulse font-bold">Processing...</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Scientific Disclaimer Footer */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono relative z-10">
          <div className="flex items-center gap-1.5 text-cyan-400">
            <Zap className="w-3.5 h-3.5" />
            <span>AI-generated prototype assessment — not a medical diagnosis.</span>
          </div>
        </div>

      </div>
    </div>
  );
};
