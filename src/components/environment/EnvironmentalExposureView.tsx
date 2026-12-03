import React from 'react';
import {
  CloudSun,
  Wind,
  Thermometer,
  Droplets,
  Sun,
  Volume2,
  MapPin,
  AlertTriangle,
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';
import { ENVIRONMENTAL_DATA, PatientDataBundle } from '../../data/syntheticPatient';

interface EnvironmentalExposureViewProps {
  patientName?: string;
  activePatientData?: PatientDataBundle;
}

export const EnvironmentalExposureView: React.FC<EnvironmentalExposureViewProps> = ({
  patientName,
  activePatientData
}) => {
  const currentPatientName = patientName || activePatientData?.patient.name || 'Patient';
  const firstName = currentPatientName.split(' ')[0];
  const environmentalData = activePatientData?.environmental || ENVIRONMENTAL_DATA;

  const aqiScore = environmentalData.aqi;
  const aqiCategory =
    aqiScore > 150 ? { label: 'Unhealthy Air', color: 'text-rose-400', border: 'border-rose-500/30' } :
    aqiScore > 100 ? { label: 'Moderate Load', color: 'text-amber-400', border: 'border-amber-500/30' } :
    aqiScore > 50 ? { label: 'Moderate Quality', color: 'text-yellow-400', border: 'border-yellow-500/30' } :
    { label: 'Good Air Quality', color: 'text-emerald-400', border: 'border-emerald-500/30' };

  const pm25Value = environmentalData.pm25;
  const pm25Category =
    pm25Value > 55 ? { label: 'High (µg/m³)', color: 'text-rose-400', border: 'border-rose-500/30' } :
    pm25Value > 35 ? { label: 'Elevated (µg/m³)', color: 'text-amber-400', border: 'border-amber-500/30' } :
    { label: 'Normal (µg/m³)', color: 'text-emerald-400', border: 'border-emerald-500/30' };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 text-xs font-mono font-bold">
              HYPER-LOCAL ENVIRONMENTAL EXPOSURE
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Geo-referenced Sensor Mesh Telemetry • {currentPatientName}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Environmental Health & Ambient Load
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Real-time atmospheric particulates, meteorological stress, and environmental risk amplification for {currentPatientName}.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono self-start sm:self-auto">
          <MapPin className="w-3.5 h-3.5 text-cyan-400" />
          <span>{environmentalData.locationLabel}</span>
        </div>
      </div>

      {/* Primary Impact Callout Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-500/10 via-slate-900 to-amber-500/10 border border-rose-500/30 flex items-start gap-4">
        <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-400 shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <div className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
            Environmental Impact Synthesis
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">
            "{environmentalData.impactStatement}"
          </p>
        </div>
      </div>

      {/* 6 Environmental Telemetry Cards from Prompt Section 14 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        
        {/* AQI */}
        <div className={`glass-panel p-5 rounded-2xl border ${aqiCategory.border}`}>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono">AQI</span>
            <Wind className={`w-4 h-4 ${aqiCategory.color}`} />
          </div>
          <div className="mt-2 text-3xl font-extrabold font-mono text-white">
            {environmentalData.aqi}
          </div>
          <div className={`text-[10px] font-mono ${aqiCategory.color} mt-1 uppercase`}>
            {aqiCategory.label}
          </div>
        </div>

        {/* PM2.5 */}
        <div className={`glass-panel p-5 rounded-2xl border ${pm25Category.border}`}>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono">PM2.5</span>
            <Wind className={`w-4 h-4 ${pm25Category.color}`} />
          </div>
          <div className="mt-2 text-3xl font-extrabold font-mono text-white">
            {environmentalData.pm25}
          </div>
          <div className={`text-[10px] font-mono ${pm25Category.color} mt-1 uppercase`}>
            {pm25Category.label}
          </div>
        </div>

        {/* Temperature */}
        <div className="glass-panel p-5 rounded-2xl border border-amber-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono">Temperature</span>
            <Thermometer className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2 text-3xl font-extrabold font-mono text-white">
            {environmentalData.temperatureCelsius}°C
          </div>
          <div className="text-[10px] font-mono text-amber-400 mt-1 uppercase">
            {environmentalData.temperatureCelsius >= 32 ? 'Elevated Heat' : 'Ambient Comfort'}
          </div>
        </div>

        {/* Humidity */}
        <div className="glass-panel p-5 rounded-2xl border border-blue-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono">Humidity</span>
            <Droplets className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-2 text-3xl font-extrabold font-mono text-white">
            {environmentalData.humidityPercent}%
          </div>
          <div className="text-[10px] font-mono text-blue-400 mt-1 uppercase">
            {environmentalData.humidityPercent >= 65 ? 'High Humidity' : 'Optimal Balance'}
          </div>
        </div>

        {/* UV Index */}
        <div className="glass-panel p-5 rounded-2xl border border-yellow-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono">UV Index</span>
            <Sun className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="mt-2 text-3xl font-extrabold font-mono text-white">
            {environmentalData.uvIndex}
          </div>
          <div className="text-[10px] font-mono text-yellow-400 mt-1 uppercase">
            {environmentalData.uvIndex >= 6 ? 'High Radiation' : environmentalData.uvIndex >= 3 ? 'Moderate Load' : 'Low Solar Load'}
          </div>
        </div>

        {/* Noise */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-700">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono">Acoustic Noise</span>
            <Volume2 className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-2 text-3xl font-extrabold font-mono text-white">
            {environmentalData.noiseDecibels}
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-1 uppercase">
            {environmentalData.noiseDecibels} dB Urban
          </div>
        </div>

      </div>

      {/* Geospatial Micro-Climate Map Visualizer */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white text-lg">Hyper-Local Micro-Climate Particulate Grid</h3>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/30">
            Satellite + Ground Optical Sensors
          </span>
        </div>

        {/* Stylized Geospatial Map Canvas SVG */}
        <div className="relative w-full h-64 rounded-2xl bg-slate-950/80 border border-slate-800 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 600 240">
            {/* Grid Coordinates */}
            <defs>
              <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="600" height="240" fill="url(#gridPattern)" />

            {/* Urban Sector Contours */}
            <path d="M 50 180 Q 200 120 350 160 T 550 100" stroke="rgba(6,182,212,0.2)" strokeWidth="2" fill="none" strokeDasharray="5 5" />
            <path d="M 80 80 Q 250 200 480 60" stroke="rgba(6,182,212,0.15)" strokeWidth="1.5" fill="none" />

            {/* PM2.5 Pollution Heatmap Blobs */}
            <circle cx="340" cy="110" r="70" fill={aqiScore > 100 ? "rgba(244,63,94,0.18)" : "rgba(16,185,129,0.15)"} filter="blur(16px)" />
            <circle cx="340" cy="110" r="35" fill={aqiScore > 100 ? "rgba(244,63,94,0.3)" : "rgba(16,185,129,0.25)"} filter="blur(8px)" />
            <circle cx="180" cy="150" r="50" fill="rgba(245,158,11,0.15)" filter="blur(14px)" />

            {/* Patient Geolocation Marker */}
            <circle cx="330" cy="115" r="14" fill="#06B6D4" opacity="0.3" className="animate-ping" />
            <circle cx="330" cy="115" r="7" fill="#06B6D4" stroke="#FFFFFF" strokeWidth="2" />

            <text x="345" y="119" fill="#F8FAFC" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              {firstName}'s Location (AQI {environmentalData.aqi})
            </text>
          </svg>

          <div className="absolute bottom-3 left-4 text-[11px] font-mono text-slate-400 bg-slate-900/90 px-3 py-1 rounded-lg border border-slate-800">
            Industrial Plume Trajectory: North-Northwest Wind (14 km/h)
          </div>
        </div>
      </div>

    </div>
  );
};
