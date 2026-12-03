import React from 'react';
import {
  LayoutDashboard,
  UserCheck,
  Activity,
  Layers,
  Dna,
  TrendingUp,
  Sparkles,
  HelpCircle,
  History,
  Stethoscope,
  ShieldAlert,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Compass,
  ArrowRight
} from 'lucide-react';

interface NavigationProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onViewLanding: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentSection,
  onNavigate,
  isCollapsed,
  onToggleCollapse,
  onViewLanding,
}) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'twin', label: 'My HealthTwin', icon: UserCheck },
    { id: 'live', label: 'Live Monitoring', icon: Activity, badge: 'LIVE' },
    { id: 'multimodal', label: 'Multimodal Data', icon: Layers },
    { id: 'omics', label: 'Multi-Omics', icon: Dna },
    { id: 'forecast', label: 'Risk Forecast', icon: TrendingUp },
    { 
      id: 'simulator', 
      label: 'What-If Simulator', 
      icon: Sparkles, 
      highlight: true, 
      badge: 'HERO' 
    },
    { id: 'insights', label: 'AI Insights (XAI)', icon: HelpCircle },
    { id: 'evolution', label: 'Twin Evolution', icon: History },
    { id: 'doctor', label: 'Doctor View', icon: Stethoscope },
    { id: 'privacy', label: 'Privacy Center', icon: ShieldAlert },
    { id: 'settings', label: 'Settings', icon: Sliders },
  ];

  return (
    <aside
      className={`relative z-10 flex flex-col border-r border-slate-800/85 bg-slate-950/95 backdrop-blur-xl transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Navigation Header / Toggle */}
      <div className="flex items-center justify-between p-3.5 border-b border-slate-800/60">
        {!isCollapsed && (
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>Navigation</span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors mx-auto"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav List */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.id;
          const isHighlighted = item.highlight;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              title={isCollapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                isActive
                  ? isHighlighted
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-500/40 shadow-glow-cyan'
                    : 'bg-slate-800/90 text-cyan-400 border border-slate-700/60 shadow-inner'
                  : isHighlighted
                  ? 'text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/20 border border-transparent'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                  isActive
                    ? 'text-cyan-400'
                    : isHighlighted
                    ? 'text-cyan-400 animate-pulse'
                    : 'text-slate-400 group-hover:text-slate-200'
                }`}
              />

              {!isCollapsed && (
                <div className="flex-1 flex items-center justify-between truncate">
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.2 rounded uppercase tracking-wider font-semibold ${
                        item.badge === 'LIVE'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow-sm'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              )}

              {isActive && (
                <div className="absolute right-0 top-2 bottom-2 w-1 rounded-l bg-cyan-400" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer / Landing Page Switcher */}
      <div className="p-3 border-t border-slate-800/60 bg-slate-950/60">
        <button
          onClick={onViewLanding}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-cyan-300 hover:bg-slate-900/90 border border-slate-800/80 transition-all group"
          title="Return to Cinematic Landing Showcase"
        >
          <Compass className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
          {!isCollapsed && (
            <div className="flex-1 flex items-center justify-between text-left">
              <span>Landing Showcase</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};
