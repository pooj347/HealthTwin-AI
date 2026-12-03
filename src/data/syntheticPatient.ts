import {
  PatientProfile,
  HealthDomainScore,
  OrganNode,
  MultimodalPillar,
  EnvironmentalTelemetry,
  HealthRiskItem,
  EarlyWarningAlert,
  PreventionAction,
  XaiFeatureContribution
} from '../types/healthTwin';

export interface PatientDataBundle {
  patient: PatientProfile;
  healthScore: number;
  healthScoreDelta: number;
  confidence: number;
  tagline: string;
  focusArea: string;
  domains: HealthDomainScore[];
  organs: OrganNode[];
  pillars: MultimodalPillar[];
  environmental: EnvironmentalTelemetry;
  risks: HealthRiskItem[];
  xaiContributions: XaiFeatureContribution[];
  alerts: EarlyWarningAlert[];
  preventionRoadmap: PreventionAction[];
}

// -------------------------------------------------------------
// PATIENT 1: Aarav Kumar (42M) — Metabolic & Sleep Debt
// -------------------------------------------------------------
const AARAV_PATIENT: PatientProfile = {
  id: 'HT-8842-SYN',
  name: 'Aarav Kumar',
  age: 42,
  gender: 'Male',
  phone: '+91 98765-43210',
  heightCm: 172,
  weightKg: 86,
  bmi: 29.1,
  primaryCondition: 'Prediabetes Risk Vector & Subclinical Sleep Debt',
  bloodType: 'B+',
  isSynthetic: true,
  createdDate: '2026-03-15',
  lastUpdated: 'Just now (Live sync)',
  emergencyContact: {
    name: 'Pooja Kumar',
    relationship: 'Spouse',
    phone: '+91 98112-40918',
    email: 'pooja.kumar@example.com',
    notifyOnHighRisk: true
  },
  assignedDoctor: {
    name: 'Dr. Aris Thorne, MD',
    hospital: 'Apollo Heart Institute & Critical Care',
    specialty: 'Lead Cardiologist & Electrophysiologist',
    phone: '+91 11-2692-5858',
    emrId: 'DOC-APH-4482'
  }
};

const AARAV_DOMAINS: HealthDomainScore[] = [
  {
    id: 'cardiovascular',
    name: 'Cardiovascular',
    score: 81,
    status: 'stable',
    statusLabel: 'Stable',
    icon: 'Heart',
    trend: 'stable',
    deltaPercent: 0.8,
    history: [79, 80, 80, 81, 80, 81],
    description: 'Arterial elastance and nocturnal dipping show consistent autonomic stability with slight resting pulse elevation.'
  },
  {
    id: 'metabolic',
    name: 'Metabolic',
    score: 69,
    status: 'attention',
    statusLabel: 'Attention',
    icon: 'Dna',
    trend: 'down',
    deltaPercent: -3.5,
    history: [74, 73, 71, 70, 68, 69],
    description: 'Fasting glucose trajectory (108 mg/dL) and HbA1c 6.1% indicate early insulin receptor desensitization.'
  },
  {
    id: 'respiratory',
    name: 'Respiratory',
    score: 84,
    status: 'optimal',
    statusLabel: 'Good',
    icon: 'Wind',
    trend: 'stable',
    deltaPercent: 1.2,
    history: [82, 83, 82, 84, 83, 84],
    description: 'SpO2 remains consistent at 97-98% despite ambient PM2.5 exposure; alveolar clearance remains resilient.'
  },
  {
    id: 'sleep',
    name: 'Sleep',
    score: 57,
    status: 'high-risk',
    statusLabel: 'Needs Improvement',
    icon: 'Moon',
    trend: 'down',
    deltaPercent: -5.4,
    history: [68, 65, 62, 60, 58, 57],
    description: 'Average sleep duration 5.8h with delayed deep NREM phase and 38 min nocturnal fragmentation.'
  },
  {
    id: 'stress',
    name: 'Stress',
    score: 63,
    status: 'attention',
    statusLabel: 'Moderate',
    icon: 'Brain',
    trend: 'down',
    deltaPercent: -2.1,
    history: [68, 67, 65, 64, 62, 63],
    description: 'Low-frequency HRV dominance during daytime indicates sustained sympathetic nervous system activation.'
  },
  {
    id: 'fitness',
    name: 'Fitness',
    score: 74,
    status: 'stable',
    statusLabel: 'Good',
    icon: 'Activity',
    trend: 'up',
    deltaPercent: 4.8,
    history: [68, 70, 71, 72, 73, 74],
    description: 'Daily step average of 7,842 shows positive momentum, though resistance/zone-2 endurance training is below optimal.'
  }
];

