import {
  PatientProfile,
  HealthDomainScore,
  OrganNode,
  MultimodalPillar,
  EnvironmentalTelemetry,
  HealthRiskItem,
  EarlyWarningAlert,
  PreventionAction,
  XaiFeatureContribution,
  HealthStatusLevel
} from '../types/healthTwin';
import { PatientDataBundle } from '../data/syntheticPatient';

export interface NewPatientFormData {
  id?: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  heightCm: number;
  weightKg: number;
  bloodType?: string;
  primaryCondition?: string;
  
  // History & Meds
  medicalHistory: string[];
  familyHistory: string[];
  medications: string;

  // Lifestyle
  sleepHours: number;            // 4.0 - 10.0
  exerciseDaysPerWeek: number;   // 0 - 7
  stressLevel: 'low' | 'moderate' | 'high' | 'severe';
  dietQuality: 'poor' | 'average' | 'healthy' | 'optimal';
  hydrationLiters: number;       // 0.5 - 4.5

  // Optional Clinical / Labs
  systolicBp?: number | null;
  diastolicBp?: number | null;
  restingHeartRate?: number | null;
  spO2?: number | null;
  fastingGlucose?: number | null;
  hba1c?: number | null;
  totalCholesterol?: number | null;
  triglycerides?: number | null;
  ldlCholesterol?: number | null;

  // Optional Wearables & Biosensors
  hasWearables: boolean;
  dailySteps?: number | null;
  hrvRmssd?: number | null;
  hasContactless: boolean;

  // Optional Environment
  locationType: 'urban' | 'suburban' | 'rural' | 'industrial';
  estimatedAqi?: number | null;

  // Multi-Omics
  multiOmicsMode: 'synthetic_demo' | 'unavailable';
}

export const QUICK_DEMO_PRESET: NewPatientFormData = {
  name: 'Dr. Evelyn Vance (Judge Demo)',
  age: 36,
  gender: 'Female',
  heightCm: 168,
  weightKg: 64,
  bloodType: 'A+',
  primaryCondition: 'Occupational Stress & Circadian Disruption',
  medicalHistory: ['Mild seasonal rhinitis', 'Intermittent migraines'],
  familyHistory: ['Type 2 Diabetes (Maternal)', 'Hypertension (Paternal)'],
  medications: 'Daily Multivitamin, Omega-3 (1000mg)',
  sleepHours: 6.2,
  exerciseDaysPerWeek: 3,
  stressLevel: 'high',
  dietQuality: 'healthy',
  hydrationLiters: 1.8,
  systolicBp: 122,
  diastolicBp: 82,
  restingHeartRate: 76,
  spO2: 98,
  fastingGlucose: 96,
  hba1c: 5.4,
  totalCholesterol: 195,
  triglycerides: 140,
  ldlCholesterol: 115,
  hasWearables: true,
  dailySteps: 7200,
  hrvRmssd: 38,
  hasContactless: true,
  locationType: 'urban',
  estimatedAqi: 65,
  multiOmicsMode: 'synthetic_demo'
};

export function calculateBmi(weightKg: number, heightCm: number): number {
  if (!weightKg || !heightCm || heightCm <= 0) return 22.0;
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}

