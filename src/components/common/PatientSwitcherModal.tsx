import React from 'react';
import {
  X,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Activity,
  Plus,
  Edit2,
  Trash2,
  UserCheck
} from 'lucide-react';
import { COHORT_LIST } from '../../data/syntheticPatient';
import { PatientProfile } from '../../types/healthTwin';

interface PatientSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  activePatientId: string;
  onSelectPatient: (patientId: string) => void;
  customPatients?: PatientProfile[];
  onCreateNewPatient?: () => void;
  onEditPatient?: (patientId: string) => void;
  onDeletePatient?: (patientId: string) => void;
}

export const PatientSwitcherModal: React.FC<PatientSwitcherModalProps> = ({
  isOpen,
  onClose,
  activePatientId,
  onSelectPatient,
  customPatients = [],
  onCreateNewPatient,
  onEditPatient,
  onDeletePatient
}) => {
  if (!isOpen) return null;

  const getInitials = (name?: string) => {
    if (!name) return 'PT';
    const parts = name.split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`;
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="w-full max-w-3xl my-6 rounded-3xl bg-slate-900 border border-cyan-500/30 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
                PATIENT REPOSITORY
              </span>
              <span className="text-xs text-slate-400 font-mono">
                3 Demo Profiles + {customPatients.length} Custom Profile{customPatients.length === 1 ? '' : 's'}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
              <Users className="w-6 h-6 text-cyan-400" />
              <span>Switch Patient Digital Twin</span>
            </h2>
            <p className="text-xs text-slate-400">
              Select an existing synthetic cohort member or create a customized digital twin to test personalized health forecasting live.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            {onCreateNewPatient && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCreateNewPatient();
                }}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-glow-cyan transition-all"
                title="Create a new custom patient digital twin"
              >
                <Plus className="w-4 h-4" />
                <span>+ Create New Patient</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Section 1: Predefined Demo Profiles */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                Demo Profiles
              </span>
              <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.2 rounded-full border border-cyan-500/30">
                3 Reference Phenotypes
              </span>
            </div>
            <span className="text-[11px] text-slate-500 font-mono">Pre-built Cohort</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {COHORT_LIST.map((pat) => {
              const isSelected = activePatientId === pat.id;

              return (
                <div
                  key={pat.id}
                  onClick={() => {
                    onSelectPatient(pat.id);
                    onClose();
                  }}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group ${
                    isSelected
                      ? 'bg-slate-800/90 border-cyan-400 shadow-glow-cyan'
                      : 'glass-panel border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                  }`}
                >
                  {/* Left: Avatar + Details */}
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${pat.gradient} flex items-center justify-center text-white text-base font-bold shadow-md shrink-0 group-hover:scale-105 transition-transform`}>
                      {pat.initials}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                          {pat.name}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          ({pat.age}Y • {pat.gender} • BMI {pat.bmi})
                        </span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${pat.badgeColor}`}>
                          {pat.badge}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300">
                        {pat.condition}
                      </p>

                      <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1.5">
                        <Activity className="w-3 h-3" />
                        <span>{pat.keyMetric}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Action */}
                  <div className="shrink-0 self-end sm:self-center">
                    {isSelected ? (
                      <span className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        <span>Active Twin</span>
                      </span>
                    ) : (
                      <button className="px-4 py-2 rounded-xl bg-slate-800 group-hover:bg-cyan-500 group-hover:text-slate-950 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-all">
                        <span>Load Twin</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Custom Profiles */}
        <div className="space-y-3 pt-2 border-t border-slate-800/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                Custom Profiles
              </span>
              <span className="text-[11px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.2 rounded-full border border-purple-500/30">
                {customPatients.length} Generated Profile{customPatients.length === 1 ? '' : 's'}
              </span>
            </div>
            <span className="text-[11px] text-slate-500 font-mono">Judge / User Twins</span>
          </div>

          {customPatients.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-950/50 border border-dashed border-slate-800 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-cyan-500/10 text-cyan-400 mx-auto flex items-center justify-center">
                <Plus className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">No custom patient profiles yet</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Click below to create your own profile or test with the Quick Demo preset during a live demo.
                </p>
              </div>
              {onCreateNewPatient && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onCreateNewPatient();
                  }}
                  className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold inline-flex items-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>+ Create Judge Profile Now</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {customPatients.map((pat) => {
                const isSelected = activePatientId === pat.id;

                return (
                  <div
                    key={pat.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-slate-800/90 border-cyan-400 shadow-glow-cyan'
                        : 'glass-panel border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                    }`}
                  >
                    {/* Left Details */}
                    <div 
                      className="flex items-center gap-4 cursor-pointer flex-1"
                      onClick={() => {
                        onSelectPatient(pat.id);
                        onClose();
                      }}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-base font-bold shadow-md shrink-0">
                        {getInitials(pat.name)}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-base text-white hover:text-cyan-300 transition-colors">
                            {pat.name}
                          </span>
                          <span className="text-xs text-slate-400 font-mono">
                            ({pat.age}Y • {pat.gender} • BMI {pat.bmi})
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border text-purple-300 bg-purple-500/10 border-purple-500/30">
                            Custom Twin
                          </span>
                        </div>

                        <p className="text-xs text-slate-300">
                          {pat.primaryCondition || 'Custom Digital Twin'}
                        </p>

                        <div className="text-[11px] font-mono text-slate-400 flex items-center gap-2">
                          <span>Created: {pat.createdDate}</span>
                          <span>•</span>
                          <span className="text-cyan-400">ID: {pat.id}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions on right */}
                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      {isSelected ? (
                        <span className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                          <span>Active Twin</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onSelectPatient(pat.id);
                            onClose();
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all"
                        >
                          <span>Load Twin</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* Edit & Rebuild Button */}
                      {onEditPatient && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                            onEditPatient(pat.id);
                          }}
                          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-cyan-300 transition-colors"
                          title="Edit biometrics and rebuild digital twin"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      )}

                      {/* Delete Custom Patient */}
                      {onDeletePatient && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm(`Delete profile for ${pat.name}?`)) {
                              onDeletePatient(pat.id);
                            }
                          }}
                          className="p-2 rounded-xl bg-slate-800/80 hover:bg-rose-950 hover:text-rose-400 text-slate-400 transition-colors"
                          title="Delete custom profile"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-1.5 text-cyan-400">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>AI-generated prototype assessment — not a medical diagnosis.</span>
          </div>
          <span className="text-slate-500">Custom profiles saved to local state & storage</span>
        </div>

      </div>
    </div>
  );
};
