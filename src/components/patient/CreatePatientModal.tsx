import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Activity,
  Heart,
  Moon,
  Zap,
  Sliders,
  Sparkles,
  FileText,
  Watch,
  CloudSun,
  Dna,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  Check
} from 'lucide-react';
import {
  NewPatientFormData,
  QUICK_DEMO_PRESET,
  calculateBmi
} from '../../engine/twinCalculationEngine';

interface CreatePatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: NewPatientFormData) => void;
  initialData?: NewPatientFormData | null;
  isEditing?: boolean;
}

const DEFAULT_FORM: NewPatientFormData = {
  name: '',
  age: 35,
  gender: 'Female',
  heightCm: 168,
  weightKg: 65,
  bloodType: 'O+',
  primaryCondition: '',
  medicalHistory: [],
  familyHistory: [],
  medications: '',
  sleepHours: 6.5,
  exerciseDaysPerWeek: 3,
  stressLevel: 'moderate',
  dietQuality: 'healthy',
  hydrationLiters: 2.0,
  systolicBp: null,
  diastolicBp: null,
  restingHeartRate: null,
  spO2: null,
  fastingGlucose: null,
  hba1c: null,
  totalCholesterol: null,
  triglycerides: null,
  ldlCholesterol: null,
  hasWearables: true,
  dailySteps: 7000,
  hrvRmssd: 42,
  hasContactless: true,
  locationType: 'urban',
  estimatedAqi: 55,
  multiOmicsMode: 'synthetic_demo'
};

const COMMON_MEDICAL_HISTORY = [
  'None / Healthy',
  'Mild Asthma',
  'Pre-hypertension',
  'Intermittent Migraines',
  'Seasonal Allergies',
  'Acid Reflux / GERD',
  'Previous Sports Injury'
];

const COMMON_FAMILY_HISTORY = [
  'No Known History',
  'Type 2 Diabetes',
  'Cardiovascular / CAD',
  'Hypertension',
  'Hyperlipidemia',
  'Osteoporosis'
];