export function buildPatientFromForm(form: NewPatientFormData): PatientDataBundle {
  const bmi = calculateBmi(form.weightKg, form.heightCm);
  const patientId = form.id || `HT-${Math.floor(1000 + Math.random() * 9000)}-CUSTOM`;

  // -------------------------------------------------------------
  // 1. CALCULATE TWIN CONFIDENCE SCORE
  // -------------------------------------------------------------
  // Baseline starts at 96%. Drops if key clinical modalities are omitted.
  let confidence = 96;

  const hasClinicalLabs = form.fastingGlucose != null || form.hba1c != null || form.totalCholesterol != null;
  const hasVitals = form.systolicBp != null || form.restingHeartRate != null || form.spO2 != null;

  if (!hasClinicalLabs) {
    confidence -= 16;
  }
  if (!hasVitals) {
    confidence -= 8;
  }
  if (!form.hasWearables) {
    confidence -= 10;
  }
  if (form.multiOmicsMode === 'unavailable') {
    confidence -= 12;
  }
  if (form.estimatedAqi == null) {
    confidence -= 3;
  }

  confidence = Math.max(54, Math.min(98, confidence));

  // -------------------------------------------------------------
  // 2. CALCULATE 6 HEALTH DOMAIN SCORES (0 - 100)
  // -------------------------------------------------------------
  
  // Stress factor (0 = worst, 1 = best)
  const stressMultiplier = {
    low: 0.9,
    moderate: 0.72,
    high: 0.52,
    severe: 0.35
  }[form.stressLevel];

  // Diet factor (0 = worst, 1 = best)
  const dietMultiplier = {
    poor: 0.4,
    average: 0.65,
    healthy: 0.85,
    optimal: 0.98
  }[form.dietQuality];

  // A. Cardiovascular Score
  let cardioScore = 80;
  if (form.systolicBp != null && form.diastolicBp != null) {
    if (form.systolicBp < 120 && form.diastolicBp < 80) cardioScore += 10;
    else if (form.systolicBp <= 129 && form.diastolicBp < 80) cardioScore += 3;
    else if (form.systolicBp <= 139 || form.diastolicBp <= 89) cardioScore -= 12;
    else cardioScore -= 24;
  } else {
    // estimate from age and BMI
    if (bmi > 28) cardioScore -= 8;
    if (form.age > 50) cardioScore -= 6;
  }
  if (form.restingHeartRate != null) {
    if (form.restingHeartRate <= 68) cardioScore += 6;
    else if (form.restingHeartRate > 85) cardioScore -= 10;
    else if (form.restingHeartRate > 78) cardioScore -= 4;
  }
  if (form.hrvRmssd != null) {
    if (form.hrvRmssd > 50) cardioScore += 5;
    else if (form.hrvRmssd < 28) cardioScore -= 8;
  }
  if (form.exerciseDaysPerWeek >= 4) cardioScore += 6;
  else if (form.exerciseDaysPerWeek <= 1) cardioScore -= 8;
  if (form.familyHistory.some(f => f.toLowerCase().includes('hypertension') || f.toLowerCase().includes('cad') || f.toLowerCase().includes('heart'))) {
    cardioScore -= 5;
  }
  cardioScore = Math.max(35, Math.min(97, Math.round(cardioScore)));

  // B. Metabolic Score
  let metabolicScore = 78;
  if (form.fastingGlucose != null) {
    if (form.fastingGlucose < 100) metabolicScore += 8;
    else if (form.fastingGlucose <= 125) metabolicScore -= 14;
    else metabolicScore -= 28;
  }
  if (form.hba1c != null) {
    if (form.hba1c < 5.7) metabolicScore += 8;
    else if (form.hba1c <= 6.4) metabolicScore -= 16;
    else metabolicScore -= 30;
  }
  if (bmi >= 30) metabolicScore -= 14;
  else if (bmi >= 25) metabolicScore -= 6;
  else if (bmi >= 18.5 && bmi < 24.9) metabolicScore += 5;

  metabolicScore += Math.round((dietMultiplier - 0.7) * 20);
  if (form.exerciseDaysPerWeek >= 4) metabolicScore += 5;
  if (form.familyHistory.some(f => f.toLowerCase().includes('diabetes') || f.toLowerCase().includes('t2d'))) {
    metabolicScore -= 6;
  }
  metabolicScore = Math.max(30, Math.min(96, Math.round(metabolicScore)));

  // C. Sleep Score
  // Ideal sleep: 7.5 - 8.5 hours
  let sleepScore = 75;
  const sleepDiff = Math.abs(form.sleepHours - 8.0);
  if (sleepDiff <= 0.5) sleepScore = 92;
  else if (form.sleepHours < 6.0) sleepScore = 48 + Math.round((form.sleepHours - 4.0) * 8);
  else if (form.sleepHours < 7.0) sleepScore = 65 + Math.round((form.sleepHours - 6.0) * 12);
  else if (form.sleepHours > 9.0) sleepScore = 78;
  // Sleep affected by stress
  sleepScore -= Math.round((1 - stressMultiplier) * 18);
  sleepScore = Math.max(30, Math.min(98, Math.round(sleepScore)));

  // D. Stress Domain Score
  let stressScore = Math.round(stressMultiplier * 100);
  if (form.hrvRmssd != null) {
    if (form.hrvRmssd < 25) stressScore -= 10;
    else if (form.hrvRmssd > 55) stressScore += 8;
  }
  if (form.sleepHours < 6.0) stressScore -= 8;
  stressScore = Math.max(25, Math.min(95, Math.round(stressScore)));

  // E. Fitness Domain Score
  let fitnessScore = 50 + (form.exerciseDaysPerWeek * 7);
  if (form.dailySteps != null) {
    if (form.dailySteps >= 10000) fitnessScore += 12;
    else if (form.dailySteps >= 7000) fitnessScore += 6;
    else if (form.dailySteps < 4000) fitnessScore -= 10;
  }
  if (bmi > 30) fitnessScore -= 8;
  else if (bmi < 25) fitnessScore += 4;
  fitnessScore = Math.max(30, Math.min(96, Math.round(fitnessScore)));

  // F. Respiratory Domain Score
  let respiratoryScore = 86;
  if (form.spO2 != null) {
    if (form.spO2 >= 98) respiratoryScore += 6;
    else if (form.spO2 <= 94) respiratoryScore -= 18;
    else if (form.spO2 <= 96) respiratoryScore -= 8;
  }
  const effectiveAqi = form.estimatedAqi ?? (form.locationType === 'industrial' ? 140 : form.locationType === 'urban' ? 75 : 35);
  if (effectiveAqi > 150) respiratoryScore -= 16;
  else if (effectiveAqi > 100) respiratoryScore -= 8;
  else if (effectiveAqi < 50) respiratoryScore += 4;
  if (form.medicalHistory.some(m => m.toLowerCase().includes('asthma') || m.toLowerCase().includes('copd') || m.toLowerCase().includes('bronch'))) {
    respiratoryScore -= 12;
  }
  respiratoryScore = Math.max(35, Math.min(98, Math.round(respiratoryScore)));

  // -------------------------------------------------------------
  // 3. OVERALL HEALTH SCORE
  // -------------------------------------------------------------
  const weightedOverall = (
    cardioScore * 0.22 +
    metabolicScore * 0.22 +
    sleepScore * 0.18 +
    stressScore * 0.15 +
    fitnessScore * 0.13 +
    respiratoryScore * 0.10
  );
  const healthScore = Math.round(weightedOverall);
  const healthScoreDelta = Math.round((healthScore - 74) * 0.4 * 10) / 10;

  // Domain Helper for Status Level
  const getLevel = (score: number): HealthStatusLevel => {
    if (score >= 82) return 'optimal';
    if (score >= 70) return 'stable';
    if (score >= 55) return 'attention';
    return 'high-risk';
  };

  const getStatusLabel = (level: HealthStatusLevel): string => {
    switch (level) {
      case 'optimal': return 'Optimal';
      case 'stable': return 'Stable';
      case 'attention': return 'Attention';
      case 'high-risk': return 'Needs Intervention';
    }
  };

  // -------------------------------------------------------------
  // 4. ASSEMBLE DOMAIN OBJECTS
  // -------------------------------------------------------------
  const generateHistory = (current: number) => [
    Math.max(20, Math.min(100, current - 3)),
    Math.max(20, Math.min(100, current - 2)),
    Math.max(20, Math.min(100, current - 1)),
    Math.max(20, Math.min(100, current + 1)),
    Math.max(20, Math.min(100, current - 1)),
    current
  ];

  const domains: HealthDomainScore[] = [
    {
      id: 'cardiovascular',
      name: 'Cardiovascular',
      score: cardioScore,
      status: getLevel(cardioScore),
      statusLabel: getStatusLabel(getLevel(cardioScore)),
      icon: 'Heart',
      trend: cardioScore >= 75 ? 'up' : cardioScore >= 60 ? 'stable' : 'down',
      deltaPercent: Math.round((cardioScore - 75) * 0.3 * 10) / 10,
      history: generateHistory(cardioScore),
      description: `Calculated from ${form.systolicBp ? `BP ${form.systolicBp}/${form.diastolicBp || 80} mmHg` : 'modeled hemodynamics'}, resting HR ${form.restingHeartRate || 72} bpm, and weekly aerobic activity.`
    },
    {
      id: 'metabolic',
      name: 'Metabolic',
      score: metabolicScore,
      status: getLevel(metabolicScore),
      statusLabel: getStatusLabel(getLevel(metabolicScore)),
      icon: 'Dna',
      trend: metabolicScore >= 75 ? 'up' : metabolicScore >= 60 ? 'stable' : 'down',
      deltaPercent: Math.round((metabolicScore - 72) * 0.3 * 10) / 10,
      history: generateHistory(metabolicScore),
      description: `Derived from BMI ${bmi}, ${form.fastingGlucose ? `fasting glucose ${form.fastingGlucose} mg/dL` : 'dietary glycemic index'}, and exercise frequency.`
    },
    {
      id: 'respiratory',
      name: 'Respiratory',
      score: respiratoryScore,
      status: getLevel(respiratoryScore),
      statusLabel: getStatusLabel(getLevel(respiratoryScore)),
      icon: 'Wind',
      trend: 'stable',
      deltaPercent: 0.8,
      history: generateHistory(respiratoryScore),
      description: `Reflects SpO2 (${form.spO2 || 98}%), environmental particulate load (AQI ${effectiveAqi}), and thoracic endurance.`
    },
    {
      id: 'sleep',
      name: 'Sleep',
      score: sleepScore,
      status: getLevel(sleepScore),
      statusLabel: getStatusLabel(getLevel(sleepScore)),
      icon: 'Moon',
      trend: sleepScore >= 70 ? 'up' : 'down',
      deltaPercent: Math.round((form.sleepHours - 7.5) * 2.5 * 10) / 10,
      history: generateHistory(sleepScore),
      description: `Patient logs ${form.sleepHours}h mean nocturnal duration with ${form.sleepHours < 7.0 ? 'measurable slow-wave sleep deficit' : 'adequate restorative slow-wave architecture'}.`
    },
    {
      id: 'stress',
      name: 'Stress',
      score: stressScore,
      status: getLevel(stressScore),
      statusLabel: getStatusLabel(getLevel(stressScore)),
      icon: 'Brain',
      trend: stressScore >= 65 ? 'stable' : 'down',
      deltaPercent: Math.round((stressScore - 60) * 0.2 * 10) / 10,
      history: generateHistory(stressScore),
      description: `Evaluates autonomic sympathovagal balance, self-reported ${form.stressLevel} stress load, and recovery reserve.`
    },
    {
      id: 'fitness',
      name: 'Fitness',
      score: fitnessScore,
      status: getLevel(fitnessScore),
      statusLabel: getStatusLabel(getLevel(fitnessScore)),
      icon: 'Activity',
      trend: fitnessScore >= 70 ? 'up' : 'stable',
      deltaPercent: form.exerciseDaysPerWeek >= 3 ? 3.4 : -1.8,
      history: generateHistory(fitnessScore),
      description: `Tracks ${form.exerciseDaysPerWeek} structured workout sessions/wk and ${form.dailySteps || 6000} estimated daily steps.`
    }
  ];

  // -------------------------------------------------------------
  // 5. ORGAN NODES (FOR DIGITAL TWIN 3D/CANVAS VISUALIZATION)
  // -------------------------------------------------------------
  const organs: OrganNode[] = [
    {
      id: 'heart',
      name: 'Heart & Cardiopulmonary',
      system: 'Cardiovascular',
      healthPercent: cardioScore,
      status: getLevel(cardioScore),
      svgCoordinates: { x: 195, y: 155 },
      riskContribution: Math.round((100 - cardioScore) / 2),
      primaryMetrics: [
        { label: 'Resting HR', value: `${form.restingHeartRate || 74} bpm`, trend: (form.restingHeartRate || 74) > 80 ? 'Elevated' : 'Normal' },
        { label: 'HRV (RMSSD)', value: `${form.hrvRmssd || 40} ms`, trend: (form.hrvRmssd || 40) < 30 ? 'Suppressed' : 'Stable' },
        { label: 'BP Baseline', value: `${form.systolicBp || 122} / ${form.diastolicBp || 80} mmHg`, trend: (form.systolicBp || 122) > 130 ? 'Hypertensive' : 'Normotensive' },
        { label: 'Autonomic Dip', value: form.stressLevel === 'severe' ? '3.8%' : '10.5%', trend: form.stressLevel === 'severe' ? 'Blunted' : 'Healthy' },
      ],
      summary: `Cardiovascular dynamics reflect a ${getStatusLabel(getLevel(cardioScore)).toLowerCase()} state with ${form.exerciseDaysPerWeek} weekly training sessions.`
    },
    {
      id: 'lungs',
      name: 'Lungs & Airways',
      system: 'Respiratory',
      healthPercent: respiratoryScore,
      status: getLevel(respiratoryScore),
      svgCoordinates: { x: 215, y: 170 },
      riskContribution: 12,
      primaryMetrics: [
        { label: 'SpO2 Mean', value: `${form.spO2 || 98}%`, trend: 'Optimal' },
        { label: 'Resp Rate', value: '16 /min', trend: 'Resting' },
        { label: 'AQI Environment', value: `${effectiveAqi} AQI`, trend: effectiveAqi > 100 ? 'Poor ambient' : 'Clean' },
        { label: 'Airway Clearance', value: 'Nominal', trend: 'Resilient' },
      ],
      summary: `Respiratory tree operates efficiently with ${form.spO2 || 98}% ambient oxygenation.`
    },
    {
      id: 'brain',
      name: 'Brain & Autonomic Nervous System',
      system: 'Neurological & Psychosocial',
      healthPercent: stressScore,
      status: getLevel(stressScore),
      svgCoordinates: { x: 200, y: 55 },
      riskContribution: Math.round((100 - stressScore) * 0.4),
      primaryMetrics: [
        { label: 'Stress Load', value: `${form.stressLevel.toUpperCase()}`, trend: form.stressLevel === 'high' || form.stressLevel === 'severe' ? 'Adrenergic spike' : 'Balanced' },
        { label: 'Sleep Window', value: `${form.sleepHours} hrs/day`, trend: form.sleepHours < 7.0 ? 'Debt accumulated' : 'Optimal window' },
        { label: 'Cognitive Reserve', value: stressScore > 70 ? 'High' : 'Moderate', trend: 'Stable' },
        { label: 'Neurovascular Tone', value: 'Adequate', trend: 'Nominal' },
      ],
      summary: `Neuro-autonomic tone is driven by ${form.stressLevel} chronic stress and ${form.sleepHours}h average sleep.`
    },
    {
      id: 'liver',
      name: 'Liver, Pancreas & Gut',
      system: 'Metabolic & Digestive',
      healthPercent: metabolicScore,
      status: getLevel(metabolicScore),
      svgCoordinates: { x: 185, y: 220 },
      riskContribution: Math.round((100 - metabolicScore) * 0.45),
      primaryMetrics: [
        { label: 'Fasting Glucose', value: form.fastingGlucose ? `${form.fastingGlucose} mg/dL` : '96 mg/dL (Est)', trend: (form.fastingGlucose || 96) > 100 ? 'Pre-diabetic' : 'Euglycemic' },
        { label: 'HbA1c', value: form.hba1c ? `${form.hba1c}%` : '5.3% (Est)', trend: (form.hba1c || 5.3) >= 5.7 ? 'Elevated' : 'Normal' },
        { label: 'Dietary Score', value: `${form.dietQuality.toUpperCase()}`, trend: 'Nutritional baseline' },
        { label: 'HOMA-IR Proxy', value: (bmi > 27 || (form.fastingGlucose || 96) > 105) ? '2.4' : '1.3', trend: 'Insulin Sensitivity' },
      ],
      summary: `Hepatic and pancreatic signaling show ${getStatusLabel(getLevel(metabolicScore)).toLowerCase()} metabolic kinetics.`
    },
    {
      id: 'musculoskeletal',
      name: 'Musculoskeletal & Locomotor',
      system: 'Musculoskeletal',
      healthPercent: fitnessScore,
      status: getLevel(fitnessScore),
      svgCoordinates: { x: 165, y: 310 },
      riskContribution: 10,
      primaryMetrics: [
        { label: 'Weekly Sessions', value: `${form.exerciseDaysPerWeek} days`, trend: form.exerciseDaysPerWeek >= 3 ? 'Target achieved' : 'Sub-target' },
        { label: 'Daily Ambulation', value: `${form.dailySteps || 6500} steps`, trend: 'Consistent' },
        { label: 'Myokine Signaling', value: form.exerciseDaysPerWeek >= 3 ? 'Active' : 'Low baseline', trend: 'Protective' },
        { label: 'Postural Tone', value: 'Symmetric', trend: 'Good' },
      ],
      summary: `Locomotor reserve is sustained by ${form.exerciseDaysPerWeek} days of structured activity.`
    },
    {
      id: 'vascular',
      name: 'Microvascular & Endothelial',
      system: 'Vascular Network',
      healthPercent: Math.round((cardioScore + metabolicScore) / 2),
      status: getLevel(Math.round((cardioScore + metabolicScore) / 2)),
      svgCoordinates: { x: 230, y: 260 },
      riskContribution: 14,
      primaryMetrics: [
        { label: 'Vascular Compliance', value: cardioScore > 75 ? 'Elastic' : 'Elevated resistance', trend: 'Age-matched' },
        { label: 'Nitric Oxide Proxy', value: form.exerciseDaysPerWeek >= 3 ? 'High' : 'Moderate', trend: 'Shear stress' },
        { label: 'Microcirculation', value: 'Patent', trend: 'Normotensive' },
        { label: 'Systemic Marker', value: bmi > 28 ? 'Mild low-grade' : 'Minimal', trend: 'Inflammatory index' },
      ],
      summary: `Endothelial lining and peripheral microcirculation track combined cardiovascular-metabolic status.`
    }
  ];

  // -------------------------------------------------------------
  // 6. HEALTH RISK ITEMS & LONGITUDINAL TRAJECTORIES
  // -------------------------------------------------------------
  const calcRisk = (score: number, slope: number) => {
    const baseRisk = Math.max(12, Math.min(88, 100 - score + 5));
    const days30 = Math.min(95, Math.round(baseRisk + (slope * 1.5)));
    const days90 = Math.min(96, Math.round(baseRisk + (slope * 3.5)));
    const days180 = Math.min(98, Math.round(baseRisk + (slope * 6)));
    return {
      today: baseRisk,
      days30,
      days90,
      days180,
      lowerBound180: Math.max(5, days180 - 7),
      upperBound180: Math.min(99, days180 + 8)
    };
  };

  const metabolicTrajectory = calcRisk(metabolicScore, metabolicScore < 70 ? 1.4 : -0.5);
  const cardioTrajectory = calcRisk(cardioScore, cardioScore < 70 ? 1.2 : -0.4);
  const sleepTrajectory = calcRisk(sleepScore, sleepScore < 65 ? 1.6 : -0.6);
  const stressTrajectory = calcRisk(stressScore, stressScore < 60 ? 1.5 : -0.5);

  const risks: HealthRiskItem[] = [
    {
      id: 'metabolic',
      name: 'Metabolic Health Trajectory',
      scorePercent: metabolicTrajectory.today,
      status: getLevel(100 - metabolicTrajectory.today),
      trend: metabolicScore < 70 ? 'increasing' : 'stable',
      deltaPercent: metabolicScore < 70 ? 8.4 : -2.1,
      confidencePercent: confidence,
      primaryContributors: [
        `BMI: ${bmi} kg/m²`,
        form.fastingGlucose ? `Fasting Glucose ${form.fastingGlucose} mg/dL` : 'Standard glycemic proxy',
        `Diet quality: ${form.dietQuality}`,
        form.familyHistory.length > 0 ? `Family history: ${form.familyHistory.join(', ')}` : 'No hereditary risk reported'
      ],
      trajectory: metabolicTrajectory
    },
    {
      id: 'cardiovascular',
      name: 'Cardiovascular Hemodynamic Risk',
      scorePercent: cardioTrajectory.today,
      status: getLevel(100 - cardioTrajectory.today),
      trend: cardioScore < 70 ? 'increasing' : 'stable',
      deltaPercent: cardioScore < 70 ? 6.2 : -1.5,
      confidencePercent: Math.min(95, confidence + 2),
      primaryContributors: [
        form.systolicBp ? `Systolic blood pressure: ${form.systolicBp} mmHg` : 'Estimated arterial compliance',
        `Resting HR: ${form.restingHeartRate || 74} bpm`,
        `Aerobic frequency: ${form.exerciseDaysPerWeek} days/wk`,
        `Age cohort: ${form.age} years`
      ],
      trajectory: cardioTrajectory
    },
    {
      id: 'circadian_sleep',
      name: 'Circadian Sleep Debt Risk',
      scorePercent: sleepTrajectory.today,
      status: getLevel(100 - sleepTrajectory.today),
      trend: form.sleepHours < 7.0 ? 'increasing' : 'stable',
      deltaPercent: form.sleepHours < 7.0 ? 11.2 : -3.5,
      confidencePercent: 94,
      primaryContributors: [
        `Average sleep duration: ${form.sleepHours} hrs/night`,
        form.sleepHours < 7.0 ? `Deficit: ${Math.round((7.8 - form.sleepHours) * 10) / 10}h daily debt` : 'Adequate sleep duration',
        `Stress interference: ${form.stressLevel}`,
        'Circadian phase regularity'
      ],
      trajectory: sleepTrajectory
    },
    {
      id: 'autonomic_stress',
      name: 'Autonomic Stress Overdrive',
      scorePercent: stressTrajectory.today,
      status: getLevel(100 - stressTrajectory.today),
      trend: stressScore < 60 ? 'increasing' : 'stable',
      deltaPercent: stressScore < 60 ? 9.5 : -2.8,
      confidencePercent: 88,
      primaryContributors: [
        `Self-reported stress level: ${form.stressLevel}`,
        `HRV vagal proxy: ${form.hrvRmssd || 40} ms`,
        'Sympathetic daytime dominance',
        `Recovery window: ${form.sleepHours} hrs`
      ],
      trajectory: stressTrajectory
    }
  ];

  // -------------------------------------------------------------
  // 7. EXPLAINABLE AI (XAI / SHAP-STYLE FEATURE ATTRIBUTIONS)
  // -------------------------------------------------------------
  const xaiContributions: XaiFeatureContribution[] = [];

  // Sleep feature
  if (form.sleepHours < 6.5) {
    xaiContributions.push({
      featureName: `Truncated sleep duration (${form.sleepHours} hrs/night)`,
      contributionPercent: Math.round((7.5 - form.sleepHours) * 12),
      direction: 'risk_increasing',
      category: 'lifestyle',
      isModifiable: true
    });
  } else if (form.sleepHours >= 7.5) {
    xaiContributions.push({
      featureName: `Restorative sleep duration (${form.sleepHours} hrs/night)`,
      contributionPercent: -14,
      direction: 'protective',
      category: 'lifestyle',
      isModifiable: true
    });
  }

  // Exercise feature
  if (form.exerciseDaysPerWeek >= 4) {
    xaiContributions.push({
      featureName: `High regular physical activity (${form.exerciseDaysPerWeek} days/week)`,
      contributionPercent: -18,
      direction: 'protective',
      category: 'lifestyle',
      isModifiable: true
    });
  } else if (form.exerciseDaysPerWeek <= 1) {
    xaiContributions.push({
      featureName: `Sedentary physical activity pattern (${form.exerciseDaysPerWeek} days/week)`,
      contributionPercent: 16,
      direction: 'risk_increasing',
      category: 'lifestyle',
      isModifiable: true
    });
  }

  // BMI feature
  if (bmi >= 28) {
    xaiContributions.push({
      featureName: `Elevated BMI index (${bmi} kg/m²)`,
      contributionPercent: Math.round((bmi - 25) * 2.5),
      direction: 'risk_increasing',
      category: 'clinical',
      isModifiable: true
    });
  } else if (bmi <= 23.5) {
    xaiContributions.push({
      featureName: `Healthy lean mass & BMI (${bmi} kg/m²)`,
      contributionPercent: -11,
      direction: 'protective',
      category: 'clinical',
      isModifiable: false
    });
  }

  // Blood Pressure / Vitals feature
  if (form.systolicBp != null && form.systolicBp > 125) {
    xaiContributions.push({
      featureName: `Elevated systolic blood pressure (${form.systolicBp} mmHg)`,
      contributionPercent: Math.round((form.systolicBp - 120) * 1.1),
      direction: 'risk_increasing',
      category: 'clinical',
      isModifiable: true
    });
  }

  // Fasting glucose
  if (form.fastingGlucose != null && form.fastingGlucose > 100) {
    xaiContributions.push({
      featureName: `Impaired fasting blood glucose (${form.fastingGlucose} mg/dL)`,
      contributionPercent: 18,
      direction: 'risk_increasing',
      category: 'clinical',
      isModifiable: true
    });
  }

  // Stress
  if (form.stressLevel === 'high' || form.stressLevel === 'severe') {
    xaiContributions.push({
      featureName: `High chronic psychosocial stress (${form.stressLevel})`,
      contributionPercent: form.stressLevel === 'severe' ? 20 : 13,
      direction: 'risk_increasing',
      category: 'lifestyle',
      isModifiable: true
    });
  }

  // Diet
  if (form.dietQuality === 'optimal' || form.dietQuality === 'healthy') {
    xaiContributions.push({
      featureName: `Nutrient-dense anti-inflammatory dietary pattern (${form.dietQuality})`,
      contributionPercent: -13,
      direction: 'protective',
      category: 'lifestyle',
      isModifiable: true
    });
  }

  // Ensure we have at least 4-5 features
  if (xaiContributions.length < 4) {
    xaiContributions.push({
      featureName: `Demographic age-adjusted physiological baseline (${form.age}Y)`,
      contributionPercent: 8,
      direction: 'risk_increasing',
      category: 'clinical',
      isModifiable: false
    });
  }

  // -------------------------------------------------------------
  // 8. PERSONALIZED PREVENTIVE ROADMAP
  // -------------------------------------------------------------
  const preventionRoadmap: PreventionAction[] = [];
  const lowestDomain = [...domains].sort((a, b) => a.score - b.score)[0];

  if (lowestDomain.id === 'sleep') {
    preventionRoadmap.push({
      id: 'custom-act-1',
      priority: 1,
      title: `Extend Sleep Window to 7.8 Hours & Dark-Window Protocol`,
      category: 'sleep',
      rationale: `Currently averaging ${form.sleepHours}h sleep. Expanding sleep duration clears accumulated adenosine debt and stabilizes morning glycemic control.`,
      simulatedImpact: ['↓ 14% simulated metabolic risk', '↑ 18 pts sleep architecture recovery score'],
      monitoringRequirement: 'Continuous nocturnal wearable sleep stage logging',
      feasibility: 'High'
    });
  } else if (lowestDomain.id === 'stress') {
    preventionRoadmap.push({
      id: 'custom-act-1',
      priority: 1,
      title: 'Resonant Vagal Breathing & Micro-Recovery Breaks',
      category: 'stress',
      rationale: `High autonomic stress down-regulates HRV. 10 minutes of twice-daily 0.1 Hz resonant breathing stimulates baroreflex vagal reactivation.`,
      simulatedImpact: ['↑ 12 ms HRV RMSSD within 2 weeks', '↓ 8 bpm resting daytime tachycardia'],
      monitoringRequirement: 'Daily 10-minute biofeedback sessions via wearable sensor',
      feasibility: 'High'
    });
  } else if (lowestDomain.id === 'metabolic') {
    preventionRoadmap.push({
      id: 'custom-act-1',
      priority: 1,
      title: 'Low-Glycemic Mediterranean Fiber & Post-Meal Walks',
      category: 'nutrition',
      rationale: `Attenuates postprandial glucose surges and protects pancreatic beta-cell sensitivity in response to metabolic indicators.`,
      simulatedImpact: ['↓ 18% projected 180-day metabolic trajectory', 'Stabilized fasting insulin proxy'],
      monitoringRequirement: '15-minute post-dinner ambulation verified by step telemetry',
      feasibility: 'High'
    });
  } else if (lowestDomain.id === 'cardiovascular') {
    preventionRoadmap.push({
      id: 'custom-act-1',
      priority: 1,
      title: 'Zone-2 Aerobic Cardio & Endothelial Nitrate Nutrition',
      category: 'fitness',
      rationale: `Sustained low-intensity aerobic conditioning stimulates nitric oxide synthase, restoring arterial compliance and reducing systolic load.`,
      simulatedImpact: ['↓ 6 mmHg systolic resting blood pressure', '↓ 12% cardiovascular risk index'],
      monitoringRequirement: '3 weekly 40-minute Zone-2 heart rate locked cardio sessions',
      feasibility: 'High'
    });
  } else {
    preventionRoadmap.push({
      id: 'custom-act-1',
      priority: 1,
      title: 'Progressive Resistance Training & Daily Step Target (8,500+)',
      category: 'fitness',
      rationale: `Recruits GLUT-4 glucose transporters to skeletal muscle and sustains metabolic flexibility across all physiological axes.`,
      simulatedImpact: ['↑ 15% insulin receptor sensitivity', 'Maintained lean metabolic mass'],
      monitoringRequirement: 'Wearable daily step tracking + 2 weekly resistance sessions',
      feasibility: 'High'
    });
  }

  // Priority 2: General Synergistic Action
  preventionRoadmap.push({
    id: 'custom-act-2',
    priority: 2,
    title: 'Hydration Optimization & Evening Blue-Light Lockout',
    category: 'monitoring',
    rationale: `Maintaining 2.2L+ cellular hydration assists hepatic clearance, while locking screens 45 minutes before sleep restores endogenous melatonin secretion.`,
    simulatedImpact: ['Improved morning cognitive acuity', '↓ 4% systemic vascular resistance'],
    monitoringRequirement: 'Device blue-light filter schedule + hydration goal logging',
    feasibility: 'High'
  });

  // -------------------------------------------------------------
  // 9. EARLY WARNING ALERTS
  // -------------------------------------------------------------
  const alerts: EarlyWarningAlert[] = [];
  if (form.sleepHours < 6.0) {
    alerts.push({
      id: `alert-${Date.now()}-1`,
      severity: 'high_priority',
      title: 'Circadian Sleep Debt Threshold Exceeded',
      message: `Average sleep duration (${form.sleepHours}h) fell below the physiological recovery threshold (7.0h), compounding neuroendocrine stress.`,
      timestamp: 'Active insight',
      category: 'Sleep',
      read: false
    });
  }
  if (form.systolicBp != null && form.systolicBp >= 135) {
    alerts.push({
      id: `alert-${Date.now()}-2`,
      severity: 'attention',
      title: 'Elevated Systolic Blood Pressure Baseline',
      message: `Recorded systolic pressure of ${form.systolicBp} mmHg suggests stage 1 hypertensive vascular strain.`,
      timestamp: 'Clinical metric',
      category: 'Cardiovascular',
      read: false
    });
  }
  if (form.fastingGlucose != null && form.fastingGlucose >= 105) {
    alerts.push({
      id: `alert-${Date.now()}-3`,
      severity: 'attention',
      title: 'Fasting Blood Glucose Elevation',
      message: `Fasting blood glucose of ${form.fastingGlucose} mg/dL is within the impaired fasting corridor (100–125 mg/dL).`,
      timestamp: 'Metabolic panel',
      category: 'Metabolic',
      read: false
    });
  }
  if (alerts.length === 0) {
    alerts.push({
      id: `alert-${Date.now()}-default`,
      severity: 'positive',
      title: 'Twin Initialization Complete',
      message: `Dynamic physiological digital twin initialized with ${confidence}% confidence across all multimodal streams.`,
      timestamp: 'Just now',
      category: 'Digital Twin',
      read: false
    });
  }

  // -------------------------------------------------------------
  // 10. MULTIMODAL PILLARS
  // -------------------------------------------------------------
  const pillars: MultimodalPillar[] = [
    {
      id: 'clinical',
      name: 'Clinical Diagnostics & Labs',
      icon: 'FileText',
      completeness: hasClinicalLabs ? 88 : 35,
      confidence: hasClinicalLabs ? 92 : 45,
      lastUpdated: hasClinicalLabs ? 'Recently Synced' : 'Self-Reported Baseline',
      status: hasClinicalLabs ? 'active' : 'partial',
      sampleMetrics: [
        { name: 'Blood Pressure', value: form.systolicBp ? `${form.systolicBp}/${form.diastolicBp || 80} mmHg` : 'Not recorded', status: form.systolicBp && form.systolicBp > 130 ? 'attention' : 'stable' },
        { name: 'Fasting Glucose', value: form.fastingGlucose ? `${form.fastingGlucose} mg/dL` : 'Not tested', status: form.fastingGlucose && form.fastingGlucose > 100 ? 'attention' : 'stable' },
        { name: 'HbA1c', value: form.hba1c ? `${form.hba1c}%` : 'Not tested', status: 'stable' },
        { name: 'Lipids (TC/TG)', value: form.totalCholesterol ? `${form.totalCholesterol}/${form.triglycerides || 140}` : 'Not tested', status: 'stable' },
      ],
      description: hasClinicalLabs ? 'Venous panel and hemodynamic vital signs incorporated into bayesian twin state.' : 'Clinical blood laboratory values omitted; twin relying on surrogate biometric features.'
    },
    {
      id: 'wearables',
      name: 'Wearable Biosensor Telemetry',
      icon: 'Watch',
      completeness: form.hasWearables ? 94 : 0,
      confidence: form.hasWearables ? 95 : 0,
      lastUpdated: form.hasWearables ? 'Continuous stream' : 'Disconnected',
      status: form.hasWearables ? 'active' : 'partial',
      sampleMetrics: [
        { name: 'Resting Heart Rate', value: `${form.restingHeartRate || 74} bpm`, status: 'stable' },
        { name: 'HRV (RMSSD)', value: `${form.hrvRmssd || 38} ms`, status: (form.hrvRmssd || 38) < 28 ? 'attention' : 'stable' },
        { name: 'Daily Steps', value: `${form.dailySteps || 7200}`, status: 'stable' },
        { name: 'Sleep Duration', value: `${form.sleepHours} hrs`, status: form.sleepHours < 7 ? 'attention' : 'optimal' }
      ],
      description: form.hasWearables ? 'Continuous PPG, accelerometry, and autonomic HRV streams active.' : 'Wearable telemetry stream disabled; historical averages used.'
    },
    {
      id: 'contactless',
      name: 'Contactless Vision Telemetry',
      icon: 'Eye',
      completeness: form.hasContactless ? 85 : 0,
      confidence: form.hasContactless ? 88 : 0,
      lastUpdated: form.hasContactless ? 'Live 30 FPS' : 'Inactive',
      status: form.hasContactless ? 'active' : 'partial',
      sampleMetrics: [
        { name: 'Camera rPPG HR', value: `${form.restingHeartRate || 74} bpm`, status: 'stable' },
        { name: 'Respiratory Rate', value: '16 /min', status: 'optimal' },
        { name: 'Micro-Tremor Index', value: 'Low', status: 'optimal' },
      ],
      description: form.hasContactless ? 'Ambient camera remote photoplethysmography and facial micromotion tracking.' : 'Contactless optical sensor stream offline.'
    },
    {
      id: 'lifestyle',
      name: 'Lifestyle & Circadian Logging',
      icon: 'Activity',
      completeness: 92,
      confidence: 90,
      lastUpdated: 'Live self-report',
      status: 'active',
      sampleMetrics: [
        { name: 'Sleep Target', value: `${form.sleepHours}h avg`, status: form.sleepHours < 7 ? 'attention' : 'optimal' },
        { name: 'Exercise', value: `${form.exerciseDaysPerWeek} days/wk`, status: form.exerciseDaysPerWeek >= 3 ? 'optimal' : 'attention' },
        { name: 'Diet Quality', value: `${form.dietQuality.toUpperCase()}`, status: 'stable' },
        { name: 'Hydration', value: `${form.hydrationLiters} L/day`, status: 'optimal' }
      ],
      description: 'Comprehensive lifestyle survey, diet composition, sleep logging, and hydration habits.'
    },
    {
      id: 'environment',
      name: 'Environmental Exposure Telemetry',
      icon: 'CloudSun',
      completeness: 88,
      confidence: 86,
      lastUpdated: 'Synchronized with local stations',
      status: 'active',
      sampleMetrics: [
        { name: 'Ambient AQI', value: `${effectiveAqi} AQI`, status: effectiveAqi > 100 ? 'attention' : 'optimal' },
        { name: 'PM2.5 Estimate', value: `${Math.round(effectiveAqi * 0.45)} µg/m³`, status: effectiveAqi > 100 ? 'attention' : 'optimal' },
        { name: 'Location Type', value: `${form.locationType.toUpperCase()}`, status: 'stable' }
      ],
      description: `Hyperlocal environmental telemetry for ${form.locationType} sector.`
    },
    {
      id: 'omics',
      name: 'Multi-Omics & Molecular Panels',
      icon: 'Dna',
      completeness: form.multiOmicsMode === 'synthetic_demo' ? 78 : 0,
      confidence: form.multiOmicsMode === 'synthetic_demo' ? 82 : 0,
      lastUpdated: form.multiOmicsMode === 'synthetic_demo' ? 'Synthetic Demo Reference' : 'Unavailable',
      status: form.multiOmicsMode === 'synthetic_demo' ? 'active' : 'partial',
      sampleMetrics: [
        { name: 'Genomic PRS', value: form.multiOmicsMode === 'synthetic_demo' ? 'Standard Reference' : 'Unavailable', status: 'stable' },
        { name: 'Metabolomic Markers', value: form.multiOmicsMode === 'synthetic_demo' ? 'BCAA Reference' : 'Unavailable', status: 'stable' },
        { name: 'Microbiome Diversity', value: form.multiOmicsMode === 'synthetic_demo' ? 'Shannon 3.8' : 'Unavailable', status: 'stable' }
      ],
      description: form.multiOmicsMode === 'synthetic_demo' 
        ? 'High-density synthetic demonstration multi-omics layer mapped to demographic profile.'
        : 'Molecular omics omitted; twin operates purely on physiological, wearable, and clinical streams.'
    }
  ];

  // -------------------------------------------------------------
  // 11. ENVIRONMENTAL TELEMETRY OBJECT
  // -------------------------------------------------------------
  const environmental: EnvironmentalTelemetry = {
    aqi: effectiveAqi,
    pm25: Math.round(effectiveAqi * 0.45),
    temperatureCelsius: 23,
    humidityPercent: 54,
    uvIndex: 4,
    noiseDecibels: form.locationType === 'urban' ? 62 : 44,
    locationLabel: `${form.locationType.charAt(0).toUpperCase() + form.locationType.slice(1)} Ambient Sector`,
    impactStatement: effectiveAqi > 100
      ? `Particulate matter (AQI ${effectiveAqi}) contributes mild pulmonary oxidative burden.`
      : `Ambient environmental conditions present minimal biological stress to cardiopulmonary systems.`
  };

  // -------------------------------------------------------------
  // 12. PATIENT PROFILE OBJECT
  // -------------------------------------------------------------
  const patient: PatientProfile = {
    id: patientId,
    name: form.name.trim() || 'Custom Patient',
    age: Number(form.age) || 35,
    gender: form.gender,
    heightCm: Number(form.heightCm) || 170,
    weightKg: Number(form.weightKg) || 70,
    bmi,
    primaryCondition: form.primaryCondition || `${form.stressLevel.toUpperCase()} Stress Vector & Customized Bio-Twin`,
    bloodType: form.bloodType || 'O+',
    isSynthetic: false,
    phone: '+1 (555) 234-8901',
    createdDate: new Date().toISOString().split('T')[0],
    lastUpdated: 'Live digital twin',
    emergencyContact: {
      name: 'Designated Family Contact',
      relationship: 'Primary Relative',
      phone: '+1 (555) 987-6543',
      email: 'emergency.contact@example.com',
      notifyOnHighRisk: true
    },
    assignedDoctor: {
      name: 'Dr. Evelyn Vance, MD',
      hospital: 'Metropolitan University Health System',
      specialty: 'Internal Medicine & Critical Care',
      phone: '+1 (555) 345-6789',
      emrId: 'DOC-METRO-091'
    }
  };

  const tagline = `${form.gender === 'Female' ? 'Female' : 'Male'} Digital Twin (${form.age}Y) • ${form.stressLevel.charAt(0).toUpperCase() + form.stressLevel.slice(1)} Stress Baseline`;
  const focusArea = `${lowestDomain.name} Optimization & Lifestyle Counterfactuals`;

  return {
    patient,
    healthScore,
    healthScoreDelta,
    confidence,
    tagline,
    focusArea,
    domains,
    organs,
    pillars,
    environmental,
    risks,
    xaiContributions,
    alerts,
    preventionRoadmap
  };
}
