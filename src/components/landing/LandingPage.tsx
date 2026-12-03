import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Sparkles,
  Dna,
  Heart,
  Brain,
  Wind,
  Watch,
  CloudSun,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Layers,
  TrendingUp,
  Sliders,
  HelpCircle,
  RefreshCw,
  Zap,
  Play
} from 'lucide-react';

interface LandingPageProps {
  onBuildTwin: () => void;
  onExploreDemo: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onBuildTwin,
  onExploreDemo,
}) => {
  const [activeLoopIndex, setActiveLoopIndex] = useState(4); // Default on SIMULATE

  const productLoopSteps = [
    {
      step: 'SENSE',
      title: 'Continuous Biosensing',
      icon: Activity,
      desc: 'Collect continuous clinical, wearable, contactless, lifestyle, and environmental signals.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      step: 'FUSE',
      title: 'Multimodal Harmonization',
      icon: Layers,
      desc: 'Cross-align high-frequency vitals, venous lab panels, and deep multi-omics arrays into a synchronized state tensor.',
      color: 'from-cyan-500 to-teal-500'
    },
    {
      step: 'TWIN',
      title: 'Digital Twin Assembly',
      icon: Cpu,
      desc: 'Instantiate the personalized physiological and molecular digital twin with organ-level telemetry.',
      color: 'from-teal-500 to-emerald-500'
    },
    {
      step: 'PREDICT',
      title: 'Trajectory Forecasting',
      icon: TrendingUp,
      desc: 'Forecast health risk vectors across 30, 90, and 180-day horizons with calibrated Bayesian uncertainty intervals.',
      color: 'from-emerald-500 to-amber-500'
    },
    {
      step: 'SIMULATE',
      title: 'Counterfactual What-If',
      icon: Sliders,
      desc: 'Explore alternative biological futures. Model the systemic impact of modified sleep, exercise, and diet before taking action.',
      color: 'from-amber-500 to-rose-500'
    },
    {
      step: 'EXPLAIN',
      title: 'Attribution & XAI',
      icon: HelpCircle,
      desc: 'Unpack black-box predictions into transparent feature attributions, identifying high-leverage modifiable risk drivers.',
      color: 'from-rose-500 to-purple-500'
    },
    {
      step: 'PREVENT',
      title: 'Personalized Roadmap',
      icon: CheckCircle2,
      desc: 'Generate targeted, clinically actionable preventive interventions customized to your individual genomic and behavioral profile.',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      step: 'UPDATE',
      title: 'Adaptive Continuous Learning',
      icon: RefreshCw,
      desc: 'Incorporate new measurements daily to recalibrate the twin, validate simulated outcomes, and evolve predictions.',
      color: 'from-indigo-500 to-cyan-500'
    },
  ];

  return (
    <div className="min-h-screen bg-twin-bg text-slate-100 flex flex-col selection:bg-cyan-500/30">
      
      {/* Top Bar / Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-xl sticky top-0 z-30 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-glow-cyan">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white">
                HealthTwin <span className="text-cyan-400 font-mono text-xs px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">AI</span>
              </span>
              <p className="text-xs text-slate-400">Next-Generation Predictive Healthcare</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-400 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Research Prototype • Synthetic Data</span>
            </div>
            <button
              onClick={onExploreDemo}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 transition-all"
            >
              Explore Demo
            </button>
            <button
              onClick={onBuildTwin}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-glow-cyan transition-all flex items-center gap-1.5"
            >
              <span>Build My HealthTwin</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 px-6">
        {/* Background glow meshes */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-cyan-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none rounded-full" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-500/10 blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column: Headlines & CTA */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Adaptive Multimodal Health Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Your health. <br />
              Your digital twin. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500">
                Your possible futures.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              An adaptive AI-powered digital twin that integrates clinical, physiological, molecular, lifestyle and environmental signals to understand your current health, predict future trajectories and simulate personalized preventive interventions.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onBuildTwin}
                className="px-7 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-400 hover:opacity-95 shadow-glow-cyan transition-all flex items-center gap-2 group"
              >
                <span>Build My HealthTwin</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreDemo}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-300 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 transition-all flex items-center gap-2"
              >
                <Play className="w-4 h-4 text-cyan-400" />
                <span>Explore Demo (Aarav Kumar, 42)</span>
              </button>
            </div>

            {/* Quick stats / Highlights */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80 max-w-xl">
              <div>
                <div className="text-2xl font-bold text-white font-mono">6 Pillars</div>
                <div className="text-xs text-slate-400">Multimodal Fusion</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-cyan-400 font-mono">180 Days</div>
                <div className="text-xs text-slate-400">Counterfactual Horizon</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-400 font-mono">-30 pts</div>
                <div className="text-xs text-slate-400">Simulated Risk Delta</div>
              </div>
            </div>
          </div>

          {/* Right Column: Animated Digital Twin Silhouette & Holographic Streams */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[440px] aspect-[4/5] rounded-3xl bg-gradient-to-b from-slate-900/80 to-slate-950/90 border border-cyan-500/20 p-6 flex flex-col items-center justify-between shadow-2xl backdrop-blur-xl overflow-hidden group">
              
              {/* Hologram Grid Background */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px]" />

              {/* Top Banner inside Visual */}
              <div className="w-full flex items-center justify-between z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[11px] font-mono text-slate-300">SYNCHRONIZED TWIN</span>
                </div>
                <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                  Confidence 84%
                </span>
              </div>

              {/* Central Human Silhouette Visualizer with biological icons */}
              <div className="relative my-auto w-full flex items-center justify-center">
                {/* Glowing Aura */}
                <div className="absolute w-56 h-72 rounded-full bg-cyan-500/15 blur-2xl animate-pulse" />

                {/* Stylized Human Avatar Silhouette SVG */}
                <svg className="w-64 h-80 z-10 text-cyan-400/80 drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]" viewBox="0 0 200 320" fill="none">
                  {/* Head */}
                  <circle cx="100" cy="45" r="22" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" className="animate-pulse" />
                  {/* Brain glow point */}
                  <circle cx="100" cy="45" r="7" fill="#8B5CF6" className="animate-ping" opacity="0.75" />
                  <circle cx="100" cy="45" r="5" fill="#8B5CF6" />

                  {/* Neck */}
                  <path d="M96 68 L96 82 M104 68 L104 82" stroke="currentColor" strokeWidth="2" />

                  {/* Torso */}
                  <path d="M70 88 C70 88, 85 82, 100 82 C115 82, 130 88, 130 88 L126 170 C126 170, 114 176, 100 176 C86 176, 74 170, 74 170 Z" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />

                  {/* Heart node */}
                  <circle cx="95" cy="115" r="9" fill="#F43F5E" className="animate-ping" opacity="0.6" />
                  <circle cx="95" cy="115" r="6" fill="#F43F5E" />

                  {/* Lungs node */}
                  <circle cx="112" cy="115" r="6" fill="#06B6D4" opacity="0.8" />

                  {/* Liver / Metabolic node */}
                  <circle cx="92" cy="148" r="8" fill="#F59E0B" opacity="0.9" />

                  {/* Arms */}
                  <path d="M70 88 L48 140 L38 185" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M130 88 L152 140 L162 185" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  {/* Smartwatch sensor on wrist */}
                  <circle cx="162" cy="185" r="5" fill="#10B981" className="animate-pulse" />

                  {/* Legs */}
                  <path d="M85 174 L82 245 L80 305" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M115 174 L118 245 L120 305" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

                  {/* Vascular / Neural network lines */}
                  <path d="M100 82 L95 115 L92 148 L100 176" stroke="rgba(6,182,212,0.6)" strokeWidth="1.5" />
                  <path d="M95 115 L162 185" stroke="rgba(16,185,129,0.4)" strokeWidth="1" strokeDasharray="2 2" />
                </svg>

                {/* Orbiting Floating Badges */}
                <div className="absolute -top-2 -left-2 bg-slate-900/90 border border-purple-500/40 px-2.5 py-1 rounded-lg text-[11px] font-mono flex items-center gap-1.5 shadow-lg text-purple-300">
                  <Brain className="w-3.5 h-3.5 text-purple-400" />
                  <span>Stress 63</span>
                </div>

                <div className="absolute top-20 -right-4 bg-slate-900/90 border border-rose-500/40 px-2.5 py-1 rounded-lg text-[11px] font-mono flex items-center gap-1.5 shadow-lg text-rose-300">
                  <Heart className="w-3.5 h-3.5 text-rose-400" />
                  <span>HR 82 bpm</span>
                </div>

                <div className="absolute bottom-28 -left-4 bg-slate-900/90 border border-amber-500/40 px-2.5 py-1 rounded-lg text-[11px] font-mono flex items-center gap-1.5 shadow-lg text-amber-300">
                  <Dna className="w-3.5 h-3.5 text-amber-400" />
                  <span>HbA1c 6.1%</span>
                </div>

                <div className="absolute bottom-16 -right-2 bg-slate-900/90 border border-emerald-500/40 px-2.5 py-1 rounded-lg text-[11px] font-mono flex items-center gap-1.5 shadow-lg text-emerald-300">
                  <Watch className="w-3.5 h-3.5 text-emerald-400" />
                  <span>7,842 steps</span>
                </div>

                <div className="absolute -bottom-2 left-6 bg-slate-900/90 border border-cyan-500/40 px-2.5 py-1 rounded-lg text-[11px] font-mono flex items-center gap-1.5 shadow-lg text-cyan-300">
                  <CloudSun className="w-3.5 h-3.5 text-cyan-400" />
                  <span>AQI 178 PM2.5</span>
                </div>
              </div>

              {/* Bottom Telemetry Bar */}
              <div className="w-full bg-slate-950/70 border border-slate-800 rounded-xl p-3 z-10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase font-mono text-slate-400">Current Health Score</div>
                  <div className="text-xl font-bold text-white font-mono">78 <span className="text-xs text-emerald-400">↑ 4.2%</span></div>
                </div>
                <button
                  onClick={onExploreDemo}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/30 transition-colors"
                >
                  View Telemetry
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* The Central Loop: SENSE → FUSE → TWIN → PREDICT → SIMULATE → EXPLAIN → PREVENT → UPDATE */}
      <section className="py-16 px-6 bg-slate-950/70 border-y border-slate-800/80 relative">
        <div className="max-w-7xl mx-auto space-y-10">
          
          <div className="text-center space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              The Continuous HealthTwin Engine
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              SENSE → FUSE → TWIN → PREDICT → SIMULATE → EXPLAIN → PREVENT → UPDATE
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl mx-auto">
              A closed-loop autonomous intelligence cycle that learns from your real-time biology, models future trajectories, and validates prevention in silicon.
            </p>
          </div>

          {/* Interactive Steps Carousel / Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {productLoopSteps.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = activeLoopIndex === idx;

              return (
                <button
                  key={step.step}
                  onClick={() => setActiveLoopIndex(idx)}
                  className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                    isSelected
                      ? 'bg-slate-900 border-cyan-500 shadow-glow-cyan text-white'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-cyan-400">0{idx + 1}</span>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                  </div>
                  <div className="font-bold text-xs tracking-wide">{step.step}</div>
                  <div className="text-[11px] text-slate-400 truncate mt-0.5">{step.title}</div>

                  {isSelected && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Detailed Selected Step Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold">
                  STEP {activeLoopIndex + 1}: {productLoopSteps[activeLoopIndex].step}
                </span>
                <span className="text-lg font-bold text-white">
                  {productLoopSteps[activeLoopIndex].title}
                </span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
                {productLoopSteps[activeLoopIndex].desc}
              </p>
            </div>

            <button
              onClick={onExploreDemo}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0 flex items-center gap-2 transition-all shadow-md"
            >
              <span>See in Action</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* Signature Tagline Callout */}
      <section className="py-20 px-6 text-center space-y-6 max-w-4xl mx-auto">
        <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          "Don't just predict your health.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
            Simulate a better future.
          </span>"
        </h3>
        <p className="text-base text-slate-400">
          HealthTwin AI — A living digital model of your health.
        </p>
        <div className="pt-4">
          <button
            onClick={onBuildTwin}
            className="px-8 py-4 rounded-xl font-bold text-base text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400 hover:opacity-95 shadow-glow-cyan transition-all"
          >
            Launch Interactive Prototype
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 px-6 text-center text-xs text-slate-500 font-mono">
        <p>HealthTwin AI Prototype • Synthetic Demonstration Dataset • For research demonstration only</p>
      </footer>

    </div>
  );
};
