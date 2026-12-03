import React, { useState } from 'react';
import {
  X,
  Sliders,
  Moon,
  Sun,
  Bell,
  Database,
  FileDown,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  Users
} from 'lucide-react';
import { PatientProfile } from '../../types/healthTwin';
import { DEMO_PATIENT } from '../../data/syntheticPatient';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetData: () => void;
  onExportReport: () => void;
  activePatient?: PatientProfile;
  onOpenPatientSwitcher?: () => void;
  theme?: 'dark' | 'light';
  onSetTheme?: (theme: 'dark' | 'light') => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onResetData,
  onExportReport,
  activePatient = DEMO_PATIENT,
  onOpenPatientSwitcher,
  theme = 'dark',
  onSetTheme
}) => {
  const [liveStreamSpeed, setLiveStreamSpeed] = useState<'normal' | 'fast' | 'paused'>('normal');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">System Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Setting Groups */}
        <div className="space-y-4 text-xs">
          
          {/* Patient Profile */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono uppercase text-slate-400 font-bold">
                Active Demonstration Patient
              </div>
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-mono">
                SYNTHETIC
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-white">{activePatient.name}</span>
                <span className="text-slate-400 block text-[11px] font-mono">
                  {activePatient.age}Y • {activePatient.gender} • BMI {activePatient.bmi} • ID: {activePatient.id}
                </span>
              </div>
              {onOpenPatientSwitcher && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenPatientSwitcher();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Switch Patient</span>
                </button>
              )}
            </div>
          </div>

          {/* Theme & Display Mode */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-200">Display Theme Mode</span>
                <span className="text-slate-400 block text-[11px]">Mobile-style Dark and Light mode switching</span>
              </div>
              <span className={`px-2.5 py-0.5 rounded font-mono text-[10px] font-bold ${
                theme === 'dark' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-amber-500/20 text-amber-500 border border-amber-500/30'
              }`}>
                {theme === 'dark' ? 'DARK MODE' : 'LIGHT MODE'}
              </span>
            </div>
            {onSetTheme && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onSetTheme('dark')}
                  className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-cyan-500/60 text-cyan-300 shadow-glow-cyan shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Dark Mode</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSetTheme('light')}
                  className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all ${
                    theme === 'light'
                      ? 'bg-amber-500/10 border-amber-500/60 text-amber-500 shadow-sm font-bold'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light Mode</span>
                </button>
              </div>
            )}
          </div>

          {/* Biosensor Ingestion Rate */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">Wearable Biosensor Ingestion Rate</span>
              <span className="text-cyan-400 font-mono">{liveStreamSpeed.toUpperCase()}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['normal', 'fast', 'paused'] as const).map((spd) => (
                <button
                  key={spd}
                  onClick={() => setLiveStreamSpeed(spd)}
                  className={`py-1.5 rounded-xl border text-[11px] font-mono capitalize transition-all ${
                    liveStreamSpeed === spd
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {spd}
                </button>
              ))}
            </div>
          </div>

          {/* Actions: Export Report & Reset Demo Data */}
          <div className="pt-2 space-y-2">
            <button
              onClick={() => {
                onClose();
                onExportReport();
              }}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center justify-center gap-2 border border-slate-700 transition-colors"
            >
              <FileDown className="w-4 h-4 text-cyan-400" />
              <span>Export Comprehensive Health Summary</span>
            </button>

            <button
              onClick={() => {
                onResetData();
                onClose();
              }}
              className="w-full py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-semibold text-xs flex items-center justify-center gap-2 border border-rose-500/30 transition-colors"
            >
              <RefreshCw className="w-4 h-4 text-rose-400" />
              <span>Reset Synthetic Demonstration State</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
