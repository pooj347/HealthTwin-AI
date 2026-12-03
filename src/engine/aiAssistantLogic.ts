export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedAction?: string;
  suggestedSection?: string;
}

export const PRESET_PROMPTS = [
  'Why is my metabolic risk increasing?',
  'What affects my sleep score?',
  'What happens if I exercise more?',
  'Why is my confidence score low?',
  'Summarize my health trends.',
  'Which factor should I prioritize?'
];

export function generateAssistantReply(query: string): string {
  const normalized = query.toLowerCase();

  if (normalized.includes('metabolic') || normalized.includes('why is my metabolic risk')) {
    return `Based on your synthesized multimodal telemetry, your estimated metabolic risk (62% today, rising to 71% in 180 days without intervention) is primarily driven by three interacting signals:
1. **Fasting Glucose & HbA1c**: Venous labs show fasting glucose at 108 mg/dL and HbA1c at 6.1%, indicating early insulin resistance.
2. **Subclinical Sleep Deficit**: Averaging 5.8 hours of fragmented sleep elevates nocturnal cortisol and blunts morning insulin sensitivity by an estimated 14%.
3. **Genomic & Metabolomic Loading**: Elevated branched-chain amino acids (512 µmol/L) and your TCF7L2 variant combine to lower pancreatic beta-cell compensation.

*Educational Note: TwinAI provides educational and preventive insights and does not replace professional medical advice.*`;
  }

  if (normalized.includes('sleep') || normalized.includes('sleep score')) {
    return `Your Sleep Domain score is currently 57/100 (Needs Improvement). Here is what the digital twin detects:
- **Duration**: You are averaging 5h 48m per night, creating a cumulative sleep debt of 2.2 hours against your biological need.
- **Micro-awakenings**: Biosensors logged an average of 38 minutes of nocturnal restlessness.
- **Delayed REM/NREM Transition**: Deep restorative slow-wave sleep was truncated by 22%, impairing cellular clearing and muscle glycogen recovery.

Actionable step: Anchoring your wake-up time and avoiding screens 60 minutes before bed can boost your simulated sleep score into the mid-70s within 3 weeks.`;
  }

  if (normalized.includes('exercise') || normalized.includes('more exercise')) {
    return `In our counterfactual simulation engine, expanding your exercise routine from 3 days/week to 5 days/week (including 140 mins of Zone-2 cardio and moderate resistance training) produces the following modeled effects:
- **Metabolic Risk Drop**: Drives an isolated 13 percentage point reduction in 180-day risk (71% ➔ 58%).
- **Resting Heart Rate**: Projected to improve from 82 bpm down to ~76 bpm.
- **Mechanism**: Skeletal muscle contractions stimulate non-insulin-dependent GLUT-4 glucose transporters, clearing circulating blood sugar even with mild insulin resistance.

Combined with 8 hours of sleep and Mediterranean nutrition, this expands to a **30 percentage point overall risk reduction** (down to 41%).`;
  }

  if (normalized.includes('confidence') || normalized.includes('confidence score low')) {
    return `Your Twin Confidence score is 84%, which is solid for clinical and wearable domains (92% and 95% respectively), but tempered by:
- **Multi-Omics Recency**: Your molecular panel was recorded 45 days ago and is only 64% complete.
- **Lifestyle Logging**: Nutritional logs are currently at 78% completeness.

Because the system recognizes when data streams are partial or aging, it widens the prediction interval rather than making overconfident claims. You can increase twin confidence to >92% by syncing a fresh meal diary or updating lab panels in the Multimodal Data Center.`;
  }

  if (normalized.includes('summarize') || normalized.includes('trends')) {
    return `Here is an executive summary of your current HealthTwin state:
- **Overall Health Score**: 78 / 100 (↑ 4.2% from previous baseline).
- **Strongest Domains**: Respiratory (84) and Cardiovascular (81) maintain resilient capacity.
- **Attention Areas**: Sleep (57) and Metabolic (69) represent your primary modifiable risk vector.
- **Key Trajectory**: Without lifestyle modifications, metabolic risk is projected to rise from 62% to 71% over 180 days.
- **Counterfactual Opportunity**: A combined intervention (sleep 8h, 5 days exercise, low-GI nutrition) can reduce projected 180-day risk to 41% (a 30 percentage point improvement).`;
  }

  if (normalized.includes('prioritize') || normalized.includes('factor')) {
    return `According to the feature importance and counterfactual models, your **#1 highest-leverage modifiable priority** is:
**1. Restoring Sleep Duration & Regularity (5.8h ➔ 7.5h+)**
Why: Sleep deprivation is the catalyst accelerating both daytime cortisol release, elevated daytime blood pressure, and impaired hepatic glucose regulation.

Your secondary priority is **Targeted Physical Activity (Zone-2 cardio + resistance)**, which directly bypasses receptor resistance to clear postprandial glucose.`;
  }

  return `I have analyzed your digital twin telemetry regarding "${query}". 

Your digital twin continuously fuses your clinical lab metrics (HbA1c 6.1%), wearable streams (HR 82 bpm, 5.8h sleep), and environmental exposure (AQI 178) to estimate risk trajectories and test simulated interventions.

You can explore specific counterfactual projections by launching the **What-If Simulator**, or review causal pathways in the **Molecular Knowledge Graph**.

*TwinAI provides educational and preventive insights and does not replace professional medical advice.*`;
}
