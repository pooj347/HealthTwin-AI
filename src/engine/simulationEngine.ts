import { SimulationParameters, SimulationResult } from '../types/healthTwin';

export const DEFAULT_SIMULATION_PARAMS: SimulationParameters = {
  sleepHours: 5.8,
  exerciseDaysPerWeek: 3,
  dietQualityScore: 45, // Scale 0-100 (Current high GI)
  stressManagementLevel: 30, // Scale 0-100 (High stress)
  hydrationLiters: 1.4,
};

export const OPTIMAL_SIMULATION_PARAMS: SimulationParameters = {
  sleepHours: 8.0,
  exerciseDaysPerWeek: 5,
  dietQualityScore: 85, // Mediterranean low-glycemic
  stressManagementLevel: 80, // High stress resilience / mindfulness
  hydrationLiters: 2.8,
};

export interface SimulationContext {
  baselineRisk?: number;
  initialParams?: SimulationParameters;
  patientName?: string;
}

export function runWhatIfSimulation(
  params: SimulationParameters,
  context?: SimulationContext
): SimulationResult {
  // Baseline 180-day projected risk without intervention (default 71% or from patient bundle)
  const baselineRisk = context?.baselineRisk ?? 71;
  const initial = context?.initialParams ?? DEFAULT_SIMULATION_PARAMS;

  // Sleep delta contribution:
  // Optimal sleep is ~8.0h. If sleep is below 8.0h, moving toward 8.0h reduces risk.
  const sleepDelta = params.sleepHours - initial.sleepHours;
  const sleepBenefit = Math.max(
    -4,
    Math.min(12, sleepDelta > 0 ? (sleepDelta / (8.0 - Math.min(6.5, initial.sleepHours || 5.8))) * 8 : sleepDelta * 2.5)
  );

  // Exercise delta contribution:
  // Baseline to 5 days/wk gives up to ~13 pts reduction.
  const exerciseDelta = params.exerciseDaysPerWeek - initial.exerciseDaysPerWeek;
  const exerciseBenefit = Math.max(
    -5,
    Math.min(15, exerciseDelta > 0 ? (exerciseDelta / Math.max(1, 5 - initial.exerciseDaysPerWeek)) * 13 : exerciseDelta * 3)
  );

  // Diet delta contribution:
  const dietDelta = params.dietQualityScore - initial.dietQualityScore;
  const dietBenefit = Math.max(
    -6,
    Math.min(16, dietDelta > 0 ? (dietDelta / Math.max(10, 85 - initial.dietQualityScore)) * 16 : (dietDelta / 40) * 8)
  );

  // Stress delta contribution:
  const stressDelta = params.stressManagementLevel - initial.stressManagementLevel;
  const stressBenefit = Math.max(
    -4,
    Math.min(9, stressDelta > 0 ? (stressDelta / Math.max(10, 80 - initial.stressManagementLevel)) * 7 : (stressDelta / 30) * 5)
  );

  // Hydration delta contribution:
  const hydrationDelta = params.hydrationLiters - initial.hydrationLiters;
  const hydrationBenefit = Math.max(
    -2,
    Math.min(5, hydrationDelta > 0 ? (hydrationDelta / Math.max(0.5, 2.8 - initial.hydrationLiters)) * 4 : (hydrationDelta / 1.5) * 2)
  );

  // Total combined reduction with sublinear diminishing returns
  const rawSum = sleepBenefit + exerciseBenefit + dietBenefit + stressBenefit + hydrationBenefit;
  const scaledDelta = Math.round(rawSum * 0.85);

  const simulatedRisk180d = Math.max(18, Math.min(95, baselineRisk - scaledDelta));
  const actualDeltaPoints = baselineRisk - simulatedRisk180d;

  // Single-factor isolated scenarios
  const sleepOnlyRisk = Math.max(20, Math.round(baselineRisk - Math.max(0, ((8.0 - initial.sleepHours) / 2.2) * 8)));
  const exerciseOnlyRisk = Math.max(20, Math.round(baselineRisk - Math.max(0, ((5 - initial.exerciseDaysPerWeek) / 3) * 13)));
  const dietOnlyRisk = Math.max(20, Math.round(baselineRisk - Math.max(0, ((85 - initial.dietQualityScore) / 40) * 16)));

  const scenarios = [
    { label: `${context?.patientName || 'Current'} Baseline (Status Quo)`, riskPercent: baselineRisk, delta: 0 },
    { label: 'Better Sleep Only (8.0 hrs/night)', riskPercent: sleepOnlyRisk, delta: sleepOnlyRisk - baselineRisk },
    { label: 'More Exercise Only (5 days/wk)', riskPercent: exerciseOnlyRisk, delta: exerciseOnlyRisk - baselineRisk },
    { label: 'Improved Diet Only (Low-GI Mediterranean)', riskPercent: dietOnlyRisk, delta: dietOnlyRisk - baselineRisk },
    {
      label: 'Your Current Simulation Parameters',
      riskPercent: simulatedRisk180d,
      delta: -actualDeltaPoints
    }
  ];

  const contributingFactors = [
    {
      factor: 'Physical Exercise Translocation',
      impact: `${Math.round(exerciseBenefit * 0.9) <= 0 ? '+' : '-'}${Math.abs(Math.round(exerciseBenefit * 0.9))}% Risk`,
      mechanism: 'Contractile activity recruits GLUT-4 glucose transporters to skeletal sarcolemma bypassing defective insulin receptor phosphorylation.'
    },
    {
      factor: 'Postprandial Glycemic Dampening',
      impact: `${Math.round(dietBenefit * 0.85) <= 0 ? '+' : '-'}${Math.abs(Math.round(dietBenefit * 0.85))}% Risk`,
      mechanism: 'High soluble dietary fiber and polyphenols attenuate peak glucose excursions and suppress postprandial lipopolysaccharide leak.'
    },
    {
      factor: 'Nocturnal Parasympathetic Rebound',
      impact: `${Math.round(sleepBenefit * 0.95) <= 0 ? '+' : '-'}${Math.abs(Math.round(sleepBenefit * 0.95))}% Risk`,
      mechanism: 'Sustained 7.8-8h sleep restores slow-wave delta power, suppressing dawn cortisol surge and nocturnal hepatic gluconeogenesis.'
    },
    {
      factor: 'Autonomic Sympathovagal Balance',
      impact: `${Math.round((stressBenefit + hydrationBenefit) * 0.9) <= 0 ? '+' : '-'}${Math.abs(Math.round((stressBenefit + hydrationBenefit) * 0.9))}% Risk`,
      mechanism: 'Down-regulates circulating catecholamines, improving microvascular perfusion and lowering systemic arterial resistance.'
    }
  ];

  const summaryRecommendation = actualDeltaPoints >= 20
    ? 'Outstanding simulated trajectory. Combining regular sleep, zone-2 physical activity, and balanced nutrition creates powerful synergistic risk reduction.'
    : actualDeltaPoints >= 10
    ? 'Substantial projected improvement. Amplifying physical activity and sleep regularity will yield compound protective benefits.'
    : actualDeltaPoints > 0
    ? 'Positive simulated improvement. Increase the slider values to explore the compound effect of multimodal preventive interventions.'
    : 'Simulated parameters reflect baseline or reduced health habits. Elevate sleep or exercise to model protective trajectories.';

  return {
    baselineRisk180d: baselineRisk,
    simulatedRisk180d,
    deltaPoints: actualDeltaPoints,
    scenarios,
    contributingFactors,
    summaryRecommendation
  };
}

export function computeProjectedTrajectory(
  baseline180: number,
  simulated180: number,
  currentRiskToday?: number
) {
  const start = currentRiskToday ?? Math.max(15, Math.round(baseline180 * 0.86));
  return [
    { timepoint: 'Today', baseline: start, simulated: start, lowerBound: start - 3, upperBound: start + 3 },
    {
      timepoint: '30 Days',
      baseline: Math.round(start + (baseline180 - start) * 0.33),
      simulated: Math.round(start - (start - simulated180) * 0.25),
      lowerBound: Math.max(10, Math.round(simulated180 * 0.9)),
      upperBound: Math.round(baseline180 * 0.95)
    },
    {
      timepoint: '90 Days',
      baseline: Math.round(start + (baseline180 - start) * 0.66),
      simulated: Math.round(start - (start - simulated180) * 0.65),
      lowerBound: Math.max(10, Math.round(simulated180 * 0.92)),
      upperBound: Math.round(baseline180 * 1.02)
    },
    {
      timepoint: '180 Days',
      baseline: baseline180,
      simulated: simulated180,
      lowerBound: Math.max(10, simulated180 - 6),
      upperBound: Math.min(99, baseline180 + 7)
    }
  ];
}