export const CreatePatientModal: React.FC<CreatePatientModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isEditing = false
}) => {
  const [formData, setFormData] = useState<NewPatientFormData>(DEFAULT_FORM);
  const [activeTab, setActiveTab] = useState<'basics' | 'lifestyle' | 'clinical' | 'sensors'>('basics');
  const [customMedHistory, setCustomMedHistory] = useState('');
  const [customFamHistory, setCustomFamHistory] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData(initialData);
      } else {
        setFormData(DEFAULT_FORM);
      }
      setActiveTab('basics');
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const currentBmi = calculateBmi(formData.weightKg, formData.heightCm);

  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
    if (bmi < 25) return { label: 'Normal Weight', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' };
    if (bmi < 30) return { label: 'Overweight', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
    return { label: 'Obese Class', color: 'text-rose-400 bg-rose-500/10 border-rose-500/30' };
  };

  // Live Confidence Preview
  let estimatedConfidence = 96;
  const hasLabs = formData.fastingGlucose != null || formData.hba1c != null || formData.totalCholesterol != null;
  const hasVitals = formData.systolicBp != null || formData.restingHeartRate != null || formData.spO2 != null;
  if (!hasLabs) estimatedConfidence -= 16;
  if (!hasVitals) estimatedConfidence -= 8;
  if (!formData.hasWearables) estimatedConfidence -= 10;
  if (formData.multiOmicsMode === 'unavailable') estimatedConfidence -= 12;
  if (formData.estimatedAqi == null) estimatedConfidence -= 3;
  estimatedConfidence = Math.max(54, Math.min(98, estimatedConfidence));

  const handleQuickDemoClick = () => {
    setFormData({
      ...QUICK_DEMO_PRESET,
      id: formData.id // keep ID if editing
    });
  };

  const handleToggleHistory = (item: string, type: 'medical' | 'family') => {
    if (type === 'medical') {
      if (item === 'None / Healthy') {
        setFormData({ ...formData, medicalHistory: ['None / Healthy'] });
        return;
      }
      const existing = formData.medicalHistory.filter(h => h !== 'None / Healthy');
      if (existing.includes(item)) {
        setFormData({ ...formData, medicalHistory: existing.filter(h => h !== item) });
      } else {
        setFormData({ ...formData, medicalHistory: [...existing, item] });
      }
    } else {
      if (item === 'No Known History') {
        setFormData({ ...formData, familyHistory: ['No Known History'] });
        return;
      }
      const existing = formData.familyHistory.filter(h => h !== 'No Known History');
      if (existing.includes(item)) {
        setFormData({ ...formData, familyHistory: existing.filter(h => h !== item) });
      } else {
        setFormData({ ...formData, familyHistory: [...existing, item] });
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = formData.name.trim() || 'Judge Guest Patient';
    onSubmit({
      ...formData,
      name: finalName
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div
        className="w-full max-w-3xl my-6 rounded-3xl bg-slate-900 border border-cyan-500/40 shadow-2xl p-5 sm:p-7 space-y-5 text-slate-100 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
                {isEditing ? 'MODIFY PATIENT PROFILE' : 'DYNAMIC PATIENT SYNTHESIS'}
              </span>
              <span className="text-xs text-slate-400 font-mono">Live Demo Builder</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <User className="w-6 h-6 text-cyan-400" />
              <span>{isEditing ? `Edit & Rebuild: ${formData.name}` : 'Create New Digital Twin'}</span>
            </h2>
            <p className="text-xs text-slate-400">
              Build an individualized physiological model. Enter clinical or lifestyle parameters, or use Quick Demo for instant evaluation.
            </p>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            {/* Quick Demo Button for fast 30-sec judging */}
            <button
              type="button"
              onClick={handleQuickDemoClick}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-glow-cyan transition-all"
              title="Pre-fill realistic values in 1 second for live demo judging"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>⚡ Quick Demo Profile</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 bg-slate-950/70 p-1 rounded-2xl border border-slate-800 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('basics')}
            className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'basics'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>1. Demographics</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('lifestyle')}
            className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'lifestyle'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>2. Lifestyle</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('clinical')}
            className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'clinical'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>3. Labs & Vitals</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">Opt</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('sensors')}
            className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'sensors'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Watch className="w-3.5 h-3.5" />
            <span>4. Omics & Env</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">Opt</span>
          </button>
        </div>

        {/* Tab 1: Demographics & Medical History */}
        {activeTab === 'basics' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* Name */}
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Full Name / Judge Identifier *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Jane Smith or Judge 01"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>

              {/* Age */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Age (Years) *</label>
                <input
                  type="number"
                  min="18"
                  max="95"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 30 })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>

              {/* Gender */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Biological Sex *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-cyan-400 focus:outline-none"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Height */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Height (cm) *</label>
                <input
                  type="number"
                  min="120"
                  max="230"
                  value={formData.heightCm}
                  onChange={(e) => setFormData({ ...formData, heightCm: parseInt(e.target.value) || 165 })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>

              {/* Weight */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Weight (kg) *</label>
                <input
                  type="number"
                  min="35"
                  max="200"
                  value={formData.weightKg}
                  onChange={(e) => setFormData({ ...formData, weightKg: parseInt(e.target.value) || 60 })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Auto BMI Calculation Callout */}
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-mono font-bold text-sm">
                  BMI
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono font-bold text-white">{currentBmi} kg/m²</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${getBmiCategory(currentBmi).color}`}>
                      {getBmiCategory(currentBmi).label}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono">
                    Automatically computed from height and weight for metabolic vector modeling
                  </p>
                </div>
              </div>
            </div>

            {/* Medical History Tags */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span>Personal Medical History</span>
                <span className="text-[11px] text-slate-400 font-mono">Click to toggle</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {COMMON_MEDICAL_HISTORY.map((item) => {
                  const isSelected = formData.medicalHistory.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => handleToggleHistory(item, 'medical')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                        isSelected
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                          : 'bg-slate-950/80 text-slate-400 border border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {isSelected ? '✓ ' : ''}{item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Family History Tags */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span>Family History / Hereditary Predispositions</span>
                <span className="text-[11px] text-slate-400 font-mono">Click to toggle</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {COMMON_FAMILY_HISTORY.map((item) => {
                  const isSelected = formData.familyHistory.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => handleToggleHistory(item, 'family')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                        isSelected
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                          : 'bg-slate-950/80 text-slate-400 border border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {isSelected ? '✓ ' : ''}{item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Medications */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">
                Current Medications & Supplements (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Daily Multivitamin, Metformin 500mg, None"
                value={formData.medications}
                onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Tab 2: Lifestyle & Daily Habits */}
        {activeTab === 'lifestyle' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            {/* Sleep Slider */}
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-semibold text-slate-200">
                  <Moon className="w-4 h-4 text-amber-400" />
                  <span>Nightly Sleep Duration</span>
                </div>
                <span className="font-mono font-bold text-amber-300 text-sm">
                  {formData.sleepHours} hours / night
                </span>
              </div>
              <input
                type="range"
                min="4.0"
                max="10.0"
                step="0.2"
                value={formData.sleepHours}
                onChange={(e) => setFormData({ ...formData, sleepHours: parseFloat(e.target.value) })}
                className="w-full accent-amber-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>4.0h (Severe Deficit)</span>
                <span className="text-emerald-400 font-semibold">7.5 - 8.5h (Optimal SWS)</span>
                <span>10.0h</span>
              </div>
            </div>

            {/* Exercise Slider */}
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-semibold text-slate-200">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>Exercise / Activity Frequency</span>
                </div>
                <span className="font-mono font-bold text-emerald-300 text-sm">
                  {formData.exerciseDaysPerWeek} days / week
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="7"
                step="1"
                value={formData.exerciseDaysPerWeek}
                onChange={(e) => setFormData({ ...formData, exerciseDaysPerWeek: parseInt(e.target.value) })}
                className="w-full accent-emerald-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>0 days (Sedentary)</span>
                <span className="text-emerald-400 font-semibold">3-5 days (Active GLUT-4)</span>
                <span>7 days (Daily)</span>
              </div>
            </div>

            {/* Stress Level Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Self-Reported Chronic Stress Level
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { key: 'low', label: 'Low', desc: 'Calm & balanced', color: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10' },
                  { key: 'moderate', label: 'Moderate', desc: 'Normal workload', color: 'border-blue-500/40 text-blue-300 bg-blue-500/10' },
                  { key: 'high', label: 'High', desc: 'Sustained pressure', color: 'border-amber-500/40 text-amber-300 bg-amber-500/10' },
                  { key: 'severe', label: 'Severe', desc: 'Near burnout', color: 'border-rose-500/40 text-rose-300 bg-rose-500/10' },
                ].map((s) => (
                  <button
                    type="button"
                    key={s.key}
                    onClick={() => setFormData({ ...formData, stressLevel: s.key as any })}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      formData.stressLevel === s.key
                        ? `${s.color} font-bold shadow-sm ring-1 ring-cyan-400/40`
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs">{s.label}</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Diet & Hydration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Diet Quality */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Dietary Quality & Glycemic Profile
                </label>
                <select
                  value={formData.dietQuality}
                  onChange={(e) => setFormData({ ...formData, dietQuality: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none"
                >
                  <option value="poor">Refined Fast Food / High Glycemic</option>
                  <option value="average">Standard Mixed / Moderate</option>
                  <option value="healthy">Whole Foods / Low Refined Sugars</option>
                  <option value="optimal">Mediterranean / High Polyphenol & Fiber</option>
                </select>
              </div>

              {/* Hydration */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-300">Daily Hydration</span>
                  <span className="font-mono font-bold text-cyan-300">{formData.hydrationLiters} L / day</span>
                </div>
                <input
                  type="range"
                  min="0.8"
                  max="4.0"
                  step="0.2"
                  value={formData.hydrationLiters}
                  onChange={(e) => setFormData({ ...formData, hydrationLiters: parseFloat(e.target.value) })}
                  className="w-full accent-cyan-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>1.0 L</span>
                  <span className="text-cyan-400 font-semibold">2.5 L Target</span>
                  <span>4.0 L</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Optional Clinical Labs & Biometrics */}
        {activeTab === 'clinical' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-cyan-500/20 text-xs text-slate-300 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-cyan-300">Clinical fields are non-mandatory:</span>{' '}
                Leave any blank if unknown. The digital twin will infer surrogates from demographics and lifestyle, adjusting the{' '}
                <span className="font-mono text-cyan-300">Twin Confidence Score</span> accordingly.
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {/* Systolic BP */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Systolic BP (mmHg)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 120 (Optimal)"
                  value={formData.systolicBp ?? ''}
                  onChange={(e) => setFormData({ ...formData, systolicBp: e.target.value ? parseInt(e.target.value) : null })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              {/* Diastolic BP */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Diastolic BP (mmHg)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 80"
                  value={formData.diastolicBp ?? ''}
                  onChange={(e) => setFormData({ ...formData, diastolicBp: e.target.value ? parseInt(e.target.value) : null })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              {/* Resting HR */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Resting HR (bpm)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 72"
                  value={formData.restingHeartRate ?? ''}
                  onChange={(e) => setFormData({ ...formData, restingHeartRate: e.target.value ? parseInt(e.target.value) : null })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              {/* SpO2 */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  SpO2 Saturation (%)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 98"
                  min="85"
                  max="100"
                  value={formData.spO2 ?? ''}
                  onChange={(e) => setFormData({ ...formData, spO2: e.target.value ? parseInt(e.target.value) : null })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              {/* Fasting Glucose */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Fasting Glucose (mg/dL)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 95 (<100 normal)"
                  value={formData.fastingGlucose ?? ''}
                  onChange={(e) => setFormData({ ...formData, fastingGlucose: e.target.value ? parseInt(e.target.value) : null })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              {/* HbA1c */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  HbA1c (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 5.4 (<5.7 normal)"
                  value={formData.hba1c ?? ''}
                  onChange={(e) => setFormData({ ...formData, hba1c: e.target.value ? parseFloat(e.target.value) : null })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              {/* Total Cholesterol */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Total Cholesterol (mg/dL)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 190 (<200 desirable)"
                  value={formData.totalCholesterol ?? ''}
                  onChange={(e) => setFormData({ ...formData, totalCholesterol: e.target.value ? parseInt(e.target.value) : null })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              {/* Triglycerides */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Triglycerides (mg/dL)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 135 (<150 normal)"
                  value={formData.triglycerides ?? ''}
                  onChange={(e) => setFormData({ ...formData, triglycerides: e.target.value ? parseInt(e.target.value) : null })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              {/* LDL */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  LDL Cholesterol (mg/dL)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 110"
                  value={formData.ldlCholesterol ?? ''}
                  onChange={(e) => setFormData({ ...formData, ldlCholesterol: e.target.value ? parseInt(e.target.value) : null })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Wearables, Environment & Multi-Omics */}
        {activeTab === 'sensors' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            {/* Wearable Toggle & Steps */}
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Watch className="w-4 h-4 text-cyan-400" />
                  <div>
                    <span className="text-xs font-semibold text-white">Smartwatch / Biosensor Stream</span>
                    <p className="text-[11px] text-slate-400">Continuous telemetry feed (HR, HRV, steps)</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.hasWearables}
                  onChange={(e) => setFormData({ ...formData, hasWearables: e.target.checked })}
                  className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
                />
              </div>

              {formData.hasWearables && (
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-850">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-slate-400">Daily Step Average</label>
                    <input
                      type="number"
                      value={formData.dailySteps ?? 7000}
                      onChange={(e) => setFormData({ ...formData, dailySteps: parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-slate-400">HRV RMSSD (ms)</label>
                    <input
                      type="number"
                      value={formData.hrvRmssd ?? 40}
                      onChange={(e) => setFormData({ ...formData, hrvRmssd: parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-white"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Environmental Exposure */}
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2">
                <CloudSun className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-semibold text-white">Environmental Micro-Exposure</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-slate-400">Habitat Sector</label>
                  <select
                    value={formData.locationType}
                    onChange={(e) => setFormData({ ...formData, locationType: e.target.value as any })}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                  >
                    <option value="urban">Urban Metropolitan</option>
                    <option value="suburban">Suburban Green</option>
                    <option value="rural">Rural Clean</option>
                    <option value="industrial">Industrial / High Traffic</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-slate-400">Estimated AQI (0-300)</label>
                  <input
                    type="number"
                    value={formData.estimatedAqi ?? 50}
                    onChange={(e) => setFormData({ ...formData, estimatedAqi: parseInt(e.target.value) || 50 })}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-white"
                  />
                </div>
              </div>
            </div>

            {/* Multi-Omics Mode */}
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Dna className="w-4 h-4 text-purple-400" />
                  <div>
                    <span className="text-xs font-semibold text-white">Multi-Omics Molecular Layer</span>
                    <p className="text-[11px] text-slate-400">Genomics, metabolomics & microbiome baseline</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, multiOmicsMode: 'synthetic_demo' })}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    formData.multiOmicsMode === 'synthetic_demo'
                      ? 'bg-purple-500/20 border-purple-500/50 text-purple-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    {formData.multiOmicsMode === 'synthetic_demo' && <Check className="w-3.5 h-3.5 text-purple-400" />}
                    <span>Synthetic Demo Omics</span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                    Clearly labelled synthetic baseline for full multi-layer demonstration
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, multiOmicsMode: 'unavailable' })}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    formData.multiOmicsMode === 'unavailable'
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    {formData.multiOmicsMode === 'unavailable' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                    <span>Mark Unavailable</span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                    Reduces Twin Confidence by -12% to reflect missing lab genetics
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer: Live Confidence Meter + Actions */}
        <div className="border-t border-slate-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="text-left">
              <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <span>Estimated Twin Confidence:</span>
                <span className="font-mono font-bold text-cyan-400 text-sm">
                  {estimatedConfidence}%
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">
                {hasLabs ? 'Includes clinical blood lab signals' : 'Surrogate baseline without direct blood panels'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
            >
              Cancel
            </button>

            {activeTab !== 'sensors' ? (
              <button
                type="button"
                onClick={() => {
                  if (activeTab === 'basics') setActiveTab('lifestyle');
                  else if (activeTab === 'lifestyle') setActiveTab('clinical');
                  else if (activeTab === 'clinical') setActiveTab('sensors');
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span>Next Section</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleSubmit}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-glow-cyan transition-all transform hover:scale-102"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>{isEditing ? 'Rebuild HealthTwin' : 'Build HealthTwin'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
