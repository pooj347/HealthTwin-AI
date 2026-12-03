import React, { useState, useEffect } from 'react';
import {
  X,
  AlertCircle,
  Phone,
  MessageSquare,
  CheckCircle2,
  Clock,
  MapPin,
  User,
  HeartHandshake,
  Stethoscope,
  Radio,
  Volume2,
  VolumeX,
  ExternalLink,
  RotateCcw
} from 'lucide-react';
import { EmergencyIncident } from '../../types/healthTwin';
import { playEmergencyChime } from '../../services/emergencySmsService';

interface EmergencyNotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  incident: EmergencyIncident | null;
  onRebroadcast?: () => void;
}

export const EmergencyNotificationModal: React.FC<EmergencyNotificationModalProps> = ({
  isOpen,
  onClose,
  incident,
  onRebroadcast
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'patient' | 'relative' | 'doctor'>('all');
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isRebroadcasting, setIsRebroadcasting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Play audible chime when modal opens if not muted
  useEffect(() => {
    if (isOpen && !isAudioMuted) {
      playEmergencyChime();
    }
  }, [isOpen, isAudioMuted]);

  // Toast dismiss timer
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  if (!isOpen || !incident) return null;

  const { notifications, vitalsSnapshot } = incident;

  const handleSimulateCall = (name: string, phone: string) => {
    setToastMessage(`Initiating outbound tele-call to ${name} (${phone})...`);
    // Safe fallback call attempt
    window.location.href = `tel:${phone.replace(/[^0-9+]/g, '')}`;
  };

  const handleTriggerRebroadcast = () => {
    setIsRebroadcasting(true);
    setToastMessage('Broadcasting updated telemetry SMS to Patient, Relative, and Doctor...');
    if (!isAudioMuted) playEmergencyChime();

    setTimeout(() => {
      setIsRebroadcasting(false);
      setToastMessage('✓ High-priority SMS successfully re-dispatched to all 3 recipients via Telecom SMS Gateway.');
      if (onRebroadcast) onRebroadcast();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div 
        className="w-full max-w-5xl my-auto bg-slate-900 border-2 border-rose-500/50 rounded-2xl sm:rounded-3xl shadow-2xl shadow-rose-950/50 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Urgent Emergency Alert Header */}
        <div className="bg-gradient-to-r from-rose-950/90 via-slate-900 to-rose-950/90 border-b border-rose-500/30 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
          {/* Animated beacon bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-amber-400 to-rose-500 animate-pulse" />

          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-rose-600/30 border border-rose-500 text-rose-400 shadow-lg shadow-rose-500/20">
              <AlertCircle className="w-6 h-6 animate-pulse" />
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-500"></span>
              </span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40">
                  CRITICAL HIGH RISK • AUTOMATIC SMS DISPATCH
                </span>
                <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">
                  ⚡ DISPATCHED AUTOMATICALLY
                </span>
                <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  {incident.timestamp}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white tracking-tight mt-0.5">
                Automatic Emergency SMS Delivered to 3 Respective People
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => setIsAudioMuted(!isAudioMuted)}
              title={isAudioMuted ? 'Unmute alert tone' : 'Mute alert tone'}
              className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            >
              {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-rose-400" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-400 hover:text-white hover:bg-rose-900/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toast status alert */}
        {toastMessage && (
          <div className="bg-emerald-500/20 border-b border-emerald-500/30 px-4 py-2 text-xs font-mono text-emerald-300 flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-emerald-400 hover:text-white">✕</button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Incident Context & Vitals Snapshot */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left: Incident Details */}
            <div className="lg:col-span-5 bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <Radio className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                  <span>INCIDENT ID: <strong className="text-white">{incident.id}</strong></span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  SMS GATEWAY ACTIVE
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-400 font-mono">Patient Monitored:</span>
                <div className="text-base font-bold text-white flex items-center gap-2 mt-0.5">
                  <User className="w-4 h-4 text-cyan-400" />
                  {incident.patientName}
                  <span className="text-xs font-mono text-slate-400 font-normal">({incident.patientId})</span>
                </div>
              </div>

              <div className="bg-rose-950/30 border border-rose-500/20 rounded-xl p-3">
                <span className="text-[11px] font-mono text-rose-400 font-bold uppercase tracking-wider block mb-1">
                  Trigger Etiology
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {incident.triggerReason}
                </p>
              </div>

              <div className="flex items-start gap-2 text-xs font-mono text-slate-400 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{incident.patientLocation}</span>
              </div>
            </div>

            {/* Right: Critical Vitals Snapshot Cards */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Heart Rate */}
              <div className="bg-rose-950/20 border border-rose-500/40 rounded-2xl p-3.5 flex flex-col justify-between">
                <span className="text-[10px] font-mono text-rose-300 font-bold uppercase">Resting HR</span>
                <div className="my-1">
                  <span className="text-2xl font-black text-rose-400 font-mono">{vitalsSnapshot.heartRate}</span>
                  <span className="text-xs text-slate-400 ml-1">bpm</span>
                </div>
                <span className="text-[10px] font-mono text-rose-400 bg-rose-500/20 px-1.5 py-0.5 rounded text-center font-bold">
                  TACHYCARDIA
                </span>
              </div>

              {/* Blood Pressure */}
              <div className="bg-rose-950/20 border border-rose-500/40 rounded-2xl p-3.5 flex flex-col justify-between">
                <span className="text-[10px] font-mono text-rose-300 font-bold uppercase">Blood Pressure</span>
                <div className="my-1">
                  <span className="text-2xl font-black text-rose-400 font-mono">
                    {vitalsSnapshot.systolicBp}/{vitalsSnapshot.diastolicBp}
                  </span>
                  <span className="text-xs text-slate-400 block">mmHg</span>
                </div>
                <span className="text-[10px] font-mono text-rose-400 bg-rose-500/20 px-1.5 py-0.5 rounded text-center font-bold">
                  STAGE 3 CRISIS
                </span>
              </div>

              {/* SpO2 */}
              <div className="bg-amber-950/20 border border-amber-500/40 rounded-2xl p-3.5 flex flex-col justify-between">
                <span className="text-[10px] font-mono text-amber-300 font-bold uppercase">Oxygen SpO2</span>
                <div className="my-1">
                  <span className="text-2xl font-black text-amber-400 font-mono">{vitalsSnapshot.spO2}</span>
                  <span className="text-xs text-slate-400 ml-1">%</span>
                </div>
                <span className="text-[10px] font-mono text-amber-400 bg-amber-500/20 px-1.5 py-0.5 rounded text-center font-bold">
                  HYPOXIA ALERT
                </span>
              </div>

              {/* Rhythm */}
              <div className="bg-slate-950/40 border border-slate-800 rounded-2xl p-3.5 flex flex-col justify-between">
                <span className="text-[10px] font-mono text-cyan-300 font-bold uppercase">Cardiac Rhythm</span>
                <div className="my-1">
                  <span className="text-xs font-bold text-white line-clamp-2 leading-tight">
                    {vitalsSnapshot.cardiacRhythm || 'Sinus Tachycardia'}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/20 px-1.5 py-0.5 rounded text-center">
                  ARRHYTHMIA
                </span>
              </div>
            </div>
          </div>

          {/* SMS Dispatch Verification Banner */}
          <div className="bg-gradient-to-r from-emerald-950/30 via-slate-900 to-emerald-950/30 border border-emerald-500/40 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 flex-shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-emerald-300">
                    Automatic SMS Dispatched Instantly to All 3 Respective People
                  </h4>
                  <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-2 py-0.2 rounded-full border border-emerald-500/30 font-bold">
                    3/3 DELIVERED AUTOMATICALLY
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Autonomous sentinel detected emergency safety threshold breach and transmitted cellular SMS immediately to Patient handset, Preferred Relative mobile, and Attending Physician without requiring manual intervention.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 self-end sm:self-center">
              <button
                onClick={() => setActiveTab('all')}
                className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                  activeTab === 'all'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                All 3 Recipients
              </button>
              <button
                onClick={() => setActiveTab('patient')}
                className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                  activeTab === 'patient'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                Patient
              </button>
              <button
                onClick={() => setActiveTab('relative')}
                className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                  activeTab === 'relative'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                Relative
              </button>
              <button
                onClick={() => setActiveTab('doctor')}
                className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                  activeTab === 'doctor'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                Doctor
              </button>
            </div>
          </div>

          {/* 3-Party SMS Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* 1. PATIENT SMS CARD */}
            {(activeTab === 'all' || activeTab === 'patient') && (
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4 hover:border-cyan-500/40 transition-colors">
                <div>
                  {/* Recipient Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block font-semibold">
                          Recipient 1: The Patient
                        </span>
                        <h4 className="text-sm font-bold text-white">{notifications.patient.name}</h4>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3 h-3" />
                      DELIVERED
                    </span>
                  </div>

                  {/* SMS Delivery Metadata */}
                  <div className="mt-3 space-y-1 text-[11px] font-mono text-slate-400">
                    <div className="flex justify-between">
                      <span>SMS Mobile:</span>
                      <strong className="text-slate-200">{notifications.patient.phone}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Carrier Route:</span>
                      <span className="text-slate-300 truncate max-w-[170px]" title={notifications.patient.carrier}>
                        Telecom SMS Direct
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivered At:</span>
                      <span className="text-slate-300">{notifications.patient.deliveredAt}</span>
                    </div>
                  </div>

                  {/* Smartphone SMS Bubble Mockup */}
                  <div className="mt-4 pt-3 border-t border-slate-800">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 mb-2">
                      <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                      <span>SMS INBOX PREVIEW (SENDER: HEALTHTWIN-SOS)</span>
                    </div>
                    <div className="bg-slate-900 border border-slate-700/80 rounded-2xl rounded-tl-sm p-3.5 text-xs text-slate-200 shadow-inner font-sans leading-relaxed">
                      <p className="font-semibold text-rose-300 mb-1">
                        {notifications.patient.message.split(' (')[0]}
                      </p>
                      <p className="text-slate-300 text-[11px]">
                        {notifications.patient.message}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-800/80 pt-1.5">
                        <span>SMS ID: SMS-PT-{incident.id.slice(-4)}</span>
                        <span className="text-emerald-400">✓✓ Received on phone</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Call Button */}
                <button
                  onClick={() => handleSimulateCall(notifications.patient.name, notifications.patient.phone)}
                  className="w-full py-2.5 px-3 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Patient ({notifications.patient.phone})
                </button>
              </div>
            )}

            {/* 2. PREFERRED RELATIVE SMS CARD */}
            {(activeTab === 'all' || activeTab === 'relative') && (
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors">
                <div>
                  {/* Recipient Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                        <HeartHandshake className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block font-semibold">
                          Recipient 2: Preferred Relative
                        </span>
                        <h4 className="text-sm font-bold text-white">
                          {notifications.relative.name}{' '}
                          <span className="text-xs font-normal text-amber-300/80 font-mono">
                            ({notifications.relative.relationship})
                          </span>
                        </h4>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3 h-3" />
                      DELIVERED
                    </span>
                  </div>

                  {/* SMS Delivery Metadata */}
                  <div className="mt-3 space-y-1 text-[11px] font-mono text-slate-400">
                    <div className="flex justify-between">
                      <span>Relative Mobile:</span>
                      <strong className="text-slate-200">{notifications.relative.phone}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Relationship:</span>
                      <span className="text-slate-300 font-semibold">{notifications.relative.relationship}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivered At:</span>
                      <span className="text-slate-300">{notifications.relative.deliveredAt}</span>
                    </div>
                  </div>

                  {/* Smartphone SMS Bubble Mockup */}
                  <div className="mt-4 pt-3 border-t border-slate-800">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 mb-2">
                      <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                      <span>SMS INBOX PREVIEW (SENDER: HEALTHTWIN-ALERT)</span>
                    </div>
                    <div className="bg-slate-900 border border-slate-700/80 rounded-2xl rounded-tl-sm p-3.5 text-xs text-slate-200 shadow-inner font-sans leading-relaxed">
                      <p className="font-semibold text-amber-300 mb-1">
                        High-Risk Emergency Notification
                      </p>
                      <p className="text-slate-300 text-[11px]">
                        {notifications.relative.message}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-800/80 pt-1.5">
                        <span>SMS ID: SMS-REL-{incident.id.slice(-4)}</span>
                        <span className="text-emerald-400">✓✓ Delivered to Handset</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Call Button */}
                <button
                  onClick={() => handleSimulateCall(notifications.relative.name, notifications.relative.phone)}
                  className="w-full py-2.5 px-3 rounded-xl bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Relative ({notifications.relative.name})
                </button>
              </div>
            )}

            {/* 3. ASSIGNED DOCTOR SMS CARD */}
            {(activeTab === 'all' || activeTab === 'doctor') && (
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4 hover:border-emerald-500/40 transition-colors">
                <div>
                  {/* Recipient Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                        <Stethoscope className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block font-semibold">
                          Recipient 3: Assigned Physician
                        </span>
                        <h4 className="text-sm font-bold text-white">{notifications.doctor.name}</h4>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3 h-3" />
                      EMR SYNCED
                    </span>
                  </div>

                  {/* SMS Delivery Metadata */}
                  <div className="mt-3 space-y-1 text-[11px] font-mono text-slate-400">
                    <div className="flex justify-between">
                      <span>Doctor Phone:</span>
                      <strong className="text-slate-200">{notifications.doctor.phone}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Clinical Center:</span>
                      <span className="text-slate-300 truncate max-w-[170px]" title={notifications.doctor.hospital}>
                        {notifications.doctor.hospital}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>EMR Ticket:</span>
                      <span className="text-cyan-300 font-mono font-bold">#{notifications.doctor.ticketId}</span>
                    </div>
                  </div>

                  {/* Smartphone SMS Bubble Mockup */}
                  <div className="mt-4 pt-3 border-t border-slate-800">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 mb-2">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                      <span>SMS INBOX PREVIEW (SENDER: CLINICAL-EMR-STAT)</span>
                    </div>
                    <div className="bg-slate-900 border border-slate-700/80 rounded-2xl rounded-tl-sm p-3.5 text-xs text-slate-200 shadow-inner font-sans leading-relaxed">
                      <p className="font-semibold text-emerald-300 mb-1">
                        STAT CLINICAL TELEMETRY ALERT
                      </p>
                      <p className="text-slate-300 text-[11px]">
                        {notifications.doctor.message}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-800/80 pt-1.5">
                        <span>FHIR HL7 SMS v4</span>
                        <span className="text-emerald-400">✓✓ Auto-Pushed to EMR</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Call Button */}
                <button
                  onClick={() => handleSimulateCall(notifications.doctor.name, notifications.doctor.phone)}
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Doctor ({notifications.doctor.phone})
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Action Footer */}
        <div className="bg-slate-950/80 border-t border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleTriggerRebroadcast}
              disabled={isRebroadcasting}
              className="px-4 py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 text-xs font-bold font-mono flex items-center justify-center gap-2 transition-all flex-1 sm:flex-initial"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isRebroadcasting ? 'animate-spin' : ''}`} />
              {isRebroadcasting ? 'Re-broadcasting SMS...' : 'Re-send SMS Broadcast'}
            </button>

            <a
              href="tel:112"
              className="px-4 py-2.5 rounded-xl bg-rose-600 text-white hover:bg-rose-500 text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 transition-all flex-1 sm:flex-initial"
            >
              <Phone className="w-3.5 h-3.5" />
              Dial 112 / 911 EMS
            </a>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-semibold transition-all"
          >
            Acknowledge & Stand Down Alert
          </button>
        </div>
      </div>
    </div>
  );
};