const AARAV_ORGANS: OrganNode[] = [
  {
    id: 'heart',
    name: 'Heart & Cardiopulmonary',
    system: 'Cardiovascular',
    healthPercent: 81,
    status: 'stable',
    svgCoordinates: { x: 195, y: 155 },
    riskContribution: 18,
    primaryMetrics: [
      { label: 'Resting HR', value: '82 bpm', trend: 'Slightly elevated' },
      { label: 'HRV (RMSSD)', value: '42 ms', trend: 'Stable' },
      { label: 'BP Estimated', value: '128 / 84 mmHg', trend: 'Pre-hypertensive' },
      { label: 'Nocturnal Dip', value: '11.4%', trend: 'Normotensive dipping' },
    ],
    summary: 'Cardiovascular output is robust. Primary concern is elevated resting rate associated with sympathetic activation.'
  },
  {
    id: 'lungs',
    name: 'Lungs & Airways',
    system: 'Respiratory',
    healthPercent: 84,
    status: 'optimal',
    svgCoordinates: { x: 215, y: 170 },
    riskContribution: 12,
    primaryMetrics: [
      { label: 'SpO2 Mean', value: '97%', trend: 'Normal' },
      { label: 'Resp Rate', value: '16 /min', trend: 'Optimal' },
      { label: 'PM2.5 Exposure', value: 'High (88 µg/m³)', trend: 'Environmental load' },
      { label: 'FEV1 Proxy', value: '92% pred', trend: 'Within reference' },
    ],
    summary: 'Good baseline lung function. Ambient particulates present acute sub-inflammatory stress.'
  },
  {
    id: 'brain',
    name: 'Brain & Autonomic Nervous System',
    system: 'Neurological & Psychosocial',
    healthPercent: 63,
    status: 'attention',
    svgCoordinates: { x: 200, y: 55 },
    riskContribution: 19,
    primaryMetrics: [
      { label: 'Stress Biomarker', value: 'Moderate (63/100)', trend: 'Sustained sympathetic' },
      { label: 'Sleep Debt', value: '2.2 hrs/day', trend: 'Chronic deficit' },
      { label: 'Cognitive Fatigue', value: 'Mild-Moderate', trend: 'Afternoon spike' },
      { label: 'Circadian Phase', value: '+45 min delay', trend: 'Misaligned' },
    ],
    summary: 'Autonomic dysregulation from truncated sleep schedule exacerbates daytime cortisol and metabolic strain.'
  },
  {
    id: 'liver',
    name: 'Liver, Pancreas & Gut',
    system: 'Metabolic & Digestive',
    healthPercent: 69,
    status: 'attention',
    svgCoordinates: { x: 185, y: 220 },
    riskContribution: 34,
    primaryMetrics: [
      { label: 'Fasting Glucose', value: '108 mg/dL', trend: 'Impaired fasting' },
      { label: 'HbA1c', value: '6.1%', trend: 'Prediabetic corridor' },
      { label: 'HOMA-IR Proxy', value: '2.85', trend: 'Mild insulin resistance' },
      { label: 'Triglycerides', value: '172 mg/dL', trend: 'Elevated' },
    ],
    summary: 'Central driver of current health risks. Hepatic glucose overproduction and elevated postprandial glycemic spikes.'
  },
  {
    id: 'musculoskeletal',
    name: 'Musculoskeletal & Locomotor',
    system: 'Musculoskeletal',
    healthPercent: 74,
    status: 'stable',
    svgCoordinates: { x: 165, y: 310 },
    riskContribution: 9,
    primaryMetrics: [
      { label: 'Daily Step Avg', value: '7,842 steps', trend: 'Consistent (+18%)' },
      { label: 'Zone 2 Cardio', value: '45 min/week', trend: 'Below target 150m' },
      { label: 'Postural Balance', value: 'Slight anterior tilt', trend: 'Desk sedentary' },
      { label: 'Myokine Index', value: 'Modest', trend: 'Room for hypertrophy' },
    ],
    summary: 'Active ambulation protects peripheral glucose uptake, but resistance training volume is suboptimal.'
  },
  {
    id: 'vascular',
    name: 'Microvascular & Endothelial',
    system: 'Vascular Network',
    healthPercent: 77,
    status: 'stable',
    svgCoordinates: { x: 230, y: 260 },
    riskContribution: 8,
    primaryMetrics: [
      { label: 'Arterial Pulse Wave', value: 'Normal Morphology', trend: 'Class 2 contour' },
      { label: 'Nitric Oxide Proxy', value: 'Adequate', trend: 'Stable' },
      { label: 'Endothelial Score', value: '77 / 100', trend: 'Resilient' },
      { label: 'hs-CRP Marker', value: '2.4 mg/L', trend: 'Subclinical low-grade' },
    ],
    summary: 'Endothelial lining remains protected, but mild systemic inflammation warrants low-glycemic dietary intervention.'
  }
];

const AARAV_RISKS: HealthRiskItem[] = [
  {
    id: 'metabolic',
    name: 'Metabolic Deterioration Risk',
    scorePercent: 62,
    status: 'attention',
    trend: 'increasing',
    deltaPercent: 12,
    confidencePercent: 86,
    primaryContributors: ['Elevated fasting glucose (108 mg/dL)', 'Family history of T2D', 'Suboptimal sleep duration', 'High glycemic diet'],
    trajectory: {
      today: 62,
      days30: 65,
      days90: 67,
      days180: 71,
      upperBound180: 78,
      lowerBound180: 65,
    }
  },
  {
    id: 'cardiovascular',
    name: 'Cardiovascular Stress Risk',
    scorePercent: 48,
    status: 'stable',
    trend: 'stable',
    deltaPercent: 1.5,
    confidencePercent: 91,
    primaryContributors: ['Resting HR 82 bpm', 'Pre-hypertensive systolic baseline (128 mmHg)', 'Sympathetic daytime tone'],
    trajectory: {
      today: 48,
      days30: 49,
      days90: 51,
      days180: 53,
      upperBound180: 58,
      lowerBound180: 47,
    }
  },
  {
    id: 'respiratory',
    name: 'Respiratory Vulnerability',
    scorePercent: 31,
    status: 'optimal',
    trend: 'increasing',
    deltaPercent: 4.2,
    confidencePercent: 88,
    primaryContributors: ['Sustained ambient AQI 178', 'PM2.5 alveolar infiltration load'],
    trajectory: {
      today: 31,
      days30: 33,
      days90: 36,
      days180: 38,
      upperBound180: 44,
      lowerBound180: 32,
    }
  },
  {
    id: 'sleep_deterioration',
    name: 'Sleep & Circadian Deterioration',
    scorePercent: 67,
    status: 'high-risk',
    trend: 'increasing',
    deltaPercent: 15,
    confidencePercent: 94,
    primaryContributors: ['5.8 hr mean duration', 'High sleep fragmentation (38 min)', 'Evening screen circadian phase delay'],
    trajectory: {
      today: 67,
      days30: 70,
      days90: 74,
      days180: 78,
      upperBound180: 84,
      lowerBound180: 71,
    }
  },
  {
    id: 'stress_overload',
    name: 'Autonomic Stress Overdrive',
    scorePercent: 54,
    status: 'attention',
    trend: 'stable',
    deltaPercent: -1.0,
    confidencePercent: 89,
    primaryContributors: ['High LF/HF HRV ratio', 'Truncated recovery windows during workdays'],
    trajectory: {
      today: 54,
      days30: 55,
      days90: 56,
      days180: 58,
      upperBound180: 64,
      lowerBound180: 51,
    }
  }
];

// -------------------------------------------------------------
// PATIENT 2: Elena Rostova (38F) — Autonomic Burnout & HRV Crash
// -------------------------------------------------------------
const ELENA_PATIENT: PatientProfile = {
  id: 'HT-9104-SYN',
  name: 'Elena Rostova',
  age: 38,
  gender: 'Female',
  phone: '+1 (415) 890-2134',
  heightCm: 168,
  weightKg: 58,
  bmi: 20.5,
  primaryCondition: 'Sympathetic Autonomic Overdrive & Circadian Burnout',
  bloodType: 'A+',
  isSynthetic: true,
  createdDate: '2026-04-02',
  lastUpdated: 'Live sync',
  emergencyContact: {
    name: 'Dmitri Rostov',
    relationship: 'Brother',
    phone: '+1 (415) 762-9011',
    email: 'dmitri.r@example.com',
    notifyOnHighRisk: true
  },
  assignedDoctor: {
    name: 'Dr. Sarah Lin, MD, PhD',
    hospital: 'UCSF Medical Center - Neuro-Vascular Unit',
    specialty: 'Autonomic & Neuro-Cardiology',
    phone: '+1 (415) 353-1000',
    emrId: 'DOC-UCSF-9104'
  }
};

