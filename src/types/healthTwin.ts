export type HealthStatusLevel = 'optimal' | 'stable' | 'attention' | 'high-risk';

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  notifyOnHighRisk: boolean;
}

export interface AssignedDoctor {
  name: string;
  hospital: string;
  specialty: string;
  phone: string;
  emrId?: string;
}

export interface EmergencyIncident {
  id: string;
  patientId: string;
  patientName: string;
  timestamp: string;
  triggerReason: string;
  severity: 'CRITICAL_HIGH_RISK' | 'EMERGENCY_CODE_RED';
  vitalsSnapshot: {
    heartRate: number;
    systolicBp: number;
    diastolicBp: number;
    spO2: number;
    glucose?: number;
    cardiacRhythm?: string;
  };
  patientLocation: string;
  notifications: {
    patient: {
      name: string;
      phone: string;
      channel: 'SMS & Priority Alert';
      status: 'DELIVERED';
      deliveredAt: string;
      carrier: string;
      message: string;
    };
    relative: {
      name: string;
      relationship: string;
      phone: string;
      channel: 'SMS Priority Gateway';
      status: 'SENT' | 'DELIVERED';
      deliveredAt: string;
      carrier: string;
      message: string;
    };
    doctor: {
      name: string;
      hospital: string;
      specialty: string;
      phone: string;
      emrId: string;
      channel: 'Clinical SMS & EMR STAT';
      status: 'DELIVERED' | 'ACKNOWLEDGED';
      deliveredAt: string;
      carrier: string;
      ticketId: string;
      message: string;
    };
  };
}

export interface PatientProfile {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone?: string;
  heightCm: number;
  weightKg: number;
  bmi: number;
  primaryCondition: string;
  bloodType: string;
  isSynthetic: boolean;
  avatarUrl?: string;
  createdDate: string;
  lastUpdated: string;
  emergencyContact?: EmergencyContact;
  assignedDoctor?: AssignedDoctor;
}

export interface HealthDomainScore {
  id: string;
  name: string;
  score: number; // 0 - 100
  status: HealthStatusLevel;
  statusLabel: string;
  icon: string;
  trend: 'up' | 'down' | 'stable';
  deltaPercent: number;
  history: number[];
  description: string;
}

export interface OrganNode {
  id: string;
  name: string;
  system: string;
  healthPercent: number;
  status: HealthStatusLevel;
  primaryMetrics: { label: string; value: string; trend: string }[];
  riskContribution: number;
  summary: string;
  svgCoordinates: { x: number; y: number };
}

export interface MultimodalPillar {
  id: 'clinical' | 'wearable' | 'wearables' | 'contactless' | 'lifestyle' | 'environment' | 'omics';
  name: string;
  icon: string;
  completeness: number; // 0 - 100%
  confidence: number;   // 0 - 100%
  lastUpdated: string;
  status: 'active' | 'partial' | 'syncing';
  sampleMetrics: { name: string; value: string; status?: HealthStatusLevel }[];
  description: string;
}

export interface BiosensorStreamPoint {
  time: string;
  heartRate: number;
  hrv: number;
  steps: number;
  activeCalories: number;
  stressLevel: number;
}

export interface ContactlessTelemetry {
  isConnected: boolean;
  signalQualityPercent: number;
  estimatedHeartRate: number;
  respiratoryRate: number;
  fatigueIndex: 'Low' | 'Moderate' | 'High';
  movementStatus: 'Normal' | 'Restless' | 'Still';
  lastBufferTimestamp: string;
  confidenceScore: number;
}

export interface OmicsBiomarker {
  id: string;
  layer: 'genomics' | 'transcriptomics' | 'proteomics' | 'metabolomics' | 'microbiome';
  name: string;
  category: string;
  variantOrValue: string;
  referenceRange: string;
  clinicalSignificance: 'Elevated Risk' | 'Protective' | 'Normal' | 'Altered';
  impactPercent: number;
  associatedGenesOrMolecules?: string[];
  description: string;
}

export interface KnowledgeGraphNode {
  id: string;
  label: string;
  category: 'molecular' | 'pathway' | 'biomarker' | 'physiological' | 'risk';
  value: string;
  level: number;
  status: HealthStatusLevel;
  description: string;
}

export interface KnowledgeGraphLink {
  source: string;
  target: string;
  relation: string;
  contributionScore: number;
}

export interface EnvironmentalTelemetry {
  aqi: number;
  pm25: number; // ug/m3
  temperatureCelsius: number;
  humidityPercent: number;
  uvIndex: number;
  noiseDecibels: number;
  locationLabel: string;
  impactStatement: string;
}

export interface HealthRiskItem {
  id: string;
  name: string;
  scorePercent: number;
  status: HealthStatusLevel;
  trend: 'increasing' | 'stable' | 'decreasing';
  deltaPercent: number;
  confidencePercent: number;
  primaryContributors: string[];
  trajectory: {
    today: number;
    days30: number;
    days90: number;
    days180: number;
    upperBound180: number;
    lowerBound180: number;
  };
}

export interface SimulationParameters {
  sleepHours: number;        // 5.0 to 9.0
  exerciseDaysPerWeek: number; // 1 to 7
  dietQualityScore: number;    // 0 to 100 (Current = 45, Improved = 85)
  stressManagementLevel: number; // 0 to 100 (High stress = 25, Low stress = 85)
  hydrationLiters: number;    // 1.0 to 4.0
}

export interface SimulationResult {
  baselineRisk180d: number;
  simulatedRisk180d: number;
  deltaPoints: number;
  scenarios: {
    label: string;
    riskPercent: number;
    delta: number;
  }[];
  contributingFactors: {
    factor: string;
    impact: string;
    mechanism: string;
  }[];
  summaryRecommendation: string;
}

export interface PreventionAction {
  id: string;
  priority: number;
  title: string;
  category: 'sleep' | 'fitness' | 'nutrition' | 'stress' | 'monitoring';
  rationale: string;
  simulatedImpact: string[];
  monitoringRequirement: string;
  feasibility: 'High' | 'Medium';
}

export interface XaiFeatureContribution {
  featureName: string;
  contributionPercent: number;
  direction: 'risk_increasing' | 'protective';
  category: 'lifestyle' | 'clinical' | 'genomic' | 'environmental';
  isModifiable: boolean;
}

export interface EvolutionMilestone {
  id: string;
  dayLabel: string;
  relativeTime: string;
  title: string;
  triggerSource: string;
  healthScoreDelta: number;
  metabolicRiskDelta: number;
  resultingHealthScore: number;
  resultingRiskScore: number;
  keyObservation: string;
  details: string;
}

export interface EarlyWarningAlert {
  id: string;
  severity: 'attention' | 'high_priority' | 'positive';
  title: string;
  message: string;
  timestamp: string;
  category: string;
  read: boolean;
}
