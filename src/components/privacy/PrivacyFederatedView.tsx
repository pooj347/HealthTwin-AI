import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  Eye,
  Key,
  Database,
  Building2,
  Cpu,
  ArrowRight,
  CheckCircle2,
  FileCheck,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

export const PrivacyFederatedView: React.FC = () => {
  // Consent toggles
  const [consents, setConsents] = useState({
    clinicalEhr: true,
    continuousWearables: true,
    contactlessCamera: true,
    anonymizedResearch: false,
    federatedLearningGradients: true,
  });

  const toggleConsent = (key: keyof typeof consents) => {
    setConsents(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
              ZERO-KNOWLEDGE PRIVACY & SECURITY
            </span>
            <span className="text-xs text-slate-400 font-mono">
              HIPAA & GDPR Grade Cryptographic Protection
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Privacy Center & Federated Architecture
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Granular patient sovereign consent, on-device encryption, and decentralized privacy-preserving machine learning.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400 flex items-center gap-2 self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4" />
          <span>Ledger Status: Fully Verified</span>
        </div>
      </div>

      {/* 5 Security Verification Badges from Prompt Section 25 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: 'Data Encryption', status: 'AES-256 / TLS 1.3', icon: Lock },
          { label: 'Consent Management', status: 'Cryptographic Token', icon: FileCheck },
          { label: 'Access Control', status: 'Role-Based RBAC', icon: Key },
          { label: 'Data Sharing Control', status: 'Granular Sovereign', icon: Eye },
          { label: 'Audit History', status: 'Immutable Hash Chain', icon: Database },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <Icon className="w-4 h-4 text-cyan-400" />
                <span className="text-emerald-400 font-bold text-sm">✓</span>
              </div>
              <div className="font-semibold text-xs text-white">{item.label}</div>
              <div className="text-[10px] font-mono text-slate-400">{item.status}</div>
            </div>
          );
        })}
      </div>

      {/* Conceptual Federated Learning Diagram (Prompt Section 25) */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
              <Cpu className="w-4 h-4" />
              <span>Decentralized AI Infrastructure</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
              Privacy-Preserving Federated Learning
            </h2>
          </div>

          <div className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-mono font-bold self-start sm:self-auto">
            FUTURE / ADVANCED ARCHITECTURE
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          Under federated learning, raw patient health data never leaves the local institutional firewall or user device. Only differentially private mathematical parameter weights are transmitted to aggregate a global multi-center model.
        </p>

        {/* Visual Architecture Diagram SVG */}
        <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left: 3 Participating Hospitals */}
          <div className="space-y-3 w-full md:w-64">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              Local Hospital Nodes
            </div>
            
            {['Hospital A (Metropolitan Medical)', 'Hospital B (Academic Health Center)', 'Hospital C (Regional Specialized)'].map((hosp, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-200">
                  <Building2 className="w-4 h-4 text-cyan-400" />
                  <span className="truncate">{hosp.split(' ')[0]} {hosp.split(' ')[1]}</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">Local Edge</span>
              </div>
            ))}
          </div>

          {/* Center Convergence Arrow & Privacy Guarantees */}
          <div className="flex flex-col items-center justify-center space-y-2 text-center">
            <div className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
              Encrypted Gradients Only (ε=0.5 Differential Privacy)
            </div>
            <div className="flex items-center gap-2 text-cyan-400">
              <span className="text-lg">➔ ➔ ➔</span>
            </div>
            <div className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-xl border border-emerald-500/30">
              "Raw patient data remains local."
            </div>
          </div>

          {/* Right: Global Shared AI Model */}
          <div className="w-full md:w-64 p-5 rounded-2xl bg-gradient-to-br from-cyan-950/40 to-purple-950/40 border border-cyan-500/40 text-center space-y-3 shadow-glow-cyan">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Shared Global AI Model</div>
              <div className="text-[11px] font-mono text-cyan-300 mt-0.5">Secure Aggregation</div>
            </div>
            <div className="text-[10px] text-slate-400 leading-tight">
              Enhanced accuracy across heterogeneous populations without centralized data pooling.
            </div>
          </div>

        </div>

      </div>

      {/* Patient Sovereign Consent Management Table */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-white text-lg">Granular Consent Matrix</h3>
        <p className="text-xs text-slate-400">
          Control which telemetry streams feed into the digital twin tensor and external research networks.
        </p>

        <div className="space-y-3 pt-2">
          {[
            { key: 'clinicalEhr', label: 'EHR Lab Panel Integration', desc: 'Sync fasting glucose, lipid panels, and physician notes.' },
            { key: 'continuousWearables', label: 'High-Frequency Wearable Biosensors', desc: 'Stream 24/7 heart rate, HRV, accelerometer, and sleep staging.' },
            { key: 'contactlessCamera', label: 'Contactless Optical rPPG Video', desc: 'Allow on-device video camera processing for pulse and respiratory estimation.' },
            { key: 'federatedLearningGradients', label: 'Federated Model Training Participation', desc: 'Allow encrypted gradients to assist global predictive cardiovascular model improvements.' },
            { key: 'anonymizedResearch', label: 'De-identified Open Research Sharing', desc: 'Donate anonymized multi-omics trajectories to academic research consortiums.' },
          ].map((c) => {
            const isChecked = consents[c.key as keyof typeof consents];

            return (
              <div
                key={c.key}
                onClick={() => toggleConsent(c.key as keyof typeof consents)}
                className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 cursor-pointer flex items-center justify-between transition-colors"
              >
                <div className="space-y-0.5">
                  <div className="font-semibold text-xs sm:text-sm text-slate-100">{c.label}</div>
                  <div className="text-xs text-slate-400">{c.desc}</div>
                </div>

                <button className="text-cyan-400 p-1">
                  {isChecked ? (
                    <ToggleRight className="w-8 h-8 text-cyan-400" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-slate-600" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