const ELENA_DOMAINS: HealthDomainScore[] = [
  {
    id: 'cardiovascular',
    name: 'Cardiovascular',
    score: 66,
    status: 'attention',
    statusLabel: 'Attention',
    icon: 'Heart',
    trend: 'down',
    deltaPercent: -4.2,
    history: [74, 72, 70, 68, 67, 66],
    description: 'Elevated daytime resting pulse (94 bpm) and nocturnal non-dipping pattern indicative of chronic adrenergic tone.'
  },
  {
    id: 'metabolic',
    name: 'Metabolic',
    score: 86,
    status: 'optimal',
    statusLabel: 'Good',
    icon: 'Dna',
    trend: 'stable',
    deltaPercent: 0.5,
    history: [85, 86, 85, 86, 86, 86],
    description: 'Fasting glucose 88 mg/dL and HbA1c 5.1% show excellent insulin sensitivity and efficient hepatic clearance.'
  },
  {
    id: 'respiratory',
    name: 'Respiratory',
    score: 91,
    status: 'optimal',
    statusLabel: 'Excellent',
    icon: 'Wind',
    trend: 'stable',
    deltaPercent: 1.0,
    history: [89, 90, 90, 91, 91, 91],
    description: 'SpO2 consistent at 99%, rapid recovery kinetics, and excellent thoracic expansion reserve.'
  },
  {
    id: 'sleep',
    name: 'Sleep',
    score: 48,
    status: 'high-risk',
    statusLabel: 'Severe Deficit',
    icon: 'Moon',
    trend: 'down',
    deltaPercent: -8.1,
    history: [62, 58, 55, 52, 50, 48],
    description: 'Averaging only 4.9h sleep per night with sleep onset latency >45 min and minimal REM restorative epochs.'
  },
  {
    id: 'stress',
    name: 'Stress',
    score: 42,
    status: 'high-risk',
    statusLabel: 'Severe Load',
    icon: 'Brain',
    trend: 'down',
    deltaPercent: -9.5,
    history: [56, 52, 49, 46, 44, 42],
    description: 'HRV RMSSD collapsed to 21 ms. Sustained hypothalamic-pituitary-adrenal (HPA) axis hyperactivation.'
  },
  {
    id: 'fitness',
    name: 'Fitness',
    score: 82,
    status: 'stable',
    statusLabel: 'High',
    icon: 'Activity',
    trend: 'stable',
    deltaPercent: 0.2,
    history: [80, 81, 82, 82, 82, 82],
    description: 'Maintains 9,200 daily steps and regular Pilates, though high training frequency without sleep recovery causes overtraining.'
  }
];

const ELENA_ORGANS: OrganNode[] = [
  {
    id: 'heart',
    name: 'Heart & Cardiopulmonary',
    system: 'Cardiovascular',
    healthPercent: 66,
    status: 'attention',
    svgCoordinates: { x: 195, y: 155 },
    riskContribution: 31,
    primaryMetrics: [
      { label: 'Resting HR', value: '94 bpm', trend: 'Tachycardic baseline' },
      { label: 'HRV (RMSSD)', value: '21 ms', trend: 'Suppressed vagal tone' },
      { label: 'BP Estimated', value: '116 / 78 mmHg', trend: 'Optimal peripheral vascular' },
      { label: 'Nocturnal Dip', value: '4.2%', trend: 'Blunted non-dipping' },
    ],
    summary: 'Cardiovascular system is under high sympathetic overdrive from severe sleep curtailment and work stressors.'
  },
  {
    id: 'lungs',
    name: 'Lungs & Airways',
    system: 'Respiratory',
    healthPercent: 91,
    status: 'optimal',
    svgCoordinates: { x: 215, y: 170 },
    riskContribution: 6,
    primaryMetrics: [
      { label: 'SpO2 Mean', value: '99%', trend: 'Optimal' },
      { label: 'Resp Rate', value: '18 /min', trend: 'Rapid shallow baseline' },
      { label: 'PM2.5 Exposure', value: 'Low (22 µg/m³)', trend: 'Clean indoor filter' },
      { label: 'FEV1 Proxy', value: '98% pred', trend: 'Normal' },
    ],
    summary: 'Pulmonary reserve is exceptionally strong with clean environmental baseline.'
  },
  {
    id: 'brain',
    name: 'Brain & Autonomic Nervous System',
    system: 'Neurological & Psychosocial',
    healthPercent: 42,
    status: 'high-risk',
    svgCoordinates: { x: 200, y: 55 },
    riskContribution: 44,
    primaryMetrics: [
      { label: 'Stress Biomarker', value: 'High (82/100)', trend: 'HPA Axis exhaustion' },
      { label: 'Sleep Debt', value: '3.1 hrs/day', trend: 'Severe cumulative' },
      { label: 'Cognitive Fatigue', value: 'High', trend: 'Pre-frontal depletion' },
      { label: 'Salivary Cortisol', value: 'Elevated Evening', trend: 'Inverted diurnal curve' },
    ],
    summary: 'Primary driver of twin distress. Chronic sleep truncation (<5h) and continuous autonomic hyper-arousal.'
  },
  {
    id: 'liver',
    name: 'Liver, Pancreas & Gut',
    system: 'Metabolic & Digestive',
    healthPercent: 86,
    status: 'optimal',
    svgCoordinates: { x: 185, y: 220 },
    riskContribution: 8,
    primaryMetrics: [
      { label: 'Fasting Glucose', value: '88 mg/dL', trend: 'Optimal glucose' },
      { label: 'HbA1c', value: '5.1%', trend: 'Optimal normal' },
      { label: 'HOMA-IR Proxy', value: '1.2', trend: 'Insulin sensitive' },
      { label: 'Triglycerides', value: '82 mg/dL', trend: 'Optimal' },
    ],
    summary: 'Metabolic pathways remain highly resilient and insulin-sensitive despite sleep deprivation.'
  },
  {
    id: 'musculoskeletal',
    name: 'Musculoskeletal & Locomotor',
    system: 'Musculoskeletal',
    healthPercent: 82,
    status: 'optimal',
    svgCoordinates: { x: 165, y: 310 },
    riskContribution: 7,
    primaryMetrics: [
      { label: 'Daily Step Avg', value: '9,240 steps', trend: 'High activity' },
      { label: 'Core Stability', value: 'Optimal', trend: 'Pilates trained' },
      { label: 'Recovery Score', value: 'Poor (41%)', trend: 'Central fatigue' },
      { label: 'Myokine Index', value: 'High', trend: 'Favorable lean mass' },
    ],
    summary: 'Excellent musculoskeletal conditioning, but central nervous system recovery lag limits athletic output.'
  },
  {
    id: 'vascular',
    name: 'Microvascular & Endothelial',
    system: 'Vascular Network',
    healthPercent: 84,
    status: 'optimal',
    svgCoordinates: { x: 230, y: 260 },
    riskContribution: 4,
    primaryMetrics: [
      { label: 'Arterial Pulse Wave', value: 'Elastic Contour', trend: 'Flexible' },
      { label: 'Nitric Oxide Proxy', value: 'High', trend: 'Protective' },
      { label: 'Endothelial Score', value: '88 / 100', trend: 'Youthful' },
      { label: 'hs-CRP Marker', value: '0.8 mg/L', trend: 'Minimal baseline' },
    ],
    summary: 'Endothelial and vascular lining show youthful elasticity with no signs of atherosclerotic stiffening.'
  }
];

