import React, { useState, useEffect } from 'react';
import { DisclaimerBanner } from './components/common/DisclaimerBanner';
import { Header } from './components/layout/Header';
import { Navigation } from './components/layout/Navigation';
import { LandingPage } from './components/landing/LandingPage';
import { OverviewDashboard } from './components/overview/OverviewDashboard';
import { HumanTwinVisualizer } from './components/twin/HumanTwinVisualizer';
import { LiveWearables } from './components/monitoring/LiveWearables';
import { ContactlessMonitor } from './components/monitoring/ContactlessMonitor';
import { MultimodalDataCenter } from './components/multimodal/MultimodalDataCenter';
import { MultiOmicsView } from './components/omics/MultiOmicsView';
import { EnvironmentalExposureView } from './components/environment/EnvironmentalExposureView';
import { RiskForecastView } from './components/forecast/RiskForecastView';
import { WhatIfSimulatorView } from './components/simulator/WhatIfSimulatorView';
import { PersonalizedPreventionView } from './components/prevention/PersonalizedPreventionView';
import { ExplainableAiView } from './components/xai/ExplainableAiView';
import { TwinEvolutionView } from './components/evolution/TwinEvolutionView';
import { ClinicalIntelligenceView } from './components/doctor/ClinicalIntelligenceView';
import { ClinicalReportModal } from './components/doctor/ClinicalReportModal';
import { PrivacyFederatedView } from './components/privacy/PrivacyFederatedView';
import { TwinAiAssistant } from './components/assistant/TwinAiAssistant';
import { EarlyWarningDrawer } from './components/common/EarlyWarningDrawer';
import { SettingsModal } from './components/common/SettingsModal';
import { PatientSwitcherModal } from './components/common/PatientSwitcherModal';
import { CreatePatientModal } from './components/patient/CreatePatientModal';
import { BuildTwinAnimationModal } from './components/patient/BuildTwinAnimationModal';
import { EmergencyNotificationModal } from './components/emergency/EmergencyNotificationModal';
import { createEmergencyIncident, createIncidentFromAlert } from './services/emergencySmsService';
import { SYNTHETIC_PATIENTS, PatientDataBundle } from './data/syntheticPatient';
import { EarlyWarningAlert, PatientProfile, EmergencyIncident } from './types/healthTwin';
import {
  NewPatientFormData,
  buildPatientFromForm
} from './engine/twinCalculationEngine';

const STORAGE_CUSTOM_PATIENTS_KEY = 'healthtwin_custom_patients_v2';
const STORAGE_FORM_DATA_KEY = 'healthtwin_custom_formdata_v2';

const loadSavedCustomPatients = (): Record<string, PatientDataBundle> => {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_PATIENTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load custom patients from localStorage', err);
  }
  return {};
};

