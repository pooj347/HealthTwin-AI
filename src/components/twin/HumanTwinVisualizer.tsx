import React, { useState } from 'react';
import {
  Heart,
  Brain,
  Wind,
  Dna,
  Activity,
  Layers,
  Sparkles,
  Info,
  ChevronRight,
  ShieldCheck,
  Cpu,
  Watch,
  Stethoscope,
  Camera,
  Utensils,
  CloudSun
} from 'lucide-react';
import { ORGAN_NODES } from '../../data/syntheticPatient';
import { OrganNode } from '../../types/healthTwin';
import { OrganDetailModal } from './OrganDetailModal';

interface HumanTwinVisualizerProps {
  onNavigateToSection: (section: string) => void;
  organs?: OrganNode[];
  patientName?: string;
}

export const HumanTwinVisualizer: React.FC<HumanTwinVisualizerProps> = ({
  onNavigateToSection,
  organs,
  patientName = 'Aarav Kumar (42M)',
}) => {
  const organList = organs || ORGAN_NODES;
  const [selectedOrgan, setSelectedOrgan] = useState<OrganNode | null>(organList[0]);
  const [modalOrgan, setModalOrgan] = useState<OrganNode | null>(null);
  const [activeLayer, setActiveLayer] = useState<'all' | 'cardio' | 'metabolic' | 'neural'>('all');

  // Reactively update selected organ when patient changes
  React.useEffect(() => {
    setSelectedOrgan(organList[0]);
  }, [organs]);

  const dataPillars = [
    { id: 'wearables', label: 'Wearables (PPG & Accel)', icon: Watch, val: '82 bpm • 7.8k steps', color: 'text-emerald-400' },
    { id: 'clinical', label: 'Clinical EHR (Labs)', icon: Stethoscope, val: 'HbA1c 6.1% • 128/84', color: 'text-blue-400' },
    { id: 'omics', label: 'Multi-Omics (BCAA & PRS)', icon: Dna, val: 'TCF7L2 • 512 µmol/L', color: 'text-purple-400' },
    { id: 'contactless', label: 'Contactless (rPPG)', icon: Camera, val: 'Resp 16/min • 94% Q', color: 'text-cyan-400' },
    { id: 'lifestyle', label: 'Behavioral & Sleep', icon: Utensils, val: '5.8h sleep • High stress', color: 'text-amber-400' },
    { id: 'environment', label: 'Hyper-local Air/Env', icon: CloudSun, val: 'AQI 178 • PM2.5 88', color: 'text-rose-400' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Title & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
              3D/2.5D BIODIGITAL TWIN
            </span>
            <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              LIVE TELEMETRY SYNC
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Personalized Digital Twin Visualization
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Interactive multi-organ physiological model continuously synchronized via multimodal biological signals. Click any organ node to inspect deep telemetry.
          </p>
        </div>

        {/* Layer View Filters */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 border border-slate-800 rounded-2xl self-start md:self-auto">
          {(['all', 'cardio', 'metabolic', 'neural'] as const).map((layer) => (
            <button
              key={layer}
              onClick={() => setActiveLayer(layer)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-all ${
                activeLayer === layer
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {layer === 'all' ? 'All Systems' : layer}
            </button>
          ))}
        </div>
      </div>

      {/* Visualizer Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Interactive 2.5D Human Hologram & Organ Hotspots */}
        <div className="lg:col-span-8 glass-panel p-6 rounded-3xl border border-cyan-500/20 relative overflow-hidden flex flex-col items-center justify-between min-h-[580px]">
          
          {/* Holographic background elements */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:20px_20px]" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />

          {/* Incoming Multimodal Data Feeds Header */}
          <div className="w-full flex items-center justify-between z-10">
            <div className="text-xs font-mono text-cyan-300 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>MULTIMODAL TENSOR INGESTION</span>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Patient {patientName}
            </span>
          </div>

          {/* Central Interactive Human Body Model */}
          <div className="relative my-auto w-full max-w-[420px] aspect-[1/1.3] flex items-center justify-center">
            
            {/* SVG Anatomical Model */}
            <svg 
              className="w-full h-full drop-shadow-[0_0_20px_rgba(6,182,212,0.25)] select-none" 
              viewBox="0 0 400 520" 
              fill="none"
            >
              {/* Grid concentric rings around heart */}
              <circle cx="200" cy="180" r="140" stroke="rgba(6,182,212,0.06)" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="200" cy="180" r="90" stroke="rgba(6,182,212,0.08)" strokeWidth="1" strokeDasharray="3 3" />
              
              {/* Stylized Human Body Silhouette */}
              <g opacity="0.85">
                {/* Cranium / Head */}
                <ellipse cx="200" cy="65" rx="32" ry="38" stroke="rgba(6,182,212,0.7)" strokeWidth="1.8" fill="rgba(15,23,42,0.6)" />
                {/* Brain Convolution Folds */}
                <path d="M185 60 Q200 45 215 60 Q200 75 185 60 Z" stroke="rgba(139,92,246,0.6)" strokeWidth="1.5" fill="none" />
                <path d="M190 70 Q200 80 210 70" stroke="rgba(139,92,246,0.5)" strokeWidth="1.5" />

                {/* Neck */}
                <path d="M190 102 L190 120 M210 102 L210 120" stroke="rgba(6,182,212,0.6)" strokeWidth="1.8" />

                {/* Torso Silhouette */}
                <path 
                  d="M150 125 C150 125, 175 118, 200 118 C225 118, 250 125, 250 125 L245 270 C245 270, 225 285, 200 285 C175 285, 155 270, 155 270 Z" 
                  stroke="rgba(6,182,212,0.8)" 
                  strokeWidth="2" 
                  fill="rgba(15,23,42,0.7)" 
                />

                {/* Ribcage / Thoracic guidelines */}
                <path d="M165 145 Q200 155 235 145" stroke="rgba(6,182,212,0.2)" strokeWidth="1" />
                <path d="M165 165 Q200 175 235 165" stroke="rgba(6,182,212,0.2)" strokeWidth="1" />
                <path d="M168 185 Q200 195 232 185" stroke="rgba(6,182,212,0.2)" strokeWidth="1" />

                {/* Arms */}
                <path d="M150 125 L105 210 L85 295" stroke="rgba(6,182,212,0.7)" strokeWidth="2" strokeLinecap="round" />
                <path d="M250 125 L295 210 L315 295" stroke="rgba(6,182,212,0.7)" strokeWidth="2" strokeLinecap="round" />

                {/* Pelvis & Legs */}
                <path d="M175 282 L170 395 L165 490" stroke="rgba(6,182,212,0.7)" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M225 282 L230 395 L235 490" stroke="rgba(6,182,212,0.7)" strokeWidth="2.2" strokeLinecap="round" />
              </g>

              {/* Data stream glow lines entering body */}
              <g strokeDasharray="3 3" strokeWidth="1.2" opacity="0.6">
                <line x1="30" y1="180" x2="190" y2="175" stroke="#F43F5E" className="animate-pulse" />
                <line x1="370" y1="120" x2="200" y2="65" stroke="#8B5CF6" className="animate-pulse" />
                <line x1="30" y1="260" x2="185" y2="230" stroke="#F59E0B" className="animate-pulse" />
                <line x1="370" y1="320" x2="200" y2="380" stroke="#10B981" className="animate-pulse" />
              </g>

              {/* Interactive Organ Hotspots */}
              {organList.map((node) => {
                const isSelected = selectedOrgan?.id === node.id;
                let fillColor = '#06B6D4';
                if (node.status === 'optimal') fillColor = '#10B981';
                if (node.status === 'attention') fillColor = '#F59E0B';
                if (node.status === 'high-risk') fillColor = '#F43F5E';

                return (
                  <g 
                    key={node.id}
                    onClick={() => {
                      setSelectedOrgan(node);
                    }}
                    onDoubleClick={() => setModalOrgan(node)}
                    className="cursor-pointer group/node"
                  >
                    {/* Animated pulse halo */}
                    <circle
                      cx={node.svgCoordinates.x}
                      cy={node.svgCoordinates.y}
                      r={isSelected ? 18 : 12}
                      fill={fillColor}
                      opacity={isSelected ? 0.35 : 0.15}
                      className="animate-ping"
                    />
                    
                    {/* Glow outline */}
                    <circle
                      cx={node.svgCoordinates.x}
                      cy={node.svgCoordinates.y}
                      r={isSelected ? 14 : 9}
                      fill={fillColor}
                      stroke="#FFFFFF"
                      strokeWidth={isSelected ? 2 : 1}
                      className="transition-all duration-300"
                    />

                    {/* Node Core Center */}
                    <circle
                      cx={node.svgCoordinates.x}
                      cy={node.svgCoordinates.y}
                      r="4"
                      fill="#FFFFFF"
                    />

                    {/* Label Tag */}
                    <text
                      x={node.svgCoordinates.x + (node.svgCoordinates.x > 200 ? 16 : -16)}
                      y={node.svgCoordinates.y + 4}
                      textAnchor={node.svgCoordinates.x > 200 ? 'start' : 'end'}
                      fill={isSelected ? '#38BDF8' : '#CBD5E1'}
                      fontSize="11"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      fontFamily="JetBrains Mono, monospace"
                      className="select-none"
                    >
                      {node.name.split(' ')[0]} ({node.healthPercent}%)
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Micro instruction badge */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-[11px] text-slate-400 font-mono flex items-center gap-1.5 shadow-md">
              <Info className="w-3.5 h-3.5 text-cyan-400" />
              <span>Click organ hotspot to inspect • Double-click for deep dive</span>
            </div>
          </div>

          {/* Bottom Data Source Stream Indicators */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 z-10 pt-4 border-t border-slate-800/80">
            {dataPillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.id} className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-400 truncate">
                    <Icon className={`w-3 h-3 ${p.color}`} />
                    <span className="truncate">{p.label.split(' ')[0]}</span>
                  </div>
                  <div className="font-mono text-slate-200 truncate mt-0.5">{p.val}</div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right: Selected Organ Telemetry & Deep-Dive Inspector */}
        <div className="lg:col-span-4 flex flex-col space-y-4">
          
          {selectedOrgan ? (
            <div className="glass-panel p-6 rounded-3xl border border-cyan-500/30 flex-1 flex flex-col justify-between space-y-6">
              
              {/* Header */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-cyan-400 tracking-wider">
                    {selectedOrgan.system}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                    selectedOrgan.status === 'optimal'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : selectedOrgan.status === 'attention'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}>
                    {selectedOrgan.status.toUpperCase()}
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-white mt-1">
                  {selectedOrgan.name}
                </h3>
              </div>

              {/* Biological Resilience Index Circular Bar */}
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Current Health Index</div>
                  <div className="text-3xl font-bold font-mono text-white mt-0.5">
                    {selectedOrgan.healthPercent} <span className="text-sm text-slate-400">/ 100</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">Systemic Risk Share</div>
                  <div className="text-xl font-bold font-mono text-rose-400 mt-0.5">
                    {selectedOrgan.riskContribution}%
                  </div>
                </div>
              </div>

              {/* Organ Specific Metrics */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Real-Time Biometrics
                </div>
                <div className="space-y-2">
                  {selectedOrgan.primaryMetrics.map((metric, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400">{metric.label}</span>
                        <span className="block text-[11px] text-cyan-400/90">{metric.trend}</span>
                      </div>
                      <span className="font-mono font-bold text-slate-100 text-sm">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Description */}
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-800/80">
                {selectedOrgan.summary}
              </p>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => setModalOrgan(selectedOrgan)}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-slate-700"
                >
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Full Telemetry Deep Dive</span>
                </button>

                <button
                  onClick={() => onNavigateToSection('simulator')}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-glow-cyan transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Simulate What-If Future</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 text-center flex flex-col items-center justify-center h-full text-slate-400">
              <Info className="w-8 h-8 text-cyan-400 mb-2" />
              <p className="text-sm">Select an organ hotspot on the digital twin to inspect real-time biometrics.</p>
            </div>
          )}

        </div>

      </div>

      {/* Modal on demand */}
      <OrganDetailModal
        organ={modalOrgan}
        onClose={() => setModalOrgan(null)}
        onSimulateForOrgan={() => onNavigateToSection('simulator')}
      />

    </div>
  );
};