const ELENA_RISKS: HealthRiskItem[] = [
  {
    id: 'autonomic_burnout',
    name: 'Autonomic Exhaustion & Burnout',
    scorePercent: 68,
    status: 'high-risk',
    trend: 'increasing',
    deltaPercent: 18,
    confidencePercent: 93,
    primaryContributors: ['HRV RMSSD collapsed to 21 ms', '4.9h mean sleep duration', 'Inverted evening cortisol surge', 'Resting HR 94 bpm'],
    trajectory: {
      today: 68,
      days30: 72,
      days90: 76,
      days180: 79,
      upperBound180: 86,
      lowerBound180: 72,
    }
  },
  {
    id: 'cardiovascular',
    name: 'Cardiovascular Sympathetic Load',
    scorePercent: 52,
    status: 'attention',
    trend: 'increasing',
    deltaPercent: 8.5,
    confidencePercent: 90,
    primaryContributors: ['Tachycardic resting baseline', 'Blunted nocturnal dipping (4.2%)', 'High LF/HF autonomic ratio'],
    trajectory: {
      today: 52,
      days30: 55,
      days90: 58,
      days180: 62,
      upperBound180: 69,
      lowerBound180: 54,
    }
  },
  {
    id: 'metabolic',
    name: 'Metabolic Deterioration Risk',
    scorePercent: 24,
    status: 'optimal',
    trend: 'stable',
    deltaPercent: 0.2,
    confidencePercent: 88,
    primaryContributors: ['Optimal HbA1c 5.1%', 'High insulin sensitivity', 'Clean nutritional intake'],
    trajectory: {
      today: 24,
      days30: 25,
      days90: 26,
      days180: 28,
      upperBound180: 34,
      lowerBound180: 22,
    }
  },
  {
    id: 'sleep_deterioration',
    name: 'Severe Circadian Dysregulation',
    scorePercent: 74,
    status: 'high-risk',
    trend: 'increasing',
    deltaPercent: 22,
    confidencePercent: 96,
    primaryContributors: ['Sleep onset latency 48 min', 'Nightly awakenings', 'Late-night blue-light screen exposure'],
    trajectory: {
      today: 74,
      days30: 77,
      days90: 81,
      days180: 84,
      upperBound180: 90,
      lowerBound180: 76,
    }
  },
  {
    id: 'respiratory',
    name: 'Respiratory Vulnerability',
    scorePercent: 18,
    status: 'optimal',
    trend: 'stable',
    deltaPercent: 0.1,
    confidencePercent: 92,
    primaryContributors: ['High VO2 max baseline', 'SpO2 99% optimal'],
    trajectory: {
      today: 18,
      days30: 18,
      days90: 19,
      days180: 20,
      upperBound180: 26,
      lowerBound180: 15,
    }
  }
];

// -------------------------------------------------------------
// PATIENT 3: Marcus Chen (56M) — Cardiopulmonary & Vascular Vector
// -------------------------------------------------------------
const MARCUS_PATIENT: PatientProfile = {
  id: 'HT-7431-SYN',
  name: 'Marcus Chen',
  age: 56,
  gender: 'Male',
  phone: '+1 (206) 555-0198',
  heightCm: 178,
  weightKg: 85,
  bmi: 26.8,
  primaryCondition: 'Arterial Stiffness, Hypertension & Environmental Particulate Sensitivity',
  bloodType: 'O+',
  isSynthetic: true,
  createdDate: '2026-02-10',
  lastUpdated: 'Live sync',
  emergencyContact: {
    name: 'Vivian Chen',
    relationship: 'Daughter',
    phone: '+1 (206) 555-8842',
    email: 'vivian.chen@example.com',
    notifyOnHighRisk: true
  },
  assignedDoctor: {
    name: 'Dr. Robert Henderson, FACC',
    hospital: 'Swedish Heart & Vascular Institute',
    specialty: 'Cardiovascular Intervention & Critical Care',
    phone: '+1 (206) 386-6000',
    emrId: 'DOC-SHV-3319'
  }
};

const MARCUS_DOMAINS: HealthDomainScore[] = [
  {
    id: 'cardiovascular',
    name: 'Cardiovascular',
    score: 64,
    status: 'high-risk',
    statusLabel: 'Attention',
    icon: 'Heart',
    trend: 'down',
    deltaPercent: -4.8,
    history: [71, 69, 67, 65, 64, 64],
    description: 'Stage 1 hypertension baseline (138/88 mmHg) with elevated pulse wave velocity indicating increased central arterial stiffness.'
  },
  {
    id: 'metabolic',
    name: 'Metabolic',
    score: 72,
    status: 'stable',
    statusLabel: 'Moderate',
    icon: 'Dna',
    trend: 'stable',
    deltaPercent: 0.3,
    history: [73, 72, 72, 73, 72, 72],
    description: 'Fasting glucose 102 mg/dL, HbA1c 5.8% (mild prediabetic range), stable hepatic enzymes.'
  },
  {
    id: 'respiratory',
    name: 'Respiratory',
    score: 68,
    status: 'attention',
    statusLabel: 'Vulnerable',
    icon: 'Wind',
    trend: 'down',
    deltaPercent: -3.2,
    history: [74, 72, 70, 69, 68, 68],
    description: 'Mild bronchospasm susceptibility under elevated ambient AQI; SpO2 spot checks average 95-96%.'
  },
  {
    id: 'sleep',
    name: 'Sleep',
    score: 65,
    status: 'stable',
    statusLabel: 'Moderate',
    icon: 'Moon',
    trend: 'stable',
    deltaPercent: 0.4,
    history: [64, 65, 64, 65, 65, 65],
    description: 'Averages 6.6h sleep; mild positional obstructive hypopnea detected during REM phases.'
  },
  {
    id: 'stress',
    name: 'Stress',
    score: 70,
    status: 'stable',
    statusLabel: 'Stable',
    icon: 'Brain',
    trend: 'stable',
    deltaPercent: 1.1,
    history: [68, 69, 70, 70, 69, 70],
    description: 'Good psychological coping mechanisms; sympathetic reactivity is moderate.'
  },
  {
    id: 'fitness',
    name: 'Fitness',
    score: 62,
    status: 'attention',
    statusLabel: 'Suboptimal',
    icon: 'Activity',
    trend: 'down',
    deltaPercent: -2.0,
    history: [66, 65, 64, 63, 62, 62],
    description: 'Daily steps average 4,820; joint stiffness in knees limits high-impact ambulation.'
  }
];

