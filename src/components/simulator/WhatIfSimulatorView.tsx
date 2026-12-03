import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Sliders,
  Moon,
  Activity,
  Utensils,
  Brain,
  Droplets,
  ArrowRight,
  TrendingDown,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
  Zap,
  ShieldAlert
} from 'lucide-react';
import {
  DEFAULT_SIMULATION_PARAMS,
  OPTIMAL_SIMULATION_PARAMS,
  runWhatIfSimulation,
  computeProjectedTrajectory,
  SimulationContext
} from '../../engine/simulationEngine';
import { SimulationParameters } from '../../types/healthTwin';
import { PatientDataBundle } from '../../data/syntheticPatient';

interface WhatIfSimulatorViewProps {
  onAdoptPreventionPlan: () => void;
  patientName?: string;
  activePatientData?: PatientDataBundle;
}

function extractBaseline(bundle?: PatientDataBundle): {
  params: SimulationParameters;
  baselineRisk: number;
} {
  if (!bundle) {
    return { params: DEFAULT_SIMULATION_PARAMS, baselineRisk: 71 };
  }

  if (bundle.patient.name === 'Elena Rostova') {
    return {
      params: {
        sleepHours: 4.9,
        exerciseDaysPerWeek: 5,
        dietQualityScore: 75,
        stressManagementLevel: 25,
        hydrationLiters: 1.8
      },
      baselineRisk: bundle.risks[0]?.trajectory.days180 || 68
    };
  }

  if (bundle.patient.name === 'Marcus Chen') {
    return {
      params: {
        sleepHours: 6.6,
        exerciseDaysPerWeek: 2,
        dietQualityScore: 50,
        stressManagementLevel: 60,
        hydrationLiters: 1.5
      },
      baselineRisk: bundle.risks[0]?.trajectory.days180 || 64
    };
  }

  // Custom Patient or Aarav Kumar:
  let sleepHours = 5.8;
  let exerciseDays = 3;
  let hydration = 1.4;
  let dietQuality = 45;
  let stressLevel = 30;

  const lifestylePillar = bundle.pillars.find(p => p.id === 'lifestyle');
  if (lifestylePillar) {
    const sleepMetric = lifestylePillar.sampleMetrics.find(m => m.name.toLowerCase().includes('sleep'));
    if (sleepMetric) {
      const match = sleepMetric.value.match(/([\d.]+)h?/);
      if (match) sleepHours = parseFloat(match[1]);
    }
    const exMetric = lifestylePillar.sampleMetrics.find(m => m.name.toLowerCase().includes('exercise'));
    if (exMetric) {
      const match = exMetric.value.match(/(\d+)/);
      if (match) exerciseDays = parseInt(match[1]);
    }
    const hydMetric = lifestylePillar.sampleMetrics.find(m => m.name.toLowerCase().includes('hydration'));
    if (hydMetric) {
      const match = hydMetric.value.match(/([\d.]+)/);
      if (match) hydration = parseFloat(match[1]);
    }
    const dietMetric = lifestylePillar.sampleMetrics.find(m => m.name.toLowerCase().includes('diet'));
    if (dietMetric) {
      const val = dietMetric.value.toUpperCase();
      if (val.includes('OPTIMAL')) dietQuality = 85;
      else if (val.includes('HEALTHY')) dietQuality = 75;
      else if (val.includes('AVERAGE')) dietQuality = 55;
      else if (val.includes('POOR')) dietQuality = 35;
    }
  }

  const stressDomain = bundle.domains.find(d => d.id === 'stress');
  if (stressDomain) {
    stressLevel = Math.max(15, Math.min(85, stressDomain.score));
  }

  const baselineRisk = bundle.risks[0]?.trajectory.days180 || 71;

  return {
    params: {
      sleepHours,
      exerciseDaysPerWeek: exerciseDays,
      dietQualityScore: dietQuality,
      stressManagementLevel: stressLevel,
      hydrationLiters: hydration
    },
    baselineRisk
  };
}