const loadSavedFormData = (): Record<string, NewPatientFormData> => {
  try {
    const raw = localStorage.getItem(STORAGE_FORM_DATA_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load custom form data from localStorage', err);
  }
  return {};
};

export const App: React.FC = () => {
  // Navigation & UI state
  const [isLandingPage, setIsLandingPage] = useState(false);
  const [currentSection, setCurrentSection] = useState<string>('overview');
  const [isDoctorMode, setIsDoctorMode] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  // Custom Patient Repository in Application State & localStorage
  const [customPatientBundles, setCustomPatientBundles] = useState<Record<string, PatientDataBundle>>(loadSavedCustomPatients);
  const [customFormDataMap, setCustomFormDataMap] = useState<Record<string, NewPatientFormData>>(loadSavedFormData);

  // Active Patient state (Aarav, Elena, Marcus, or any Custom Patient)
  const [activePatientId, setActivePatientId] = useState<string>('aarav');
  const [isPatientSwitcherOpen, setIsPatientSwitcherOpen] = useState<boolean>(false);

  // Dynamic Patient Creation & Animation Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [editingFormData, setEditingFormData] = useState<NewPatientFormData | null>(null);
  const [isBuildAnimationOpen, setIsBuildAnimationOpen] = useState<boolean>(false);
  const [pendingFormData, setPendingFormData] = useState<NewPatientFormData | null>(null);

  // Theme Mode (Dark Mode vs Light Mode)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('healthtwin_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    return 'dark';
  });

  useEffect(() => {
    try {
      localStorage.setItem('healthtwin_theme', theme);
    } catch (e) {}

    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      document.body.classList.remove('dark');
      document.body.classList.add('light', 'theme-light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      document.body.classList.remove('light', 'theme-light');
      document.body.classList.add('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Modals & Drawers
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState<boolean>(false);
  const [activeEmergencyIncident, setActiveEmergencyIncident] = useState<EmergencyIncident | null>(null);

  const handleTriggerEmergencySms = (alert?: EarlyWarningAlert) => {
    const currentActivePatient = allPatientBundles[activePatientId]?.patient || SYNTHETIC_PATIENTS['aarav'].patient;
    let incident: EmergencyIncident;
    if (alert) {
      incident = createIncidentFromAlert(currentActivePatient, alert);
    } else {
      incident = createEmergencyIncident(currentActivePatient);
    }
    setActiveEmergencyIncident(incident);
    setIsEmergencyModalOpen(true);
  };

  // Sync custom patients to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_PATIENTS_KEY, JSON.stringify(customPatientBundles));
    } catch (e) {
      console.error('Failed to persist custom patients', e);
    }
  }, [customPatientBundles]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FORM_DATA_KEY, JSON.stringify(customFormDataMap));
    } catch (e) {
      console.error('Failed to persist custom form data', e);
    }
  }, [customFormDataMap]);

  // Combined cohort registry: Predefined demo profiles + custom generated profiles
  const allPatientBundles: Record<string, PatientDataBundle> = {
    ...SYNTHETIC_PATIENTS,
    ...customPatientBundles
  };

  // Derived patient bundle
  const activePatientData = allPatientBundles[activePatientId] || SYNTHETIC_PATIENTS['aarav'];
  const activePatient = activePatientData.patient;

  // Alerts state
  const [alerts, setAlerts] = useState<EarlyWarningAlert[]>(activePatientData.alerts);

  // Update alerts when active patient changes
  useEffect(() => {
    if (activePatientData?.alerts) {
      setAlerts(activePatientData.alerts);
    }
  }, [activePatientId]);

  const handleMarkAlertRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  };

  const handleSelectPatient = (patientId: string) => {
    setActivePatientId(patientId);
    const newPatient = allPatientBundles[patientId];
    if (newPatient) {
      setAlerts(newPatient.alerts);
    }
  };

  // Triggered when clicking "+ Create New Patient"
  const handleOpenCreatePatient = () => {
    setEditingFormData(null);
    setIsCreateModalOpen(true);
  };

  // Triggered when clicking "Edit & Rebuild" on a custom patient
  const handleEditPatient = (patientId: string) => {
    const existingForm = customFormDataMap[patientId];
    if (existingForm) {
      setEditingFormData(existingForm);
    } else {
      // Reconstruct basic form data from bundle
      const bundle = customPatientBundles[patientId];
      if (bundle) {
        setEditingFormData({
          id: bundle.patient.id,
          name: bundle.patient.name,
          age: bundle.patient.age,
          gender: bundle.patient.gender,
          heightCm: bundle.patient.heightCm,
          weightKg: bundle.patient.weightKg,
          bloodType: bundle.patient.bloodType,
          primaryCondition: bundle.patient.primaryCondition,
          medicalHistory: [],
          familyHistory: [],
          medications: '',
          sleepHours: 7.0,
          exerciseDaysPerWeek: 3,
          stressLevel: 'moderate',
          dietQuality: 'healthy',
          hydrationLiters: 2.0,
          hasWearables: true,
          dailySteps: 7500,
          hrvRmssd: 40,
          hasContactless: true,
          locationType: 'urban',
          estimatedAqi: 50,
          multiOmicsMode: 'synthetic_demo'
        });
      }
    }
    setIsCreateModalOpen(true);
  };

  // Triggered when deleting a custom patient
  const handleDeletePatient = (patientId: string) => {
    setCustomPatientBundles(prev => {
      const copy = { ...prev };
      delete copy[patientId];
      return copy;
    });
    setCustomFormDataMap(prev => {
      const copy = { ...prev };
      delete copy[patientId];
      return copy;
    });
    if (activePatientId === patientId) {
      setActivePatientId('aarav');
    }
  };

  // Submit from form -> triggers animated processing sequence
  const handleFormSubmit = (formData: NewPatientFormData) => {
    setPendingFormData(formData);
    setIsCreateModalOpen(false);
    setIsBuildAnimationOpen(true);
  };

  // When the 6-stage animated sequence completes -> instantiate & navigate
  const handleBuildAnimationComplete = () => {
    if (pendingFormData) {
      const newBundle = buildPatientFromForm(pendingFormData);
      const newId = newBundle.patient.id;

      // Save into custom patient repository
      setCustomPatientBundles(prev => ({
        ...prev,
        [newId]: newBundle
      }));
      setCustomFormDataMap(prev => ({
        ...prev,
        [newId]: { ...pendingFormData, id: newId }
      }));

      // Immediately switch to the new personalized digital twin
      setActivePatientId(newId);
      setAlerts(newBundle.alerts);
      setPendingFormData(null);
    }

    setIsBuildAnimationOpen(false);
    setCurrentSection('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  const handleNavigate = (section: string) => {
    if (section === 'settings') {
      setIsSettingsOpen(true);
      return;
    }
    if (section === 'doctor') {
      setIsDoctorMode(true);
    } else {
      setIsDoctorMode(false);
    }
    setCurrentSection(section);
    setIsLandingPage(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleDoctorMode = () => {
    const nextMode = !isDoctorMode;
    setIsDoctorMode(nextMode);
    if (nextMode) {
      setCurrentSection('doctor');
    } else {
      setCurrentSection('overview');
    }
  };

  const handleResetData = () => {
    setAlerts(activePatientData.alerts);
    setCurrentSection('overview');
  };

  // Custom patient profile list for switcher modal
  const customPatientsList: PatientProfile[] = Object.values(customPatientBundles).map(b => b.patient);

  // Dynamic wearable metrics for LiveWearables
  const heartOrgan = activePatientData.organs.find(o => o.id === 'heart');
  const hrVal = parseInt(heartOrgan?.primaryMetrics.find(m => m.label.includes('HR'))?.value || '78');
  const hrvVal = parseInt(heartOrgan?.primaryMetrics.find(m => m.label.includes('HRV'))?.value || '40');
  const muscOrgan = activePatientData.organs.find(o => o.id === 'musculoskeletal');
  const stepsVal = parseInt(muscOrgan?.primaryMetrics.find(m => m.label.includes('Step'))?.value.replace(/\D/g, '') || '7200');
  const sleepPillar = activePatientData.pillars.find(p => p.id === 'lifestyle')?.sampleMetrics.find(m => m.name.toLowerCase().includes('sleep'))?.value || '7h 00m';

  // If on Landing Page
  if (isLandingPage) {
    return (
      <LandingPage
        onBuildTwin={() => {
          setIsLandingPage(false);
          handleOpenCreatePatient();
        }}
        onExploreDemo={() => {
          setIsLandingPage(false);
          setCurrentSection('overview');
        }}
      />
    );
  }

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-twin-bg text-slate-100'} flex flex-col selection:bg-cyan-500/30 transition-colors duration-200`}>
      
      {/* Sticky Top Disclaimer Banner with Dynamic Patient Label */}
      <DisclaimerBanner activePatient={activePatient} />

      {/* Main Top Header with Patient Switcher & Fast + Create Patient Button */}
      <Header
        currentSection={currentSection}
        isDoctorMode={isDoctorMode}
        activePatient={activePatient}
        onOpenPatientSwitcher={() => setIsPatientSwitcherOpen(true)}
        onToggleDoctorMode={handleToggleDoctorMode}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenAlerts={() => setIsAlertsOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onNavigate={handleNavigate}
        unreadAlertsCount={unreadAlertsCount}
        onCreateNewPatient={handleOpenCreatePatient}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onTriggerEmergencySms={() => handleTriggerEmergencySms()}
      />

      {/* Main Content Layout with Sidebar */}
      <div className="flex-1 flex max-w-[1720px] w-full mx-auto relative">
        
        {/* Sidebar Navigation */}
        <Navigation
          currentSection={currentSection}
          onNavigate={handleNavigate}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          onViewLanding={() => setIsLandingPage(true)}
        />

        {/* Dynamic Viewport Area */}
        <main className="flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          
          {currentSection === 'overview' && (
            <OverviewDashboard
              onNavigate={handleNavigate}
              activePatientData={activePatientData}
              onOpenPatientSwitcher={() => setIsPatientSwitcherOpen(true)}
              onTriggerEmergencySms={() => handleTriggerEmergencySms()}
            />
          )}

          {currentSection === 'twin' && (
            <HumanTwinVisualizer
              onNavigateToSection={handleNavigate}
              organs={activePatientData.organs}
              patientName={`${activePatient.name} (${activePatient.age}Y)`}
            />
          )}

          {currentSection === 'live' && (
            <div className="space-y-8">
              <LiveWearables
                initialHr={hrVal}
                initialHrv={hrvVal}
                initialSteps={stepsVal}
                sleepDuration={sleepPillar}
                patientName={activePatient.name}
              />
              <ContactlessMonitor activePatient={activePatient} />
            </div>
          )}

          {currentSection === 'multimodal' && (
            <MultimodalDataCenter />
          )}

          {currentSection === 'omics' && (
            <MultiOmicsView />
          )}

          {currentSection === 'forecast' && (
            <div className="space-y-8">
              <RiskForecastView
                onNavigateToXai={() => handleNavigate('insights')}
                onNavigateToSimulator={() => handleNavigate('simulator')}
                activePatientData={activePatientData}
              />
              <EnvironmentalExposureView
                patientName={activePatient.name}
                activePatientData={activePatientData}
              />
            </div>
          )}

          {currentSection === 'simulator' && (
            <div className="space-y-8">
              <WhatIfSimulatorView
                onAdoptPreventionPlan={() => handleNavigate('prevention')}
                patientName={activePatient.name}
                activePatientData={activePatientData}
              />
            </div>
          )}

          {currentSection === 'prevention' && (
            <PersonalizedPreventionView activePatientData={activePatientData} />
          )}

          {currentSection === 'insights' && (
            <ExplainableAiView activePatientData={activePatientData} />
          )}

          {currentSection === 'evolution' && (
            <TwinEvolutionView />
          )}

          {currentSection === 'doctor' && (
            <ClinicalIntelligenceView
              onNavigateToSimulator={() => handleNavigate('simulator')}
              activePatientData={activePatientData}
            />
          )}

          {currentSection === 'privacy' && (
            <PrivacyFederatedView />
          )}

        </main>

      </div>

      {/* Patient Switcher Modal: Demo Profiles + Custom Profiles */}
      <PatientSwitcherModal
        isOpen={isPatientSwitcherOpen}
        onClose={() => setIsPatientSwitcherOpen(false)}
        activePatientId={activePatientId}
        onSelectPatient={handleSelectPatient}
        customPatients={customPatientsList}
        onCreateNewPatient={handleOpenCreatePatient}
        onEditPatient={handleEditPatient}
        onDeletePatient={handleDeletePatient}
      />

      {/* Create New Patient Form Modal */}
      <CreatePatientModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingFormData}
        isEditing={Boolean(editingFormData)}
      />

      {/* Short 6-Stage Animated Processing Sequence */}
      <BuildTwinAnimationModal
        isOpen={isBuildAnimationOpen}
        patientName={pendingFormData?.name || 'Judge Profile'}
        onComplete={handleBuildAnimationComplete}
      />

      {/* Floating TwinAI Health Assistant */}
      <TwinAiAssistant
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        onNavigateToSection={handleNavigate}
      />

      {/* Early Warning Notifications Drawer */}
      <EarlyWarningDrawer
        isOpen={isAlertsOpen}
        onClose={() => setIsAlertsOpen(false)}
        alerts={alerts}
        onMarkAsRead={handleMarkAlertRead}
        onNavigateToSection={handleNavigate}
        onTriggerEmergencySms={(alert) => handleTriggerEmergencySms(alert)}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onResetData={handleResetData}
        onExportReport={() => setIsReportModalOpen(true)}
        activePatient={activePatient}
        onOpenPatientSwitcher={() => setIsPatientSwitcherOpen(true)}
        theme={theme}
        onSetTheme={setTheme}
      />

      {/* Clinical Report Export Modal */}
      {isReportModalOpen && (
        <ClinicalReportModal onClose={() => setIsReportModalOpen(false)} activePatientData={activePatientData} />
      )}

      {/* Immediate Emergency SMS Dispatch Modal (Patient + Relative + Doctor) */}
      <EmergencyNotificationModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
        incident={activeEmergencyIncident}
        onRebroadcast={() => {
          const currentActivePatient = allPatientBundles[activePatientId]?.patient || SYNTHETIC_PATIENTS['aarav'].patient;
          setActiveEmergencyIncident(createEmergencyIncident(currentActivePatient));
        }}
      />

    </div>
  );
};

export default App;
