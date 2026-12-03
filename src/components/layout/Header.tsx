import React from 'react';
import { 
  Activity, 
  Bell, 
  Bot, 
  Stethoscope, 
  User, 
  Settings, 
  Radio, 
  Sparkles,
  ChevronDown,
  Users,
  Plus,
  Sun,
  Moon,
  AlertCircle
} from 'lucide-react';
import { PatientProfile } from '../../types/healthTwin';

interface HeaderProps {
  currentSection: string;
  isDoctorMode: boolean;
  activePatient: PatientProfile;
  onOpenPatientSwitcher: () => void;
  onToggleDoctorMode: () => void;
  onOpenAssistant: () => void;
  onOpenAlerts: () => void;
  onOpenSettings: () => void;
  onNavigate: (section: string) => void;
  unreadAlertsCount: number;
  onCreateNewPatient?: () => void;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  onTriggerEmergencySms?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isDoctorMode,
  activePatient,
  onOpenPatientSwitcher,
  onToggleDoctorMode,
  onOpenAssistant,
  onOpenAlerts,
  onOpenSettings,
  onNavigate,
  unreadAlertsCount,
  onCreateNewPatient,
  theme = 'dark',
  onToggleTheme,
  onTriggerEmergencySms
}) => {
  const getInitials = (name?: string) => {
    if (!name) return 'PT';
    const parts = name.split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`;
    return name.slice(0, 2).toUpperCase();
  };

  const isCustomPatient = !activePatient?.isSynthetic;

  return (
    <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-6 py-2.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('overview')}
            className="flex items-center gap-2.5 group text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-glow-cyan shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  HealthTwin <span className="text-cyan-400 font-mono font-medium text-xs px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">AI</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  LIVE TWIN
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Multimodal Predictive Digital Twin
              </p>
            </div>
          </button>
        </div>

        {/* Center: Interactive Patient Capsule (Click to switch!) + Quick Create */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onOpenPatientSwitcher}
            className="flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/40 shadow-inner transition-all group"
            title="Click to switch between patient demonstration profiles"
          >
            <div className={`w-7 h-7 rounded-full ${isCustomPatient ? 'bg-gradient-to-tr from-purple-600 to-indigo-600' : 'bg-gradient-to-tr from-cyan-600 to-indigo-600'} flex items-center justify-center text-white text-xs font-semibold group-hover:scale-105 transition-transform`}>
              {getInitials(activePatient?.name)}
            </div>
            <div className="text-xs text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                  {activePatient?.name || 'Demo Patient'}
                </span>
                <span className="text-slate-400">({activePatient?.age ?? 42}Y • {activePatient?.gender ? activePatient.gender[0] : 'M'} • BMI {activePatient?.bmi ?? 29.1})</span>
                <span className={`text-[10px] ${isCustomPatient ? 'bg-purple-500/15 border-purple-500/30 text-purple-300' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'} border px-1.5 py-0.2 rounded font-mono`}>
                  {isCustomPatient ? 'CUSTOM' : 'COHORT'}
                </span>
              </div>
            </div>
            <div className="h-4 w-px bg-slate-800" />
            <div className="flex items-center gap-1 text-[11px] text-cyan-400 font-mono group-hover:text-cyan-300">
              <Users className="w-3.5 h-3.5" />
              <span>Switch</span>
              <ChevronDown className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
            </div>
          </button>

          {/* "+ Create New Patient" Fast Button */}
          {onCreateNewPatient && (
            <button
              onClick={onCreateNewPatient}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold shadow-sm transition-all hover:scale-102"
              title="Create your own profile during a live demo"
            >
              <Plus className="w-3.5 h-3.5 text-cyan-400" />
              <span>+ Create New Patient</span>
            </button>
          )}
        </div>

        {/* Right: Actions, Doctor Mode Switcher, Assistant */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Mobile Patient Creation Button */}
          {onCreateNewPatient && (
            <button
              onClick={onCreateNewPatient}
              className="md:hidden p-2 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300"
              title="Create New Patient"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}

          {/* Mobile Patient Switcher Button */}
          <button
            onClick={onOpenPatientSwitcher}
            className="md:hidden flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200"
            title="Switch Patient"
          >
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono">{getInitials(activePatient?.name)}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {/* View Mode Toggle: Patient vs Doctor */}
          <button
            onClick={onToggleDoctorMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              isDoctorMode 
                ? 'bg-purple-500/20 border border-purple-500/50 text-purple-200 shadow-glow-purple shadow-purple-500/20' 
                : 'bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white'
            }`}
            title="Toggle between Patient Experience and Clinical Intelligence Doctor View"
          >
            {isDoctorMode ? (
              <>
                <Stethoscope className="w-3.5 h-3.5 text-purple-400" />
                <span className="hidden sm:inline">Doctor View Active</span>
                <span className="sm:hidden">Clinical</span>
              </>
            ) : (
              <>
                <User className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">Switch to Doctor View</span>
                <span className="sm:hidden">Doctor</span>
              </>
            )}
          </button>

          {/* Quick What-If Simulator Shortcut */}
          <button
            onClick={() => onNavigate('simulator')}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-500/40 text-xs font-medium text-cyan-300 transition-all hover:scale-102"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Simulate Future</span>
          </button>

          {/* SOS Emergency SMS Broadcast Trigger */}
          {onTriggerEmergencySms && (
            <button
              onClick={onTriggerEmergencySms}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-rose-600/25 hover:bg-rose-600/40 border border-rose-500/50 text-rose-300 hover:text-white text-xs font-bold transition-all shadow-md shadow-rose-950/60 hover:shadow-rose-900/50"
              title="Immediate SMS Broadcast to Patient, Relative, and Doctor"
            >
              <AlertCircle className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
              <span className="hidden sm:inline">🚨 SOS SMS</span>
              <span className="sm:hidden font-mono text-[11px]">SOS</span>
            </button>
          )}

          {/* Early Warning Notifications Bell */}
          <button
            onClick={onOpenAlerts}
            className="relative p-2 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Early Warning Notifications"
            aria-label="Early Warning Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center shadow-glow-rose">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {/* TwinAI Floating Assistant Trigger */}
          <button
            onClick={onOpenAssistant}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-medium transition-all"
            title="Open TwinAI Interactive Health Assistant"
          >
            <Bot className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
            <span className="hidden sm:inline font-mono">TwinAI</span>
          </button>

          {/* Settings */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors"
            title="Application Settings"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Quick Light/Dark Mode Switcher (Mobile & Desktop) */}
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className={`p-2 rounded-lg border transition-all flex items-center justify-center ${
                theme === 'light'
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-500 hover:bg-amber-500/20 shadow-sm'
                  : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-amber-400'
              }`}
              title={theme === 'light' ? "Switch to Dark Mode (Obsidian)" : "Switch to Light Mode (Clinical White)"}
              aria-label={theme === 'light' ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-indigo-500 transition-transform hover:-rotate-12" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400 transition-transform hover:rotate-45" />
              )}
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
