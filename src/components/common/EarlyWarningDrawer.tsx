import React from 'react';
import {
  X,
  Bell,
  AlertTriangle,
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  Clock,
  MessageSquare,
  Radio,
  Phone
} from 'lucide-react';
import { EarlyWarningAlert } from '../../types/healthTwin';

interface EarlyWarningDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  alerts: EarlyWarningAlert[];
  onMarkAsRead: (id: string) => void;
  onNavigateToSection: (section: string) => void;
  onTriggerEmergencySms?: (alert?: EarlyWarningAlert) => void;
}

export const EarlyWarningDrawer: React.FC<EarlyWarningDrawerProps> = ({
  isOpen,
  onClose,
  alerts,
  onMarkAsRead,
  onNavigateToSection,
  onTriggerEmergencySms,
}) => {
  if (!isOpen) return null;

  const getAlertConfig = (severity: string) => {
    switch (severity) {
      case 'high_priority':
        return {
          icon: AlertCircle,
          color: 'text-rose-400',
          bg: 'bg-rose-500/10',
          border: 'border-rose-500/30',
          badge: 'High Priority'
        };
      case 'attention':
        return {
          icon: AlertTriangle,
          color: 'text-amber-400',
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/30',
          badge: 'Attention'
        };
      case 'positive':
        return {
          icon: TrendingUp,
          color: 'text-emerald-400',
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/30',
          badge: 'Positive Trend'
        };
      default:
        return {
          icon: Bell,
          color: 'text-cyan-400',
          bg: 'bg-cyan-500/10',
          border: 'border-cyan-500/30',
          badge: 'Notice'
        };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl p-6 flex flex-col justify-between space-y-6 animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Bell className="w-5 h-5 text-cyan-400" />
            <div>
              <h2 className="font-bold text-base text-white">Early Warning Notifications</h2>
              <span className="text-xs font-mono text-slate-400">Autonomous Sentinel Signals</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Alerts List */}
        <div className="flex-1 overflow-y-auto space-y-3">
          {alerts.map((alert) => {
            const config = getAlertConfig(alert.severity);
            const Icon = config.icon;

            return (
              <div
                key={alert.id}
                className={`p-4 rounded-2xl border transition-all ${config.bg} ${config.border} space-y-2 relative`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${config.color}`} />
                    <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.2 rounded-full ${config.bg} ${config.color}`}>
                      {config.badge}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {alert.timestamp}
                  </span>
                </div>

                <h3 className="text-xs font-bold text-slate-100">{alert.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{alert.message}</p>

                {/* High Priority SMS Notification Banner */}
                {alert.severity === 'high_priority' && (
                  <div className="mt-2.5 p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/30 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-rose-300 font-bold flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-rose-400" />
                        SMS Dispatched: Patient, Relative, Doctor
                      </span>
                      <span className="text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded text-[10px]">
                        3/3 SENT
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      Cellular SMS delivered to patient handset, registered emergency contact, and attending physician with GPS coordinates.
                    </p>
                    {onTriggerEmergencySms && (
                      <button
                        onClick={() => onTriggerEmergencySms(alert)}
                        className="text-[11px] font-mono font-bold text-rose-400 hover:text-rose-300 bg-rose-500/20 hover:bg-rose-500/30 py-1.5 px-2.5 rounded-lg border border-rose-500/30 flex items-center justify-center gap-1.5 transition-all text-left"
                      >
                        <Radio className="w-3 h-3 text-rose-400 animate-pulse" />
                        View 3-Stakeholder SMS Dispatch Log ➔
                      </button>
                    )}
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between text-[11px] font-mono">
                  <button
                    onClick={() => {
                      onClose();
                      if (alert.category === 'Metabolic') onNavigateToSection('forecast');
                      else if (alert.category === 'Sleep') onNavigateToSection('live');
                      else onNavigateToSection('overview');
                    }}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold"
                  >
                    Inspect Telemetry ➔
                  </button>

                  {!alert.read && (
                    <button
                      onClick={() => onMarkAsRead(alert.id)}
                      className="text-slate-400 hover:text-slate-200"
                    >
                      Dismiss
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-800 space-y-3">
          {onTriggerEmergencySms && (
            <button
              onClick={() => onTriggerEmergencySms()}
              className="w-full py-2.5 px-3 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 text-xs font-bold font-mono flex items-center justify-center gap-2 transition-all shadow-md shadow-rose-950/60"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 animate-pulse" />
              Broadcast Emergency SMS (Patient + Relative + Doctor)
            </button>
          )}
          <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
            <span>Continuous Sentinel Vitals Monitor</span>
            <span className="text-emerald-400">● 100% Operational</span>
          </div>
        </div>
      </div>
    </div>
  );
};