const MARCUS_ORGANS: OrganNode[] = [
  {
    id: 'heart',
    name: 'Heart & Cardiopulmonary',
    system: 'Cardiovascular',
    healthPercent: 64,
    status: 'high-risk',
    svgCoordinates: { x: 195, y: 155 },
    riskContribution: 38,
    primaryMetrics: [
      { label: 'Resting HR', value: '74 bpm', trend: 'Normal' },
      { label: 'HRV (RMSSD)', value: '34 ms', trend: 'Moderate for age' },
      { label: 'BP Baseline', value: '138 / 88 mmHg', trend: 'Stage 1 Hypertensive' },
      { label: 'Pulse Wave Velocity', value: '9.8 m/s', trend: 'Arterial stiffness' },
    ],
    summary: 'Primary clinical focus. Elevated systolic and diastolic loads increase left ventricular afterload.'
  },
  {
    id: 'lungs',
    name: 'Lungs & Airways',
    system: 'Respiratory',
    healthPercent: 68,
    status: 'attention',
    svgCoordinates: { x: 215, y: 170 },
    riskContribution: 24,
    primaryMetrics: [
      { label: 'SpO2 Mean', value: '95%', trend: 'Sub-optimal' },
      { label: 'Resp Rate', value: '17 /min', trend: 'Normal' },
      { label: 'Airway Resistance', value: 'Mild increase', trend: 'Pollution triggered' },
      { label: 'FEV1 / FVC', value: '76%', trend: 'Borderline obstructive' },
    ],
    summary: 'Bronchial epithelium is vulnerable to ambient particulate spikes (PM2.5).'
  },
  {
    id: 'brain',
    name: 'Brain & Autonomic Nervous System',
    system: 'Neurological & Psychosocial',
    healthPercent: 70,
    status: 'stable',
    svgCoordinates: { x: 200, y: 55 },
    riskContribution: 12,
    primaryMetrics: [
      { label: 'Stress Score', value: '45 / 100', trend: 'Controlled' },
      { label: 'Cerebrovascular Index', value: 'Moderate', trend: 'Pulsatile dampening needed' },
      { label: 'Sleep Efficiency', value: '78%', trend: 'Moderate' },
      { label: 'Cognitive Score', value: 'High', trend: 'Resilient' },
    ],
    summary: 'Neurological parameters are stable. Primary need is controlling systolic peaks to protect microvasculature.'
  },
  {
    id: 'liver',
    name: 'Liver, Pancreas & Gut',
    system: 'Metabolic & Digestive',
    healthPercent: 72,
    status: 'stable',
    svgCoordinates: { x: 185, y: 220 },
    riskContribution: 14,
    primaryMetrics: [
      { label: 'Fasting Glucose', value: '102 mg/dL', trend: 'Borderline impaired' },
      { label: 'HbA1c', value: '5.8%', trend: 'Early corridor' },
      { label: 'LDL-C', value: '138 mg/dL', trend: 'Atherogenic risk' },
      { label: 'Triglycerides', value: '164 mg/dL', trend: 'Mild elevation' },
    ],
    summary: 'Mild dyslipidemia and borderline glycemic control.'
  },
  {
    id: 'musculoskeletal',
    name: 'Musculoskeletal & Locomotor',
    system: 'Musculoskeletal',
    healthPercent: 62,
    status: 'attention',
    svgCoordinates: { x: 165, y: 310 },
    riskContribution: 8,
    primaryMetrics: [
      { label: 'Daily Step Avg', value: '4,820 steps', trend: 'Low mobility' },
      { label: 'Joint Score', value: 'Mild osteoarthritis', trend: 'Knee load' },
      { label: 'Grip Strength', value: '38 kg', trend: 'Normal for age' },
      { label: 'Low Impact Cardio', value: '30 min/week', trend: 'Needs expansion' },
    ],
    summary: 'Low daily step volume exacerbates peripheral vascular pooling; low-impact swimming or cycling indicated.'
  },
  {
    id: 'vascular',
    name: 'Microvascular & Endothelial',
    system: 'Vascular Network',
    healthPercent: 60,
    status: 'high-risk',
    svgCoordinates: { x: 230, y: 260 },
    riskContribution: 34,
    primaryMetrics: [
      { label: 'Arterial Compliance', value: 'Reduced', trend: 'Endothelial stiffening' },
      { label: 'hs-CRP Marker', value: '3.4 mg/L', trend: 'Vascular inflammatory load' },
      { label: 'Carotid Intima Media', value: '0.88 mm', trend: 'Mild thickening' },
      { label: 'Coronary Calcium Proxy', value: 'Agatston ~45', trend: 'Early calcification' },
    ],
    summary: 'Vascular network is the main risk driver requiring aggressive blood pressure and inflammatory optimization.'
  }
];

const MARCUS_RISKS: HealthRiskItem[] = [
  {
    id: 'cardiovascular_hypertension',
    name: 'Cardiovascular & Hypertensive Risk',
    scorePercent: 64,
    status: 'high-risk',
    trend: 'increasing',
    deltaPercent: 14,
    confidencePercent: 92,
    primaryContributors: ['138/88 mmHg baseline', 'hs-CRP 3.4 mg/L', 'Elevated arterial stiffness (PWV 9.8 m/s)', 'Sedentary ambulation (4.8k steps)'],
    trajectory: {
      today: 64,
      days30: 67,
      days90: 70,
      days180: 74,
      upperBound180: 81,
      lowerBound180: 68,
    }
  },
  {
    id: 'respiratory_environmental',
    name: 'Environmental Respiratory Vulnerability',
    scorePercent: 54,
    status: 'attention',
    trend: 'increasing',
    deltaPercent: 10,
    confidencePercent: 89,
    primaryContributors: ['AQI 178 particulate exposure', 'Borderline FEV1/FVC (76%)', 'SpO2 95%'],
    trajectory: {
      today: 54,
      days30: 56,
      days90: 59,
      days180: 62,
      upperBound180: 68,
      lowerBound180: 55,
    }
  },
  {
    id: 'metabolic',
    name: 'Metabolic Syndrome Progression',
    scorePercent: 44,
    status: 'stable',
    trend: 'stable',
    deltaPercent: 2.1,
    confidencePercent: 87,
    primaryContributors: ['HbA1c 5.8%', 'LDL-C 138 mg/dL', 'Triglycerides 164 mg/dL'],
    trajectory: {
      today: 44,
      days30: 45,
      days90: 47,
      days180: 49,
      upperBound180: 55,
      lowerBound180: 43,
    }
  },
  {
    id: 'sleep_deterioration',
    name: 'Sleep Architecture Fragmentation',
    scorePercent: 46,
    status: 'stable',
    trend: 'stable',
    deltaPercent: 1.0,
    confidencePercent: 91,
    primaryContributors: ['6.6h sleep duration', 'Mild positional hypopneas'],
    trajectory: {
      today: 46,
      days30: 47,
      days90: 48,
      days180: 50,
      upperBound180: 56,
      lowerBound180: 44,
    }
  },
  {
    id: 'stress_overload',
    name: 'Autonomic Strain',
    scorePercent: 38,
    status: 'optimal',
    trend: 'stable',
    deltaPercent: -0.5,
    confidencePercent: 88,
    primaryContributors: ['Good cognitive resilience', 'HRV RMSSD 34 ms'],
    trajectory: {
      today: 38,
      days30: 38,
      days90: 39,
      days180: 40,
      upperBound180: 46,
      lowerBound180: 34,
    }
  }
];

