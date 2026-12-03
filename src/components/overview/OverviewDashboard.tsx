import React, { useState, useEffect } from 'react';
import {
  Heart,
  Dna,
  Wind,
  Moon,
  Brain,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Sparkles,
  ShieldCheck,
  Zap,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Users
} from 'lucide-react';
import {
  PatientDataBundle,
  SYNTHETIC_PATIENTS
} from '../../data/syntheticPatient';

interface OverviewDashboardProps {
  onNavigate: (section: string) => void;
  activePatientData?: PatientDataBundle;
  onOpenPatientSwitcher?: () => void;
  onTriggerEmergencySms?: () => void;
}

const getTimeBasedGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return 'Good morning';
  } else if (hour >= 12 && hour < 17) {
    return 'Good afternoon';
  } else {
    return 'Good evening';
  }
};

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  onNavigate,
  activePatientData,
  onOpenPatientSwitcher,
  onTriggerEmergencySms
}) => {
  const [greeting, setGreeting] = useState<string>(getTimeBasedGreeting());

  useEffect(() => {
    const updateGreeting = () => setGreeting(getTimeBasedGreeting());
    updateGreeting();
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  }, []);

  const currentData = activePatientData || SYNTHETIC_PATIENTS['aarav'];
  const patient = currentData.patient;
  const healthScore = currentData.healthScore;
  const healthScoreDelta = currentData.healthScoreDelta;
  const confidence = currentData.confidence;
  const domains = currentData.domains;
  const primaryRisk = currentData.risks[0];

  const getDomainIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return Heart;
      case 'Dna': return Dna;
      case 'Wind': return Wind;
      case 'Moon': return Moon;
      case 'Brain': return Brain;
      case 'Activity': return Activity;
      default: return Activity;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal':
        return {
          bg: 'bg-emerald-500/10',
          text: 'text-emerald-400',
          border: 'border-emerald-500/30',
          badge: 'bg-emerald-500/20 text-emerald-400'
        };
      case 'stable':
        return {
          bg: 'bg-blue-500/10',
          text: 'text-blue-400',
          border: 'border-blue-500/30',
          badge: 'bg-blue-500/20 text-blue-400'
        };
      case 'attention':
        return {
          bg: 'bg-amber-500/10',
          text: 'text-amber-400',
          border: 'border-amber-500/30',
          badge: 'bg-amber-500/20 text-amber-400'
        };
      case 'high-risk':
        return {
          bg: 'bg-rose-500/10',
          text: 'text-rose-400',
          border: 'border-rose-500/30',
          badge: 'bg-rose-500/20 text-rose-400'
        };
      default:
        return {
          bg: 'bg-slate-500/10',
          text: 'text-slate-400',
          border: 'border-slate-500/30',
          badge: 'bg-slate-500/20 text-slate-400'
        };
    }
  };

  // SVG Sparkline generator
  const renderSparkline = (data: number[], color: string) => {
    const min = Math.min(...data) - 5;
    const max = Math.max(...data) + 5;
    const range = max - min || 1;
    const width = 100;
    const height = 30;

    const points = data
      .map((val, idx) => {
        const x = (idx / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height;
        return `${x},${y}`;
      })
      .join(' ');

    return (
      <svg className="w-24 h-8 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl glass-panel-glow border border-cyan-500/30 relative overflow-hidden">
        <div className="space-y-2 z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              SYNTHETIC PATIENT DEMO
            </span>
            <span className="text-xs text-slate-400 font-mono">ID: {patient.id}</span>
            {onOpenPatientSwitcher && (
              <button
                onClick={onOpenPatientSwitcher}
                className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40 flex items-center gap-1 transition-all"
              >
                <Users className="w-3 h-3 text-cyan-400" />
                <span>Change Patient (3 Cohorts)</span>
              </button>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {greeting}, {patient.name.split(' ')[0]} 👋
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl font-normal">
            Your HealthTwin is up to date. Six multimodal data streams synchronized. Primary focus area: <span className="text-amber-400 font-semibold">{currentData.focusArea}</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 z-10">
          {onTriggerEmergencySms && (
            <button
              onClick={onTriggerEmergencySms}
              className="px-4 py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/35 text-rose-300 hover:text-white border border-rose-500/50 text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-rose-950/60"
              title="Immediate SMS Broadcast to Patient, Relative, and Doctor"
            >
              <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
              <span>🚨 SOS Emergency SMS</span>
            </button>
          )}
          <button
            onClick={() => onNavigate('twin')}
            className="px-5 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <Activity className="w-4 h-4 text-cyan-400" />
            <span>View 2.5D Twin</span>
          </button>
          <button
            onClick={() => onNavigate('simulator')}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-glow-cyan transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch What-If Simulator</span>
          </button>
        </div>
      </div>

      {/* Primary Score & Confidence Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Overall Health Score Card */}
        <div className="md:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/25 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between z-10">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Composite Health Twin Index
              </div>
              <h2 className="text-xl font-bold text-white mt-0.5">Overall Health Score</h2>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              Updated Live
            </span>
          </div>

          <div className="my-6 flex flex-col sm:flex-row items-center gap-8 z-10">
            {/* Circular Gauge SVG */}
            <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="#1E293B"
                  strokeWidth="10"
                  fill="none"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="url(#healthScoreGradient)"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray="301.6"
                  strokeDashoffset={301.6 * (1 - healthScore / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="healthScoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-extrabold text-white font-mono">{healthScore}</span>
                <span className="text-[10px] text-slate-400 font-mono">/ 100</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className={`flex items-center gap-2 text-sm font-semibold font-mono ${healthScoreDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                <TrendingUp className="w-4 h-4" />
                <span>{healthScoreDelta >= 0 ? `↑ ${healthScoreDelta}%` : `↓ ${Math.abs(healthScoreDelta)}%`} from previous month</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Health Score dynamically computes real-time cardiovascular elastance, cellular metabolism, sleep restoration, and fitness reserve.
              </p>
              <div className="pt-1 flex items-center gap-3 text-xs text-slate-400 font-mono">
                <span>BMI: {patient.bmi}</span>
                <span>•</span>
                <span>Age: {patient.age}Y</span>
                <span>•</span>
                <span>Blood: {patient.bloodType}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 z-10">
            <span>Next scheduled deep synchronization: 04:00 AM</span>
            <button 
              onClick={() => onNavigate('evolution')}
              className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1"
            >
              <span>View Twin Evolution</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Data Quality & Twin Confidence Card */}
        <div className="md:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col justify-between relative">
          <div>
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Data Quality Engine
              </div>
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
            </div>
            <h2 className="text-xl font-bold text-white mt-0.5">Twin Confidence</h2>
          </div>

          <div className="my-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-4xl font-extrabold text-cyan-300 font-mono">{confidence}%</span>
              <span className="text-xs text-slate-400 font-mono">High Quality</span>
            </div>

            {/* Confidence Progress Bar */}
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                style={{ width: `${confidence}%` }}
              />
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-800/80">
              Prediction confidence reflects continuous wearable integrity and multi-omics completeness for {patient.name}.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => onNavigate('multimodal')}
              className="w-full py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-500/30 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Inspect Multimodal Quality</span>
            </button>
          </div>
        </div>

      </div>

      {/* 6 Health Domains Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Health Domains ({patient.name})</h2>
            <p className="text-xs text-slate-400">Multimodal physiological breakdown and recent trendlines</p>
          </div>
          <span className="text-xs font-mono text-slate-400 hidden sm:inline">6 Continuous Streams</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {domains.map((domain) => {
            const Icon = getDomainIcon(domain.icon);
            const statusConfig = getStatusColor(domain.status);

            return (
              <div
                key={domain.id}
                onClick={() => onNavigate('twin')}
                className="glass-panel p-5 rounded-2xl border border-slate-800/80 hover:border-cyan-500/40 cursor-pointer transition-all duration-200 group flex flex-col justify-between space-y-4 shadow-sm"
              >
                {/* Header with Icon and Score */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2.5 rounded-xl ${statusConfig.bg} ${statusConfig.border} border`}>
                      <Icon className={`w-4 h-4 ${statusConfig.text}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-sm group-hover:text-cyan-300 transition-colors">
                        {domain.name}
                      </h3>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${statusConfig.badge}`}>
                        {domain.statusLabel}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-2xl font-extrabold font-mono text-white">
                      {domain.score}
                    </span>
                    <span className="text-xs text-slate-400">/100</span>
                  </div>
                </div>

                {/* Sparkline & Trend */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
                  <div className="flex items-center gap-1 text-xs font-mono">
                    {domain.trend === 'up' ? (
                      <span className="text-emerald-400 flex items-center">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        +{domain.deltaPercent}%
                      </span>
                    ) : domain.trend === 'down' ? (
                      <span className="text-rose-400 flex items-center">
                        <ArrowDownRight className="w-3.5 h-3.5" />
                        {domain.deltaPercent}%
                      </span>
                    ) : (
                      <span className="text-blue-400 flex items-center">
                        <Minus className="w-3.5 h-3.5" />
                        Stable
                      </span>
                    )}
                  </div>

                  {renderSparkline(
                    domain.history,
                    domain.status === 'optimal'
                      ? '#10B981'
                      : domain.status === 'attention'
                      ? '#F59E0B'
                      : domain.status === 'high-risk'
                      ? '#F43F5E'
                      : '#3B82F6'
                  )}
                </div>

                {/* Brief description */}
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {domain.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Action Preview: Primary Risk Trajectory Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-cyan-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold">
            <AlertTriangle className="w-4 h-4" />
            <span>PREDICTIVE WARNING VECTOR</span>
          </div>
          <div className="text-white font-bold text-base">
            {primaryRisk.name}: Projected at {primaryRisk.trajectory.days180}% in 180 Days
          </div>
          <p className="text-xs text-slate-300 max-w-xl">
            Explore counterfactual simulations to model how personalized lifestyle and clinical interventions can alter this trajectory.
          </p>
        </div>

        <button
          onClick={() => onNavigate('simulator')}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shrink-0 flex items-center gap-2 shadow-lg transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>Simulate Counterfactual</span>
        </button>
      </div>

    </div>
  );
};
