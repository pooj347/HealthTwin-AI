import { EvolutionMilestone } from '../types/healthTwin';

export const EVOLUTION_MILESTONES: EvolutionMilestone[] = [
  {
    id: 'evo-day-1',
    dayLabel: 'Day 1',
    relativeTime: '60 days ago',
    title: 'Baseline Twin Initialized',
    triggerSource: 'Electronic Health Record (EHR) & Standard Checkup',
    healthScoreDelta: 0,
    metabolicRiskDelta: 0,
    resultingHealthScore: 72,
    resultingRiskScore: 58,
    keyObservation: 'Initial twin model constructed from static clinical history, baseline anthropometrics (BMI 29.1), and routine office blood pressure (126/82).',
    details: 'Model initialized with wide uncertainty intervals due to absence of continuous biometric telemetry.'
  },
  {
    id: 'evo-day-7',
    dayLabel: 'Day 7',
    relativeTime: '53 days ago',
    title: 'Continuous Biosensor Feeds Connected',
    triggerSource: 'Smartwatch PPG & Accelerometer Stream',
    healthScoreDelta: -2,
    metabolicRiskDelta: +3,
    resultingHealthScore: 70,
    resultingRiskScore: 61,
    keyObservation: 'Real-time physiological stream revealed chronic sleep duration truncation (5.6h average) and elevated resting daytime heart rate (84 bpm).',
    details: 'Digital twin recalibrated baseline autonomic stress index upward, identifying nocturnal recovery deficits previously invisible in annual clinical visits.'
  },
  {
    id: 'evo-day-30',
    dayLabel: 'Day 30',
    relativeTime: '30 days ago',
    title: 'Nutritional Logging & Glycemic Index Sync',
    triggerSource: 'Digital Dietary Diary & Lifestyle App',
    healthScoreDelta: -2,
    metabolicRiskDelta: +3,
    resultingHealthScore: 68,
    resultingRiskScore: 64,
    keyObservation: 'Ingested 21 days of macronutrient distribution; identified high-glycemic afternoon snacks and irregular eating windows.',
    details: 'Simulated postprandial glucose excursions indicated recurrent subclinical glycemic spikes, increasing estimated beta-cell exhaustion factor.'
  },
  {
    id: 'evo-day-45',
    dayLabel: 'Day 45',
    relativeTime: '15 days ago',
    title: 'Venous Metabolic Lab Panel Integrated',
    triggerSource: 'Comprehensive Venous Blood Panel & HbA1c',
    healthScoreDelta: -1,
    metabolicRiskDelta: +4,
    resultingHealthScore: 67,
    resultingRiskScore: 68,
    keyObservation: 'Laboratory confirmation: Fasting blood glucose 108 mg/dL, HbA1c 6.1%, and hs-CRP 2.4 mg/L corroborated earlier algorithmic warnings.',
    details: 'Twin confidence surged from 71% to 82% as synthetic predictive estimates aligned with gold-standard laboratory chemistry.'
  },
  {
    id: 'evo-day-60',
    dayLabel: 'Day 60',
    relativeTime: '5 days ago',
    title: 'Targeted Multi-Omics Ingestion',
    triggerSource: 'Metabolomic Serum Mass Spec & Microbiome Array',
    healthScoreDelta: +3,
    metabolicRiskDelta: -2,
    resultingHealthScore: 70,
    resultingRiskScore: 66,
    keyObservation: 'Elevated circulating BCAAs confirmed mitochondrial substrate overload, but gut microbiome showed preserved butyrate-producing Lachnospiraceae.',
    details: 'Provided granular molecular targets for personalized dietary amino acid modulation and pre-biotic fiber optimization.'
  },
  {
    id: 'evo-current',
    dayLabel: 'Current State',
    relativeTime: 'Real-time Live Sync',
    title: 'Early Preventive Interventions Active',
    triggerSource: 'Multimodal Fusion Engine (All Streams Active)',
    healthScoreDelta: +8,
    metabolicRiskDelta: -4,
    resultingHealthScore: 78,
    resultingRiskScore: 62,
    keyObservation: 'Daily steps boosted to 7,842 (+18%), sleep consistency improved by 25 minutes, early preventive stabilizing trend initiated.',
    details: 'Twin continues to continuously sense, fuse, predict, and simulate optimal counterfactual interventions.'
  }
];