// Shared Pillars, Environmental, Alerts, Prevention for Aarav
export const MULTIMODAL_PILLARS: MultimodalPillar[] = [
  {
    id: 'clinical',
    name: 'Clinical EHR & Labs',
    icon: 'Stethoscope',
    completeness: 92,
    confidence: 92,
    lastUpdated: '12 days ago',
    status: 'active',
    description: 'Comprehensive metabolic panel, lipid subfractions, complete blood count, and physician clinical notes.',
    sampleMetrics: [
      { name: 'Blood Pressure', value: '128 / 84 mmHg', status: 'attention' },
      { name: 'Fasting Glucose', value: '108 mg/dL', status: 'attention' },
      { name: 'HbA1c', value: '6.1%', status: 'attention' },
      { name: 'Total Cholesterol', value: '210 mg/dL', status: 'stable' },
      { name: 'Hemoglobin', value: '14.8 g/dL', status: 'optimal' },
      { name: 'SpO2 Spot Check', value: '98%', status: 'optimal' },
    ]
  },
  {
    id: 'wearables',
    name: 'Wearable Biosensors',
    icon: 'Watch',
    completeness: 95,
    confidence: 95,
    lastUpdated: 'Live streaming',
    status: 'active',
    description: 'Continuous photoplethysmography (PPG), tri-axial accelerometer, dermal temperature, and sleep staging.',
    sampleMetrics: [
      { name: 'Heart Rate (Current)', value: '82 bpm', status: 'stable' },
      { name: 'Resting Heart Rate', value: '76 bpm', status: 'stable' },
      { name: 'HRV (RMSSD)', value: '42 ms', status: 'attention' },
      { name: 'Daily Steps', value: '7,842 steps', status: 'optimal' },
      { name: 'Sleep Duration', value: '5h 48m', status: 'high-risk' },
      { name: 'Active Energy', value: '480 kcal', status: 'optimal' },
    ]
  },
  {
    id: 'contactless',
    name: 'Contactless Biosensing',
    icon: 'Camera',
    completeness: 88,
    confidence: 88,
    lastUpdated: '3 minutes ago',
    status: 'active',
    description: 'Computer vision remote photoplethysmography (rPPG), micro-expression fatigue tracking, and posture kinematics.',
    sampleMetrics: [
      { name: 'Estimated HR (rPPG)', value: '80 bpm', status: 'stable' },
      { name: 'Respiratory Rate', value: '16 breaths/min', status: 'optimal' },
      { name: 'Facial Fatigue Index', value: 'Moderate (58%)', status: 'attention' },
      { name: 'Kinematic Movement', value: 'Normal stability', status: 'optimal' },
    ]
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle & Behavioral',
    icon: 'Utensils',
    completeness: 78,
    confidence: 78,
    lastUpdated: 'Today at 08:30',
    status: 'partial',
    description: 'Nutritional macro/micronutrient logs, circadian light exposure, work-rest ratios, and subjective recovery logs.',
    sampleMetrics: [
      { name: 'Sleep Regularity', value: '62 / 100', status: 'high-risk' },
      { name: 'Dietary Quality Index', value: '54 / 100 (High GI)', status: 'attention' },
      { name: 'Exercise Frequency', value: '2.5 sessions/week', status: 'attention' },
      { name: 'Subjective Stress', value: '7 / 10 (High)', status: 'attention' },
      { name: 'Hydration Level', value: '1.4 L (Suboptimal)', status: 'attention' },
    ]
  },
  {
    id: 'environment',
    name: 'Environmental Exposure',
    icon: 'CloudSun',
    completeness: 91,
    confidence: 91,
    lastUpdated: 'Live hyper-local',
    status: 'active',
    description: 'Geo-spatial telemetry, ambient air particulate sensors, meteorology, ultraviolet index, and acoustic noise load.',
    sampleMetrics: [
      { name: 'Air Quality Index (AQI)', value: '178 (Unhealthy)', status: 'high-risk' },
      { name: 'PM2.5 Concentration', value: '88 µg/m³', status: 'high-risk' },
      { name: 'Ambient Temp', value: '34°C', status: 'attention' },
      { name: 'Relative Humidity', value: '72%', status: 'stable' },
      { name: 'UV Index', value: '5.4 (Moderate)', status: 'stable' },
      { name: 'Acoustic Ambient', value: '64 dB', status: 'stable' },
    ]
  },
  {
    id: 'omics',
    name: 'Multi-Omics Molecular Profile',
    icon: 'Dna',
    completeness: 64,
    confidence: 64,
    lastUpdated: '45 days ago',
    status: 'partial',
    description: 'Targeted polygenic risk array, serum metabolomic fingerprinting, inflammatory proteome, and gut 16S microbiome.',
    sampleMetrics: [
      { name: 'Genomics (PRS-T2D)', value: '74th percentile', status: 'attention' },
      { name: 'Transcriptomics', value: 'IRS1 suppressed', status: 'attention' },
      { name: 'Proteomics (hs-CRP)', value: '2.4 mg/L', status: 'attention' },
      { name: 'Metabolomics (BCAA)', value: 'Elevated Val/Leu', status: 'attention' },
      { name: 'Microbiome Ratio', value: 'F/B 3.2 (Dysbiosis)', status: 'attention' },
    ]
  }
];

export const ENVIRONMENTAL_DATA: EnvironmentalTelemetry = {
  aqi: 178,
  pm25: 88,
  temperatureCelsius: 34,
  humidityPercent: 72,
  uvIndex: 5.4,
  noiseDecibels: 64,
  locationLabel: 'Urban Sector 4 (Industrial Corridor Boundary)',
  impactStatement: 'Elevated particulate exposure (PM2.5) combined with high thermal stress is contributing +8% to the respiratory-risk trajectory and accelerating low-grade systemic inflammation.'
};

export const XAI_CONTRIBUTIONS: XaiFeatureContribution[] = [
  { featureName: 'Elevated glucose trend & HbA1c', contributionPercent: 21, direction: 'risk_increasing', category: 'clinical', isModifiable: true },
  { featureName: 'Family history of metabolic disease', contributionPercent: 16, direction: 'risk_increasing', category: 'genomic', isModifiable: false },
  { featureName: 'Suboptimal physical activity volume', contributionPercent: 12, direction: 'risk_increasing', category: 'lifestyle', isModifiable: true },
  { featureName: 'Chronic sleep deficit & fragmentation', contributionPercent: 9, direction: 'risk_increasing', category: 'lifestyle', isModifiable: true },
  { featureName: 'Elevated BMI (29.1 kg/m²)', contributionPercent: 8, direction: 'risk_increasing', category: 'clinical', isModifiable: true },
  { featureName: 'Molecular markers (BCAA & hs-CRP)', contributionPercent: 7, direction: 'risk_increasing', category: 'genomic', isModifiable: true },
  { featureName: 'Consistent daily ambulation (7.8k steps)', contributionPercent: -11, direction: 'protective', category: 'lifestyle', isModifiable: true },
  { featureName: 'Normal respiratory reserve & SpO2', contributionPercent: -8, direction: 'protective', category: 'clinical', isModifiable: false },
];