export const WhatIfSimulatorView: React.FC<WhatIfSimulatorViewProps> = ({
  onAdoptPreventionPlan,
  patientName = 'Aarav Kumar',
  activePatientData
}) => {
  const currentPatientName = activePatientData?.patient.name || patientName;
  const firstName = currentPatientName.split(' ')[0];

  const baseline = extractBaseline(activePatientData);
  const [params, setParams] = useState<SimulationParameters>(baseline.params);
  const [isSimulating, setIsSimulating] = useState(false);
  const [showWhyFactors, setShowWhyFactors] = useState(false);

  // Sync state if active patient changes
  useEffect(() => {
    const updated = extractBaseline(activePatientData);
    setParams(updated.params);
  }, [activePatientData?.patient.id, activePatientData?.patient.name]);

  const simulationContext: SimulationContext = {
    baselineRisk: baseline.baselineRisk,
    initialParams: baseline.params,
    patientName: currentPatientName
  };

  // Compute live counterfactual outcome
  const result = runWhatIfSimulation(params, simulationContext);

  const handleSimulateClick = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 500);
  };

  const handleApplyOptimal = () => {
    setParams(OPTIMAL_SIMULATION_PARAMS);
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 500);
  };

  const handleResetBaseline = () => {
    setParams(baseline.params);
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 350);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Title & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl glass-panel-glow border border-cyan-500/40 relative overflow-hidden">
        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>SIGNATURE HERO FEATURE • COUNTERFACTUAL SIMULATION</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What If You Changed Your Future?
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl font-normal">
            Explore how personalized lifestyle scenarios affect <span className="text-cyan-300 font-medium">{currentPatientName}’s</span> projected health trajectory. Modify systemic variables in silicon before committing to real-world behavioral changes.
          </p>
        </div>

        <div className="flex items-center gap-2 z-10">
          <button
            onClick={handleApplyOptimal}
            className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-glow-cyan transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Combined Optimal</span>
          </button>
          <button
            onClick={handleResetBaseline}
            className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 text-xs font-semibold transition-all flex items-center gap-1.5"
            title={`Reset to ${currentPatientName} Baseline`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Baseline</span>
          </button>
        </div>
      </div>

      {/* Main Simulation Laboratory: Sliders on Left, Results on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Interactive Sliders */}
        <div className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <h2 className="font-bold text-white text-base">Modifiable Physiological Knobs</h2>
            </div>
            <span className="text-xs font-mono text-cyan-400 font-bold">{firstName}'s Digital Twin</span>
          </div>

          <div className="space-y-5">
            
            {/* 1. Sleep Slider */}
            <div className="space-y-2 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-semibold">
                  <Moon className="w-4 h-4 text-amber-400" />
                  <span>Sleep Duration & Consistency</span>
                </div>
                <span className="font-mono font-bold text-cyan-300 text-sm">
                  {params.sleepHours} hrs / night
                </span>
              </div>
              <input
                type="range"
                min="4.5"
                max="9.5"
                step="0.1"
                value={params.sleepHours}
                onChange={(e) => setParams({ ...params, sleepHours: parseFloat(e.target.value) })}
                className="w-full accent-cyan-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>4.5 hrs (Severe Debt)</span>
                <span className="text-cyan-400 font-semibold">{firstName} Baseline: {baseline.params.sleepHours}h</span>
                <span className="text-emerald-400">8.0 hrs (Optimal SWS)</span>
              </div>
            </div>

            {/* 2. Exercise Slider */}
            <div className="space-y-2 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-semibold">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>Zone-2 Aerobic & Resistance Activity</span>
                </div>
                <span className="font-mono font-bold text-emerald-300 text-sm">
                  {params.exerciseDaysPerWeek} days / week
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="7"
                step="1"
                value={params.exerciseDaysPerWeek}
                onChange={(e) => setParams({ ...params, exerciseDaysPerWeek: parseInt(e.target.value) })}
                className="w-full accent-emerald-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>0 days (Sedentary)</span>
                <span className="text-cyan-400 font-semibold">{firstName} Baseline: {baseline.params.exerciseDaysPerWeek}d</span>
                <span className="text-emerald-400">5 days (Active GLUT-4)</span>
              </div>
            </div>

            {/* 3. Diet Quality Slider */}
            <div className="space-y-2 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-semibold">
                  <Utensils className="w-4 h-4 text-purple-400" />
                  <span>Dietary Composition & Glycemic Load</span>
                </div>
                <span className="font-mono font-bold text-purple-300 text-sm">
                  {params.dietQualityScore >= 75 ? 'Mediterranean / Low GI' : params.dietQualityScore >= 50 ? 'Moderate Balanced' : 'High Glycemic Load'}
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                step="5"
                value={params.dietQualityScore}
                onChange={(e) => setParams({ ...params, dietQualityScore: parseInt(e.target.value) })}
                className="w-full accent-purple-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>Refined Western (20)</span>
                <span className="text-purple-400">Mediterranean Anti-Inflammatory (85+)</span>
              </div>
            </div>

            {/* 4. Stress Down-Regulation */}
            <div className="space-y-2 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-semibold">
                  <Brain className="w-4 h-4 text-blue-400" />
                  <span>Autonomic Stress Down-Regulation</span>
                </div>
                <span className="font-mono font-bold text-blue-300 text-sm">
                  {params.stressManagementLevel >= 70 ? 'Resonant Breath / Vagal High' : params.stressManagementLevel >= 45 ? 'Moderate Autonomic Tone' : 'High Sympathetic Tone'}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={params.stressManagementLevel}
                onChange={(e) => setParams({ ...params, stressManagementLevel: parseInt(e.target.value) })}
                className="w-full accent-blue-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>Sympathetic Hyper-Arousal</span>
                <span className="text-blue-400">Vagal Biofeedback Recovery</span>
              </div>
            </div>

            {/* 5. Hydration */}
            <div className="space-y-2 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-semibold">
                  <Droplets className="w-4 h-4 text-cyan-400" />
                  <span>Daily Cellular Hydration</span>
                </div>
                <span className="font-mono font-bold text-cyan-300 text-sm">
                  {params.hydrationLiters} L / day
                </span>
              </div>
              <input
                type="range"
                min="1.0"
                max="3.5"
                step="0.1"
                value={params.hydrationLiters}
                onChange={(e) => setParams({ ...params, hydrationLiters: parseFloat(e.target.value) })}
                className="w-full accent-cyan-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>1.0 L (Suboptimal)</span>
                <span className="text-cyan-400">2.8 L (Optimal Clearance)</span>
              </div>
            </div>

          </div>

          {/* Simulate Button */}
          <button
            onClick={handleSimulateClick}
            disabled={isSimulating}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:opacity-95 text-slate-950 font-extrabold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 shadow-glow-cyan transition-all transform active:scale-98"
          >
            {isSimulating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Recalculating Twin Trajectory...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>RECALCULATE COUNTERFACTUAL TWIN</span>
              </>
            )}
          </button>

        </div>

        {/* Right Column: Counterfactual Simulation Results */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          
          {/* Main Comparison Hero Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 space-y-6">
            
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Projected 180-Day Health Risk Trajectory
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
                Counterfactual Mode
              </span>
            </div>

            {/* Big Delta Display */}
            <div className="grid grid-cols-2 gap-4 items-center">
              
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <div className="text-xs text-slate-400">{firstName} Current Future</div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-rose-400 mt-1">
                  {result.baselineRisk180d}%
                </div>
                <div className="text-[11px] text-slate-400 font-mono mt-1">Status Quo Trajectory</div>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 shadow-glow-cyan">
                <div className="text-xs text-cyan-300">Simulated Future</div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400 mt-1">
                  {result.simulatedRisk180d}%
                </div>
                <div className="text-[11px] text-emerald-400 font-mono mt-1">With Simulated Interventions</div>
              </div>

            </div>

            {/* Potential Improvement Callout Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 flex items-center justify-between">
              <div>
                <div className="text-xs text-emerald-300 font-mono uppercase">Potential Improvement</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono mt-0.5">
                  {result.deltaPoints} percentage points
                </div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl font-bold">
                ↓
              </div>
            </div>

            {/* Scenario Comparison Chart */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Multi-Scenario Benchmarks</span>
                <span className="text-cyan-400 font-bold">Simulated Outcome</span>
              </div>

              <div className="space-y-2">
                {result.scenarios.map((sc, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-300 truncate max-w-[280px]">{sc.label}</span>
                      <span className="font-mono font-bold text-white">{sc.riskPercent}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          i === 0
                            ? 'bg-rose-500'
                            : i === result.scenarios.length - 1
                            ? 'bg-gradient-to-r from-cyan-400 to-emerald-400'
                            : 'bg-blue-500'
                        }`}
                        style={{ width: `${Math.min(100, Math.max(5, sc.riskPercent))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* "Why?" Button and Factor Explanation */}
            <div className="pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowWhyFactors(!showWhyFactors)}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-700 transition-colors"
              >
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                <span>{showWhyFactors ? 'Hide Biological Mechanisms' : 'Why? View Contributing Factors'}</span>
              </button>

              {showWhyFactors && (
                <div className="mt-3 space-y-2 text-xs">
                  {result.contributingFactors.map((fac, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between font-bold text-slate-200">
                        <span>{fac.factor}</span>
                        <span className="text-emerald-400 font-mono">{fac.impact}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {fac.mechanism}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Adopt Plan CTA */}
            <button
              onClick={onAdoptPreventionPlan}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-glow-cyan transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Convert Simulation into Personalized Prevention Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};
