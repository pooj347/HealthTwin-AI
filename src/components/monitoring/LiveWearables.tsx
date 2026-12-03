import React, { useState, useEffect, useRef } from 'react';
import {
  Watch,
  Activity,
  Heart,
  Moon,
  Zap,
  Flame,
  Radio,
  RefreshCw,
  Sliders,
  Sparkles,
  TrendingUp,
  AlertCircle,
  MessageSquare,
  CheckCircle2
} from 'lucide-react';

interface LiveWearablesProps {
  initialHr?: number;
  initialHrv?: number;
  initialSteps?: number;
  sleepDuration?: string;
  patientName?: string;
  onEmergencyDetected?: (vitals: {
    heartRate: number;
    systolicBp: number;
    diastolicBp: number;
    spO2: number;
    triggerReason: string;
  }) => void;
  onOpenEmergencyLog?: () => void;
}

export const LiveWearables: React.FC<LiveWearablesProps> = ({
  initialHr = 82,
  initialHrv = 42,
  initialSteps = 7842,
  sleepDuration = '5h 48m',
  patientName = 'Aarav Kumar',
  onEmergencyDetected,
  onOpenEmergencyLog
}) => {
  // Live simulated stream states
  const [currentHr, setCurrentHr] = useState(initialHr);
  const [currentHrv, setCurrentHrv] = useState(initialHrv);
  const [steps, setSteps] = useState(initialSteps);
  const [activeCalories, setActiveCalories] = useState(480);
  const [simulationState, setSimulationState] = useState<'normal' | 'active' | 'stress' | 'emergency'>('normal');
  const hasTriggeredEmergencyRef = useRef(false);

  // Time series buffer for animated SVG chart
  const [hrHistory, setHrHistory] = useState<number[]>([
    initialHr - 4, initialHr - 3, initialHr - 1, initialHr - 2, initialHr, initialHr + 1, initialHr - 1, initialHr, initialHr + 2, initialHr, initialHr - 1, initialHr + 1, initialHr, initialHr, initialHr + 3, initialHr
  ]);

  // Sync when patient changes
  useEffect(() => {
    setCurrentHr(initialHr);
    setCurrentHrv(initialHrv);
    setSteps(initialSteps);
    setHrHistory([
      initialHr - 4, initialHr - 3, initialHr - 1, initialHr - 2, initialHr, initialHr + 1, initialHr - 1, initialHr, initialHr + 2, initialHr, initialHr - 1, initialHr + 1, initialHr, initialHr, initialHr + 3, initialHr
    ]);
  }, [initialHr, initialHrv, initialSteps]);

  // Periodic continuous live update
  useEffect(() => {
    const interval = setInterval(() => {
      // Fluctuate HR and metrics based on simulation state
      let targetHr = initialHr;
      let targetHrv = initialHrv;

      if (simulationState === 'active') {
        targetHr = initialHr + 30;
        targetHrv = Math.max(15, initialHrv - 14);
      } else if (simulationState === 'stress') {
        targetHr = initialHr + 14;
        targetHrv = Math.max(12, initialHrv - 20);
      } else if (simulationState === 'emergency') {
        targetHr = 158;
        targetHrv = 9;
      }

      const noise = (Math.random() - 0.5) * 4;
      const nextHr = Math.round(targetHr + noise);
      const nextHrv = Math.max(8, Math.round(targetHrv + (Math.random() - 0.5) * 3));

      setCurrentHr(nextHr);
      setCurrentHrv(nextHrv);
      setSteps(prev => prev + (simulationState === 'active' ? 8 : 1));
      setActiveCalories(prev => prev + (simulationState === 'active' ? 1 : 0.2));

      setHrHistory(prev => {
        const next = [...prev.slice(1), nextHr];
        return next;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [simulationState, initialHr, initialHrv]);

  // Autonomous Emergency Sentinel: Auto-detect acute telemetry excursion
  useEffect(() => {
    if (simulationState === 'emergency' && !hasTriggeredEmergencyRef.current) {
      hasTriggeredEmergencyRef.current = true;
      if (onEmergencyDetected) {
        onEmergencyDetected({
          heartRate: 158,
          systolicBp: 186,
          diastolicBp: 116,
          spO2: 90,
          triggerReason: 'Autonomous Wearable Telemetry Breach: Acute Tachycardic Spike (158 bpm) & Hypertensive Crisis (186/116 mmHg) detected by live sensor'
        });
      }
    } else if (simulationState !== 'emergency') {
      hasTriggeredEmergencyRef.current = false;
    }
  }, [simulationState, onEmergencyDetected]);

  // SVG Chart generator
  const renderLiveChart = (data: number[], min: number, max: number, strokeColor: string, gradientId: string) => {
    const width = 500;
    const height = 140;
    const range = max - min || 1;

    const points = data.map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 30) - 15;
      return `${x},${y}`;
    }).join(' ');

    const fillPoints = `0,${height} ${points} ${width},${height}`;

    return (
      <svg className="w-full h-36 overflow-visible" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.3" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <polygon points={fillPoints} fill={`url(#${gradientId})`} />
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
        {/* Latest point pulse */}
        {data.length > 0 && (
          <circle
            cx={width}
            cy={height - ((data[data.length - 1] - min) / range) * (height - 30) - 15}
            r="5"
            fill={strokeColor}
            className="animate-ping"
          />
        )}
      </svg>
    );
  };

  return (
    <div className="space-y-6">
      
      {/* Title & Live Status Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              LIVE STREAM ACTIVE (2s REFRESH)
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Smartwatch PPG + Accelerometer Synced
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Real-Time Wearable Biosensors
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Continuous sub-minute telemetry streaming into HealthTwin state tensor.
          </p>
        </div>

        {/* Live Test Scenario Controls */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900/90 border border-slate-800 rounded-2xl">
          <span className="text-[11px] font-mono text-slate-400 px-2 hidden md:inline">Simulate State:</span>
          {(['normal', 'active', 'stress'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setSimulationState(mode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-all ${
                simulationState === mode
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {mode === 'normal' ? 'Resting (Normal)' : mode === 'active' ? 'Zone-2 Walk' : 'Stress Surge'}
            </button>
          ))}
          <button
            onClick={() => setSimulationState('emergency')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              simulationState === 'emergency'
                ? 'bg-rose-600/30 text-rose-300 border border-rose-500 shadow-md shadow-rose-950/60 animate-pulse'
                : 'text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 border border-rose-500/30'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>🚨 Acute Spike (Auto-SMS)</span>
          </button>
        </div>
      </div>

      {/* Emergency Autonomous Sentinel Dispatch Banner */}
      {simulationState === 'emergency' && (
        <div className="bg-gradient-to-r from-rose-950/90 via-slate-900 to-rose-950/90 border-2 border-rose-500/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xl shadow-rose-950/60 animate-in fade-in duration-200">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-rose-600/40 border border-rose-400 flex items-center justify-center text-rose-300 flex-shrink-0 shadow-lg shadow-rose-600/20">
              <AlertCircle className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/30 text-rose-300 border border-rose-500/50">
                  AUTONOMOUS SENTINEL ACTIVATED
                </span>
                <span className="text-[11px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  SMS AUTOMATICALLY SENT (3/3)
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mt-1">
                Acute Tachycardia Spike (158 bpm) — Immediate SMS delivered automatically!
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                The continuous biosensor sentinel detected a critical safety envelope breach. Emergency cellular SMS notifications were transmitted <strong>immediately and automatically</strong> to the Patient handset, Preferred Relative mobile, and Assigned Physician.
              </p>
            </div>
          </div>
          {onOpenEmergencyLog && (
            <button
              onClick={onOpenEmergencyLog}
              className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/40 flex items-center gap-2 transition-all flex-shrink-0 self-end sm:self-center"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inspect Auto-Dispatched SMS Log ➔</span>
            </button>
          )}
        </div>
      )}

      {/* Real-time KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        
        {/* Current HR */}
        <div className="glass-panel p-5 rounded-2xl border border-rose-500/30 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono uppercase">Current HR</span>
            <Heart className="w-4 h-4 text-rose-400 animate-pulse" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold font-mono text-white">{currentHr}</span>
            <span className="text-xs text-slate-400 font-mono">bpm</span>
          </div>
          <div className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono">
            <span>Resting: 76 bpm</span>
          </div>
        </div>

        {/* HRV */}
        <div className="glass-panel p-5 rounded-2xl border border-cyan-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono uppercase">HRV (RMSSD)</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold font-mono text-white">{currentHrv}</span>
            <span className="text-xs text-slate-400 font-mono">ms</span>
          </div>
          <div className="text-[11px] text-cyan-400 mt-1 font-mono">
            Moderate Vagal Tone
          </div>
        </div>

        {/* Daily Steps */}
        <div className="glass-panel p-5 rounded-2xl border border-emerald-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono uppercase">Daily Steps</span>
            <Watch className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold font-mono text-white">{steps.toLocaleString()}</span>
          </div>
          <div className="text-[11px] text-emerald-400 mt-1 font-mono">
            Target 10,000 (78%)
          </div>
        </div>

        {/* Sleep Duration */}
        <div className="glass-panel p-5 rounded-2xl border border-amber-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono uppercase">Last Sleep</span>
            <Moon className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold font-mono text-white">5h 48m</span>
          </div>
          <div className="text-[11px] text-amber-400 mt-1 font-mono">
            -2.2h sleep debt
          </div>
        </div>

        {/* Active Calories */}
        <div className="glass-panel p-5 rounded-2xl border border-purple-500/30 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono uppercase">Active Energy</span>
            <Flame className="w-4 h-4 text-purple-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold font-mono text-white">{Math.round(activeCalories)}</span>
            <span className="text-xs text-slate-400 font-mono">kcal</span>
          </div>
          <div className="text-[11px] text-purple-400 mt-1 font-mono">
            Aerobic + Resistance
          </div>
        </div>

      </div>

      {/* Main Streaming Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Heart Rate Live Stream Chart */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" />
              <h3 className="font-bold text-white text-base">Continuous PPG Pulse Stream</h3>
            </div>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/30">
              Live Window: 32s
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
            {renderLiveChart(hrHistory, 60, 130, '#F43F5E', 'hrGradient')}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Min: 76 bpm</span>
            <span>Avg: {Math.round(hrHistory.reduce((a,b)=>a+b,0)/hrHistory.length)} bpm</span>
            <span>Max: {Math.max(...hrHistory)} bpm</span>
          </div>
        </div>

        {/* Sleep Architecture Breakdown */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Moon className="w-4 h-4 text-amber-400" />
              <h3 className="font-bold text-white text-base">Sleep Architecture Epochs</h3>
            </div>
            <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/30">
              Score: 57 (Fragmented)
            </span>
          </div>

          {/* Sleep Staging Progress Bar */}
          <div className="space-y-3">
            <div className="text-xs text-slate-400">Night Staging (Total 5h 48m):</div>
            <div className="w-full h-8 rounded-xl bg-slate-950 flex overflow-hidden p-1 border border-slate-800">
              <div style={{ width: '12%' }} className="bg-rose-500/80 rounded-l h-full" title="Awake: 38m (12%)" />
              <div style={{ width: '18%' }} className="bg-purple-500/80 h-full" title="REM: 1h 02m (18%)" />
              <div style={{ width: '56%' }} className="bg-blue-500/80 h-full" title="Light NREM: 3h 15m (56%)" />
              <div style={{ width: '14%' }} className="bg-cyan-400/80 rounded-r h-full" title="Deep SWS: 53m (14%)" />
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono pt-2">
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="block text-rose-400 font-bold">38 min</span>
                <span className="text-[10px] text-slate-400">Awake</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="block text-purple-400 font-bold">1h 02m</span>
                <span className="text-[10px] text-slate-400">REM</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="block text-blue-400 font-bold">3h 15m</span>
                <span className="text-[10px] text-slate-400">Light</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="block text-cyan-400 font-bold">53 min</span>
                <span className="text-[10px] text-slate-400">Deep SWS</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 bg-slate-950/40 p-3 rounded-xl border border-slate-800/80 leading-relaxed">
              Deep slow-wave sleep is 22% below the normative threshold for 42-year-old males, contributing directly to next-day hepatic insulin resistance.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