export const EARLY_WARNING_ALERTS: EarlyWarningAlert[] = [
  {
    id: 'alert-1',
    severity: 'attention',
    title: 'Attention: Metabolic Risk Drift',
    message: 'Metabolic risk estimate increased by 12% over the recent monitoring period due to persistent postprandial glucose elevation.',
    timestamp: '2 hours ago',
    category: 'Metabolic',
    read: false,
  },
  {
    id: 'alert-2',
    severity: 'high_priority',
    title: 'High Priority: Sleep Deterioration Detected',
    message: 'Sleep duration fell below 6 hours for 5 consecutive nights with deep NREM phase reduction of 22%.',
    timestamp: '6 hours ago',
    category: 'Sleep',
    read: false,
  },
  {
    id: 'alert-3',
    severity: 'positive',
    title: 'Positive Trend: Physical Activity Improved',
    message: 'Daily step average increased by 18% over the past 14 days, providing modest protective buffering.',
    timestamp: '1 day ago',
    category: 'Fitness',
    read: true,
  }
];

export const PREVENTION_ROADMAP: PreventionAction[] = [
  {
    id: 'act-1',
    priority: 1,
    title: 'Improve Sleep Consistency & Restore 7.5h Window',
    category: 'sleep',
    rationale: 'Sleep irregularity and circadian fragmentation are the primary drivers of daytime cortisol spikes and peripheral insulin desensitization.',
    simulatedImpact: [
      '↓ 8% projected metabolic risk at 90 days',
      '↓ 14% autonomic stress index',
      '↑ 18% deep NREM restorative repair cycle'
    ],
    monitoringRequirement: 'Continuous wearable PPG + sleep stage epoch detection',
    feasibility: 'High'
  },
  {
    id: 'act-2',
    priority: 2,
    title: 'Increase Weekly Zone-2 Aerobic & Resistance Activity',
    category: 'fitness',
    rationale: 'Current step count is good, but lacks dedicated GLUT-4 transporter translocation stimulated by moderate resistance and 130 bpm cardio.',
    simulatedImpact: [
      '↓ 11% projected metabolic risk',
      '↓ 4 bpm resting heart rate',
      '↑ 12% skeletal muscle glucose uptake efficiency'
    ],
    monitoringRequirement: 'Target: 4 sessions/week (140 min total) verified via smartwatch heart rate zones',
    feasibility: 'High'
  },
  {
    id: 'act-3',
    priority: 3,
    title: 'Low-Glycemic Mediterranean Dietary Composition',
    category: 'nutrition',
    rationale: 'Replacing refined carbohydrates with high-polyphenol, dietary fiber, and healthy monounsaturated fats blunts postprandial glucose excursions.',
    simulatedImpact: [
      '↓ 13% projected metabolic risk',
      '↓ 0.3% projected HbA1c reduction within 120 days',
      '↓ hs-CRP low-grade vascular inflammatory index'
    ],
    monitoringRequirement: 'Continuous Glucose Monitor (CGM) or intermittent fasting capillary tracking',
    feasibility: 'Medium'
  },
  {
    id: 'act-4',
    priority: 4,
    title: 'Autonomic Stress Down-Regulation (HRV Biofeedback)',
    category: 'stress',
    rationale: 'High daytime LF/HF sympathetic dominance keeps baseline cortisol and hepatic glycogen release continuously primed.',
    simulatedImpact: [
      '↓ 6% projected cardiovascular stress',
      '↑ 15% root-mean-square of successive differences (HRV RMSSD)',
      'Improved nocturnal blood pressure dip'
    ],
    monitoringRequirement: 'Twice-daily 10-minute guided resonant frequency breathing (0.1 Hz)',
    feasibility: 'High'
  }
];

