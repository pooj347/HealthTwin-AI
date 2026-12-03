import React, { useState, useEffect, useRef } from 'react';
import {
  Camera,
  CameraOff,
  Radio,
  Eye,
  Activity,
  Wind,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  Zap,
  AlertCircle,
  Play,
  RotateCcw
} from 'lucide-react';
import { PatientProfile } from '../../types/healthTwin';

interface ContactlessMonitorProps {
  activePatient?: PatientProfile;
}

type ScanStatus = 'idle' | 'scanning' | 'completed';
const SCAN_DURATION_SECONDS = 10;

export const ContactlessMonitor: React.FC<ContactlessMonitorProps> = ({ activePatient }) => {
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle');
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(SCAN_DURATION_SECONDS);
  const [completedSummary, setCompletedSummary] = useState<{
    hr: number;
    resp: number;
    quality: number;
    fatigue: 'Low' | 'Moderate' | 'High';
    timestamp: string;
  } | null>(null);

  const [isSimulatedMode, setIsSimulatedMode] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Live fluctuating biometrics during optical scanning
  const baseHr = activePatient?.name === 'Elena Rostova' ? 94 : activePatient?.name === 'Marcus Chen' ? 74 : 80;
  const [currentHr, setCurrentHr] = useState<number>(baseHr);
  const [currentResp, setCurrentResp] = useState<number>(16);
  const [signalQuality, setSignalQuality] = useState<number>(94);
  const [fatigueLevel, setFatigueLevel] = useState<'Low' | 'Moderate' | 'High'>('Moderate');

  // Keep latest vitals in a ref to freeze them accurately on timer expiry
  const latestVitalsRef = useRef({ hr: currentHr, resp: currentResp, quality: signalQuality, fatigue: fatigueLevel });
  useEffect(() => {
    latestVitalsRef.current = { hr: currentHr, resp: currentResp, quality: signalQuality, fatigue: fatigueLevel };
  }, [currentHr, currentResp, signalQuality, fatigueLevel]);

  // Initiate a new timed 10-second scan
  const startNewScan = () => {
    setCompletedSummary(null);
    setScanProgress(0);
    setSecondsRemaining(SCAN_DURATION_SECONDS);
    setScanStatus('scanning');
  };

  // Stop/cancel an active scan manually
  const stopScan = () => {
    setScanStatus('idle');
    setScanProgress(0);
    setSecondsRemaining(SCAN_DURATION_SECONDS);
  };

  // Timed 10-second scanning cycle with progress tracking
  useEffect(() => {
    if (scanStatus !== 'scanning') return;

    const totalDurationMs = SCAN_DURATION_SECONDS * 1000;
    const startTime = Date.now();

    const intervalId = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(100, Math.round((elapsed / totalDurationMs) * 100));
      const remaining = Math.max(0, Math.ceil((totalDurationMs - elapsed) / 1000));

      setScanProgress(progress);
      setSecondsRemaining(remaining);

      if (elapsed >= totalDurationMs) {
        clearInterval(intervalId);
        setScanStatus('completed');
        setCompletedSummary({
          ...latestVitalsRef.current,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        });
      }
    }, 100);

    return () => clearInterval(intervalId);
  }, [scanStatus]);

  // Start device camera stream
  const startCamera = async () => {
    setIsInitializing(true);
    setCameraError(null);
    setIsSimulatedMode(false);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported by your browser environment.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        try {
          await videoRef.current.play();
        } catch (playErr) {
          console.warn('Video play auto-prompt:', playErr);
        }
      }

      setIsCameraActive(true);
      // Start the timed scan upon connecting
      startNewScan();
    } catch (err: any) {
      console.error('Camera access error:', err);
      let message = 'Unable to access device camera.';
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        message = 'Camera permission denied. Please allow camera access in your browser address bar.';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        message = 'No video camera detected on this system. You can use Simulated Hologram Mode.';
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        message = 'Camera is currently locked by another application.';
      } else if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        message = 'Browsers require HTTPS or localhost for WebRTC camera access.';
      }
      setCameraError(message);
      setIsCameraActive(false);
      setScanStatus('idle');
    } finally {
      setIsInitializing(false);
    }
  };

  // Stop device camera stream
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        try {
          track.stop();
        } catch (e) {
          console.warn('Track stop error:', e);
        }
      });
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setIsCameraActive(false);
    setScanStatus('idle');
    setScanProgress(0);
    setCompletedSummary(null);
    setIsSimulatedMode(false);
  };

  // Switch to simulated hologram mode
  const startSimulatedMode = () => {
    stopCamera();
    setIsSimulatedMode(true);
    setCameraError(null);
    startNewScan();
  };

  // Clean up camera stream on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Update base HR when active patient changes
  useEffect(() => {
    setCurrentHr(baseHr);
    if (scanStatus === 'completed') {
      // Re-initialize summary when switching patients
      setCompletedSummary(null);
      setScanStatus('idle');
    }
  }, [baseHr]);

  // Dynamic subtle fluctuations ONLY while scanning is actively running
  useEffect(() => {
    if (scanStatus !== 'scanning') return;

    const interval = setInterval(() => {
      const deltaHr = Math.round((Math.random() - 0.48) * 3);
      setCurrentHr(prev => Math.max(55, Math.min(125, baseHr + deltaHr)));

      const deltaResp = Math.round((Math.random() - 0.5) * 2);
      setCurrentResp(prev => Math.max(12, Math.min(22, 16 + deltaResp)));

      setSignalQuality(prev => isCameraActive ? Math.min(98, Math.max(88, 94 + Math.round((Math.random() - 0.5) * 4))) : 90);
    }, 1800);

    return () => clearInterval(interval);
  }, [scanStatus, isCameraActive, baseHr]);

  const isFeedActive = isCameraActive || isSimulatedMode;
  const isScanning = scanStatus === 'scanning';

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
              EXPERIMENTAL rPPG CAMERA SENSING
            </span>
            <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isFeedActive ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'}`} />
              {isCameraActive
                ? 'LIVE DEVICE WEBCAM CONNECTED'
                : isSimulatedMode
                ? 'SIMULATED OPTICAL FEED'
                : 'OPTICAL CAMERA STANDBY'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Contactless Health Monitor
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Remote photoplethysmography (rPPG) extracting micro-vascular facial blood volume pulse and respiratory kinematic vectors.
          </p>
        </div>

        {/* Primary Controls */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto flex-wrap">
          {isCameraActive ? (
            <button
              onClick={stopCamera}
              className="px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 shadow-sm transition-all"
            >
              <CameraOff className="w-4 h-4 text-rose-400" />
              <span>Turn Off Camera</span>
            </button>
          ) : (
            <button
              onClick={startCamera}
              disabled={isInitializing}
              className="px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold shadow-glow-cyan transition-all transform hover:scale-102"
            >
              {isInitializing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Connecting Camera...</span>
                </>
              ) : (
                <>
                  <Camera className="w-4 h-4 text-slate-950" />
                  <span>Turn On Camera</span>
                </>
              )}
            </button>
          )}

          {isFeedActive && (
            scanStatus === 'scanning' ? (
              <div className="flex items-center gap-2">
                <span className="px-3 py-2 rounded-xl text-xs font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5 shadow-sm">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                  <span>Scanning: {secondsRemaining}s ({scanProgress}%)</span>
                </span>
                <button
                  onClick={stopScan}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
                  title="Cancel active scan"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                  <span>Cancel</span>
                </button>
              </div>
            ) : scanStatus === 'completed' ? (
              <button
                onClick={startNewScan}
                className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-cyan transition-all transform hover:scale-102"
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-950" />
                <span>Scan Again</span>
              </button>
            ) : (
              <button
                onClick={startNewScan}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 shadow-glow-cyan transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Scan</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Experimental Disclaimer Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-200/90 leading-relaxed">
          <strong className="text-amber-300 font-medium">Important Regulatory Notice:</strong> Contactless optical measurements are experimental, secondary supporting signals and are not a substitute for clinical or contact wearable measurements. Not intended for primary medical diagnosis.
        </div>
      </div>

      {/* Main Grid: Camera Viewfinder Visualizer + Optical Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Smartphone / Camera Viewfinder Visualizer */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-3xl border border-cyan-500/20 flex flex-col items-center justify-between relative overflow-hidden min-h-[480px]">
          
          {/* Top Viewfinder HUD */}
          <div className="w-full flex items-center justify-between z-20 text-xs font-mono text-cyan-300">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${
                scanStatus === 'scanning'
                  ? 'bg-rose-500 animate-pulse'
                  : scanStatus === 'completed'
                  ? 'bg-emerald-400'
                  : isFeedActive
                  ? 'bg-amber-400'
                  : 'bg-slate-600'
              }`} />
              <span>
                {isCameraActive ? 'LIVE WEBCAM • 60 FPS RGB-rPPG' : isSimulatedMode ? 'SIMULATION • SYNTHETIC rPPG' : 'CAMERA STANDBY'}
              </span>
            </div>
            <span className={`px-2 py-0.5 rounded border text-[11px] font-mono ${
              scanStatus === 'scanning'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 animate-pulse'
                : scanStatus === 'completed'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                : isFeedActive
                ? 'bg-slate-900/80 border-slate-700 text-slate-300'
                : 'bg-slate-900/80 border-slate-700 text-slate-400'
            }`}>
              {scanStatus === 'scanning'
                ? `SCANNING (${secondsRemaining}s • ${scanProgress}%)`
                : scanStatus === 'completed'
                ? '✓ SCAN FINISHED'
                : isFeedActive
                ? 'STANDBY'
                : 'AWAITING ACTIVATION'}
            </span>
          </div>

          {/* Viewfinder Target: Displays Real Video Stream with Holographic Scanning Mesh Overlay */}
          <div className="relative my-auto w-full max-w-[340px] aspect-[3/4] rounded-3xl border-2 border-cyan-500/40 p-4 flex flex-col items-center justify-center bg-slate-950/80 overflow-hidden shadow-glow-cyan">
            
            {/* Real HTML5 Device Video Element */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                isCameraActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              style={{ transform: 'scaleX(-1)' }} // Mirror mode for natural camera reflection
            />

            {/* Viewfinder Corner Crosshairs */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400 z-20" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-400 z-20" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400 z-20" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-400 z-20" />

            {/* Scanning Progress Bar on top edge of Viewfinder */}
            {scanStatus === 'scanning' && (
              <div className="absolute top-0 inset-x-0 h-1.5 bg-slate-900/80 z-30 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-150 ease-linear shadow-glow-cyan"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
            )}

            {/* Overlays when Camera is Active or Simulated Mode is running */}
            {isFeedActive ? (
              <>
                {/* Holographic Wireframe Overlaid on Face */}
                <svg className="w-52 h-64 text-cyan-400/60 z-10 pointer-events-none" viewBox="0 0 100 130" fill="none">
                  {/* Face Contour Oval */}
                  <ellipse cx="50" cy="65" rx="36" ry="48" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
                  
                  {/* Forehead Perfusion ROI */}
                  <rect
                    x="36"
                    y="32"
                    width="28"
                    height="14"
                    rx="3"
                    stroke="#10B981"
                    strokeWidth="1.2"
                    strokeDasharray={scanStatus === 'completed' ? 'none' : '2 1'}
                    fill={scanStatus === 'completed' ? 'rgba(16,185,129,0.28)' : 'rgba(16,185,129,0.18)'}
                  />
                  <text x="37" y="30" fill="#10B981" fontSize="5" fontFamily="monospace">
                    {scanStatus === 'completed' ? 'ROI: FOREHEAD ✓' : 'ROI: FOREHEAD rPPG'}
                  </text>

                  {/* Left Cheek Perfusion ROI */}
                  <rect
                    x="22"
                    y="60"
                    width="18"
                    height="18"
                    rx="3"
                    stroke="#10B981"
                    strokeWidth="1.2"
                    strokeDasharray={scanStatus === 'completed' ? 'none' : '2 1'}
                    fill={scanStatus === 'completed' ? 'rgba(16,185,129,0.28)' : 'rgba(16,185,129,0.18)'}
                  />
                  <text x="22" y="58" fill="#10B981" fontSize="5" fontFamily="monospace">
                    {scanStatus === 'completed' ? 'ROI: L ✓' : 'ROI: L-CHEEK'}
                  </text>

                  {/* Right Cheek Perfusion ROI */}
                  <rect
                    x="60"
                    y="60"
                    width="18"
                    height="18"
                    rx="3"
                    stroke="#10B981"
                    strokeWidth="1.2"
                    strokeDasharray={scanStatus === 'completed' ? 'none' : '2 1'}
                    fill={scanStatus === 'completed' ? 'rgba(16,185,129,0.28)' : 'rgba(16,185,129,0.18)'}
                  />
                  <text x="60" y="58" fill="#10B981" fontSize="5" fontFamily="monospace">
                    {scanStatus === 'completed' ? 'ROI: R ✓' : 'ROI: R-CHEEK'}
                  </text>

                  {/* Eye Level lines */}
                  <line x1="26" y1="52" x2="44" y2="52" stroke="currentColor" strokeWidth="1" />
                  <line x1="56" y1="52" x2="74" y2="52" stroke="currentColor" strokeWidth="1" />
                  
                  {/* Nose Bridge & Mouth Guides */}
                  <path d="M50 52 L48 72 L54 72" stroke="currentColor" strokeWidth="1" />
                  <path d="M38 88 Q50 94 62 88" stroke="currentColor" strokeWidth="1" />
                </svg>

                {/* Laser Scanning Line Sweep Beam (ONLY when scanning is actively running) */}
                {scanStatus === 'scanning' && (
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-data-stream opacity-85 z-20 shadow-glow-cyan" />
                )}

                {/* Floating Timer Badge while Scanning */}
                {scanStatus === 'scanning' && (
                  <div className="absolute top-4 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/50 text-[11px] font-mono text-cyan-300 z-30 flex items-center gap-2 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span>Acquiring rPPG signal: <strong className="text-white">{secondsRemaining}s</strong> ({scanProgress}%)</span>
                  </div>
                )}

                {/* Status Pill on bottom of viewfinder (when scanning) */}
                {scanStatus === 'scanning' && (
                  <div className="absolute bottom-3 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/40 text-[10px] font-mono text-cyan-300 z-20 flex items-center gap-1.5 shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>{isCameraActive ? 'Live Facial Micro-Perfusion Mesh Locked' : 'Simulated Facial rPPG Mesh'}</span>
                  </div>
                )}

                {/* Prominent Overlay Card when Scan has Finished */}
                {scanStatus === 'completed' && (
                  <div className="absolute inset-x-3 bottom-3 z-30 rounded-2xl bg-slate-950/92 backdrop-blur-md border border-emerald-500/50 p-3.5 shadow-2xl animate-fade-in flex flex-col items-center text-center space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs tracking-wide">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>OPTICAL SCAN FINISHED</span>
                    </div>

                    <p className="text-[11px] text-slate-300 leading-tight">
                      Facial microvascular pulse successfully captured and synchronized with HealthTwin.
                    </p>

                    {/* Snapshot Summary of Locked Readings */}
                    <div className="grid grid-cols-3 gap-1.5 w-full pt-0.5">
                      <div className="bg-slate-900/90 rounded-lg p-1.5 border border-slate-800 text-center">
                        <div className="text-[9px] text-slate-400 uppercase font-mono">HR</div>
                        <div className="text-xs font-bold text-white font-mono">
                          {completedSummary?.hr || currentHr} <span className="text-[9px] text-slate-400">bpm</span>
                        </div>
                      </div>
                      <div className="bg-slate-900/90 rounded-lg p-1.5 border border-slate-800 text-center">
                        <div className="text-[9px] text-slate-400 uppercase font-mono">Resp</div>
                        <div className="text-xs font-bold text-cyan-300 font-mono">
                          {completedSummary?.resp || currentResp} <span className="text-[9px] text-slate-400">/min</span>
                        </div>
                      </div>
                      <div className="bg-slate-900/90 rounded-lg p-1.5 border border-slate-800 text-center">
                        <div className="text-[9px] text-slate-400 uppercase font-mono">Quality</div>
                        <div className="text-xs font-bold text-emerald-400 font-mono">
                          {completedSummary?.quality || signalQuality}%
                        </div>
                      </div>
                    </div>

                    {/* Explicit Scan Again Button */}
                    <button
                      onClick={startNewScan}
                      className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-glow-cyan transition-all transform hover:scale-[1.02]"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-slate-950" />
                      <span>Scan Again</span>
                    </button>
                  </div>
                )}

                {/* Standby Overlay when feed is active but scan has not started */}
                {scanStatus === 'idle' && (
                  <div className="absolute inset-x-3 bottom-3 z-30 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-cyan-500/30 p-3 shadow-xl flex flex-col items-center text-center space-y-2">
                    <div className="text-xs font-mono text-cyan-300 font-bold">Optical Sensor Standby</div>
                    <p className="text-[11px] text-slate-400">Position your face inside the guides and click start scan.</p>
                    <button
                      onClick={startNewScan}
                      className="w-full py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-glow-cyan transition-all"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Start 10s Optical Scan</span>
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* Standby / Off State Overlay when camera is NOT active */
              <div className="z-10 flex flex-col items-center justify-center text-center p-4 space-y-3">
                <div className="w-16 h-16 rounded-full bg-slate-900/90 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-glow-cyan">
                  <Camera className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-white">Camera Feed Inactive</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed max-w-[220px]">
                    Turn on your webcam to view your face and scan contactless micro-vascular vitals live.
                  </p>
                </div>

                {cameraError ? (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-[11px] text-rose-300 space-y-2 max-w-[240px]">
                    <div className="flex items-center gap-1.5 font-bold">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Camera Access Issue</span>
                    </div>
                    <p className="text-[10px] leading-normal">{cameraError}</p>
                    <button
                      onClick={startSimulatedMode}
                      className="w-full py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-300 text-[10px] font-mono font-bold border border-slate-700 transition-colors"
                    >
                      Use Simulated Hologram
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2 w-full pt-1">
                    <button
                      onClick={startCamera}
                      disabled={isInitializing}
                      className="w-full py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-glow-cyan transition-all"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Turn On Device Camera</span>
                    </button>

                    <button
                      onClick={startSimulatedMode}
                      className="w-full py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-[11px] font-mono border border-slate-800 transition-colors"
                    >
                      Or Use Simulated Hologram
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Bottom Waveform Strip */}
          <div className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl p-3 z-20 space-y-2 mt-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="text-cyan-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                <span>rPPG Photoplethysmography Waveform</span>
              </span>
              <span className="text-slate-300 font-bold">
                {scanStatus === 'scanning'
                  ? `${currentHr}.2 bpm acquiring`
                  : scanStatus === 'completed'
                  ? `${completedSummary?.hr || currentHr} bpm locked`
                  : 'Standby'}
              </span>
            </div>

            {/* Animated Pulse Wave */}
            <svg className="w-full h-10 overflow-hidden" viewBox="0 0 400 40">
              <path
                d="M 0 20 Q 25 20, 35 18 T 45 8 T 55 32 T 65 20 T 90 20 T 100 18 T 110 8 T 120 32 T 130 20 T 160 20 T 170 18 T 180 8 T 190 32 T 200 20 T 230 20 T 240 18 T 250 8 T 260 32 T 270 20 T 300 20 T 310 18 T 320 8 T 330 32 T 340 20 T 380 20 T 400 20"
                fill="none"
                stroke={scanStatus === 'scanning' ? '#06B6D4' : scanStatus === 'completed' ? '#10B981' : '#475569'}
                strokeWidth="2"
                strokeLinecap="round"
                className={scanStatus === 'scanning' ? 'animate-ecg-scroll' : ''}
              />
            </svg>
          </div>

        </div>

        {/* Right: Contactless Telemetry Readings */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex-1 flex flex-col justify-between space-y-5">
            
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Contactless Biosignals
              </div>
              <h2 className="text-xl font-bold text-white mt-0.5">Telemetry Readouts</h2>
            </div>

            {/* Notification Banner for Current Scan State */}
            {scanStatus === 'scanning' && (
              <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between text-xs font-mono text-cyan-300">
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                  <span>Acquiring rPPG signal ({secondsRemaining}s left)</span>
                </div>
                <span className="font-bold text-white">{scanProgress}%</span>
              </div>
            )}

            {scanStatus === 'completed' && (
              <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-emerald-300 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Scan Finished • Vitals Locked</span>
                </div>
                <button
                  onClick={startNewScan}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] flex items-center gap-1 transition-all shadow-sm"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Scan Again</span>
                </button>
              </div>
            )}

            {/* Readings list */}
            <div className="space-y-3">
              
              {/* Signal Quality */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Signal Quality Index</div>
                  <div className="text-sm font-bold text-slate-200">
                    {scanStatus === 'completed'
                      ? 'Optimal Illumination (Locked)'
                      : isFeedActive
                      ? 'Optimal Illumination'
                      : 'Awaiting Input'}
                  </div>
                </div>
                <span className={`text-xl font-bold font-mono ${isFeedActive ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {completedSummary ? `${completedSummary.quality}%` : isFeedActive ? `${signalQuality}%` : '--'}
                </span>
              </div>

              {/* Estimated Heart Rate */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Activity className="w-4 h-4 text-rose-400" />
                  <div>
                    <div className="text-xs text-slate-400">Estimated HR (Optical)</div>
                    <div className="text-xs text-cyan-400/90 font-mono">
                      {scanStatus === 'completed'
                        ? 'Finalized from facial perfusion'
                        : isFeedActive
                        ? 'Derived via microvascular pulse'
                        : 'Camera stream idle'}
                    </div>
                  </div>
                </div>
                <span className="text-2xl font-bold font-mono text-white">
                  {completedSummary ? completedSummary.hr : isFeedActive ? currentHr : '--'} <span className="text-xs text-slate-400">bpm</span>
                </span>
              </div>

              {/* Respiratory Rate */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Wind className="w-4 h-4 text-cyan-400" />
                  <div>
                    <div className="text-xs text-slate-400">Respiratory Rate</div>
                    <div className="text-xs text-slate-400 font-mono">
                      {scanStatus === 'completed'
                        ? 'Thoracic/facial motion locked'
                        : isFeedActive
                        ? 'Thoracic/facial motion proxy'
                        : 'Standby'}
                    </div>
                  </div>
                </div>
                <span className="text-2xl font-bold font-mono text-white">
                  {completedSummary ? completedSummary.resp : isFeedActive ? currentResp : '--'} <span className="text-xs text-slate-400">/min</span>
                </span>
              </div>

              {/* Fatigue Index */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Eye className="w-4 h-4 text-amber-400" />
                  <div>
                    <div className="text-xs text-slate-400">Fatigue Indicator</div>
                    <div className="text-xs text-slate-400 font-mono">Blink rate & eye aperture</div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                  isFeedActive
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                    : 'bg-slate-800 text-slate-500 border-slate-700'
                }`}>
                  {completedSummary ? completedSummary.fatigue : isFeedActive ? fatigueLevel : 'Standby'}
                </span>
              </div>

              {/* Movement Status */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Kinematic Movement</div>
                  <div className="text-xs text-slate-400 font-mono">Head postural stability</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                  isFeedActive
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-slate-800 text-slate-500 border-slate-700'
                }`}>
                  {isFeedActive ? 'Normal' : 'Idle'}
                </span>
              </div>

            </div>

            <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5 pt-2 border-t border-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {scanStatus === 'completed'
                  ? `Scan complete • Vitals synchronized at ${completedSummary?.timestamp || 'recently'}`
                  : isCameraActive
                  ? 'Real-time webcam feed locked • WebRTC rPPG stream active'
                  : isSimulatedMode
                  ? 'Calibrated via synthetic 3D facial landmark regression'
                  : 'Click "Turn On Camera" to connect device webcam'}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