// -------------------------------------------------------------
// COMPLETE MULTI-PATIENT COHORT REGISTRY
// -------------------------------------------------------------
export const SYNTHETIC_PATIENTS: Record<string, PatientDataBundle> = {
  aarav: {
    patient: AARAV_PATIENT,
    healthScore: 78,
    healthScoreDelta: 4.2,
    confidence: 84,
    tagline: 'Prediabetes Risk Vector & Sleep Debt',
    focusArea: 'Metabolic & Glycemic Trajectory',
    domains: AARAV_DOMAINS,
    organs: AARAV_ORGANS,
    pillars: MULTIMODAL_PILLARS,
    environmental: ENVIRONMENTAL_DATA,
    risks: AARAV_RISKS,
    xaiContributions: XAI_CONTRIBUTIONS,
    alerts: EARLY_WARNING_ALERTS,
    preventionRoadmap: PREVENTION_ROADMAP,
  },
  elena: {
    patient: ELENA_PATIENT,
    healthScore: 71,
    healthScoreDelta: -3.8,
    confidence: 89,
    tagline: 'Severe Autonomic Burnout & Vagal Collapse',
    focusArea: 'Autonomic Nervous System & Sleep Recovery',
    domains: ELENA_DOMAINS,
    organs: ELENA_ORGANS,
    pillars: MULTIMODAL_PILLARS,
    environmental: {
      ...ENVIRONMENTAL_DATA,
      aqi: 42,
      pm25: 18,
      locationLabel: 'Suburban Green Zone (Low Ambient Load)',
      impactStatement: 'Ambient environmental load is minimal; autonomic dysregulation is primarily neurogenic and circadian-driven.'
    },
    risks: ELENA_RISKS,
    xaiContributions: [
      { featureName: 'Suppressed HRV (RMSSD 21 ms)', contributionPercent: 28, direction: 'risk_increasing', category: 'wearables' as any, isModifiable: true },
      { featureName: 'Severe sleep truncation (4.9h avg)', contributionPercent: 24, direction: 'risk_increasing', category: 'lifestyle', isModifiable: true },
      { featureName: 'Elevated resting tachycardia (94 bpm)', contributionPercent: 18, direction: 'risk_increasing', category: 'wearables' as any, isModifiable: true },
      { featureName: 'Optimal insulin sensitivity (HbA1c 5.1%)', contributionPercent: -15, direction: 'protective', category: 'clinical', isModifiable: false },
      { featureName: 'High baseline athletic volume (9.2k steps)', contributionPercent: -12, direction: 'protective', category: 'lifestyle', isModifiable: true },
    ],
    alerts: [
      {
        id: 'elena-alert-1',
        severity: 'high_priority',
        title: 'Critical: Sympathovagal Collapse Detected',
        message: 'Nocturnal HRV RMSSD fell to 21 ms with 4.2% blunted blood pressure dipping.',
        timestamp: '1 hour ago',
        category: 'Stress',
        read: false,
      },
      {
        id: 'elena-alert-2',
        severity: 'attention',
        title: 'Attention: Sleep Onset Latency > 45 Min',
        message: 'Late-night blue-light screen exposure delayed melatonin phase by 52 minutes.',
        timestamp: '5 hours ago',
        category: 'Sleep',
        read: false,
      }
    ],
    preventionRoadmap: [
      {
        id: 'elena-act-1',
        priority: 1,
        title: 'Resonant Frequency Breathing & Vagal Reactivation',
        category: 'stress',
        rationale: '0.1 Hz biofeedback breathing stimulates the baroreflex and restores parasympathetic tone.',
        simulatedImpact: ['↑ 18 ms HRV RMSSD within 14 days', '↓ 10 bpm daytime resting heart rate'],
        monitoringRequirement: 'Twice-daily 12-minute guided HRV biofeedback via smartwatch',
        feasibility: 'High'
      },
      {
        id: 'elena-act-2',
        priority: 2,
        title: 'Circadian Dark-Window & Sleep Extension to 7.5h',
        category: 'sleep',
        rationale: 'Rebuilding deep slow-wave epochs is essential to break chronic adrenergic over-activation.',
        simulatedImpact: ['↓ 26% projected autonomic burnout hazard', 'Improved morning cortisol awakening response'],
        monitoringRequirement: 'Sleep epoch tracking + blue-light filter lockout 60m before bed',
        feasibility: 'High'
      }
    ]
  },
  marcus: {
    patient: MARCUS_PATIENT,
    healthScore: 68,
    healthScoreDelta: -1.5,
    confidence: 86,
    tagline: 'Hypertension, Arterial Stiffness & PM2.5 Sensitivity',
    focusArea: 'Cardiovascular Hemodynamics & Endothelial Protection',
    domains: MARCUS_DOMAINS,
    organs: MARCUS_ORGANS,
    pillars: MULTIMODAL_PILLARS,
    environmental: {
      ...ENVIRONMENTAL_DATA,
      aqi: 184,
      pm25: 92,
      locationLabel: 'Harbor Industrial Port Sector',
      impactStatement: 'Severe particulate matter (PM2.5 92 µg/m³) directly induces microvascular endothelial vasoconstriction, elevating systolic blood pressure by an estimated 6-8 mmHg.'
    },
    risks: MARCUS_RISKS,
    xaiContributions: [
      { featureName: 'Elevated central systolic BP (138 mmHg)', contributionPercent: 24, direction: 'risk_increasing', category: 'clinical', isModifiable: true },
      { featureName: 'Increased pulse wave velocity (9.8 m/s)', contributionPercent: 19, direction: 'risk_increasing', category: 'clinical', isModifiable: true },
      { featureName: 'Elevated hs-CRP (3.4 mg/L vascular inflammation)', contributionPercent: 14, direction: 'risk_increasing', category: 'clinical', isModifiable: true },
      { featureName: 'Sedentary daily mobility (4,820 steps)', contributionPercent: 11, direction: 'risk_increasing', category: 'lifestyle', isModifiable: true },
      { featureName: 'Normal cognitive & stress resilience', contributionPercent: -9, direction: 'protective', category: 'lifestyle', isModifiable: false },
    ],
    alerts: [
      {
        id: 'marcus-alert-1',
        severity: 'high_priority',
        title: 'High Priority: Particulate Pollution Triggered BP Elevation',
        message: 'Current AQI 184 correlated with afternoon systolic surge reaching 144 mmHg.',
        timestamp: '3 hours ago',
        category: 'Cardiovascular',
        read: false,
      },
      {
        id: 'marcus-alert-2',
        severity: 'attention',
        title: 'Attention: Daily Ambulation Below 5,000 Steps',
        message: 'Low peripheral muscle pumping increases venous pooling and vascular resistance.',
        timestamp: '1 day ago',
        category: 'Fitness',
        read: true,
      }
    ],
    preventionRoadmap: [
      {
        id: 'marcus-act-1',
        priority: 1,
        title: 'HEPA Indoor Filtration & Pollution Avoidance Protocol',
        category: 'monitoring',
        rationale: 'Minimizing alveolar PM2.5 particulate infiltration immediately blunts endotoxemia and systemic vasoconstriction.',
        simulatedImpact: ['↓ 5 mmHg systolic pressure', '↓ hs-CRP inflammatory marker by 0.8 mg/L'],
        monitoringRequirement: 'Continuous indoor air quality sensors synced with digital twin',
        feasibility: 'High'
      },
      {
        id: 'marcus-act-2',
        priority: 2,
        title: 'Low-Impact Swimming & Endothelial Nitrate Nutrition',
        category: 'fitness',
        rationale: 'Buoyant aquatic exercise protects arthritic knees while stimulating shear-stress mediated nitric oxide release.',
        simulatedImpact: ['↓ 8% projected 180d cardiovascular risk', 'Improved pulse wave compliance'],
        monitoringRequirement: '3 weekly 35-min low-impact pool sessions verified by heart rate tracker',
        feasibility: 'High'
      }
    ]
  }
};

export const COHORT_LIST = [
  {
    id: 'aarav',
    name: 'Aarav Kumar',
    age: 42,
    gender: 'Male',
    bmi: 29.1,
    condition: 'Prediabetes Risk Vector & Sleep Debt',
    badge: 'Metabolic & Sleep',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    initials: 'AK',
    gradient: 'from-cyan-600 to-blue-600',
    keyMetric: 'Glucose 108 • HbA1c 6.1%'
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    age: 38,
    gender: 'Female',
    bmi: 20.5,
    condition: 'Sympathetic Autonomic Overdrive & Burnout',
    badge: 'Autonomic & HRV',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    initials: 'ER',
    gradient: 'from-purple-600 to-pink-600',
    keyMetric: 'HRV 21 ms • HR 94 bpm'
  },
  {
    id: 'marcus',
    name: 'Marcus Chen',
    age: 56,
    gender: 'Male',
    bmi: 26.8,
    condition: 'Arterial Stiffness & PM2.5 Sensitivity',
    badge: 'Cardiopulmonary & BP',
    badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
    initials: 'MC',
    gradient: 'from-rose-600 to-amber-600',
    keyMetric: 'BP 138/88 • AQI 184'
  }
];

// Default exports for initial bundle
export const DEMO_PATIENT: PatientProfile = SYNTHETIC_PATIENTS['aarav'].patient;
export const INITIAL_HEALTH_SCORE = SYNTHETIC_PATIENTS['aarav'].healthScore;
export const HEALTH_SCORE_DELTA = SYNTHETIC_PATIENTS['aarav'].healthScoreDelta;
export const TWIN_CONFIDENCE = SYNTHETIC_PATIENTS['aarav'].confidence;
export const HEALTH_DOMAINS = SYNTHETIC_PATIENTS['aarav'].domains;
export const ORGAN_NODES = SYNTHETIC_PATIENTS['aarav'].organs;
export const HEALTH_RISKS = SYNTHETIC_PATIENTS['aarav'].risks;
export const XAI_CONTRIBUTIONS_DEFAULT = SYNTHETIC_PATIENTS['aarav'].xaiContributions;
export const EARLY_WARNING_ALERTS_DEFAULT = SYNTHETIC_PATIENTS['aarav'].alerts;
export const PREVENTION_ROADMAP_DEFAULT = SYNTHETIC_PATIENTS['aarav'].preventionRoadmap;
