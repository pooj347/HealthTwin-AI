import { KnowledgeGraphNode, KnowledgeGraphLink } from '../types/healthTwin';

export const KNOWLEDGE_GRAPH_NODES: KnowledgeGraphNode[] = [
  // Level 1: Molecular Indicator
  {
    id: 'mol-1',
    label: 'TCF7L2 & BCAA Elevation',
    category: 'molecular',
    value: 'rs7903146 + 512 µmol/L BCAA',
    level: 1,
    status: 'attention',
    description: 'Genomic vulnerability at the TCF7L2 locus compounded by elevated circulating branched-chain amino acids overloading mitochondrial oxidation.'
  },
  {
    id: 'mol-2',
    label: 'Gut Dysbiosis (Low Akkermansia)',
    category: 'molecular',
    value: '0.4% mucosal abundance',
    level: 1,
    status: 'attention',
    description: 'Depleted mucin-degrading beneficial commensals causing subclinical mucosal permeability.'
  },

  // Level 2: Biological Pathway
  {
    id: 'path-1',
    label: 'IRS-1 Serine Kinase / mTORC1 Axis',
    category: 'pathway',
    value: 'Inhibited Tyrosine Phosphorylation',
    level: 2,
    status: 'high-risk',
    description: 'Persistent amino acid and nutrient signaling activates mTORC1/S6K1, phosphorylating IRS-1 at inhibitory serine residues.'
  },
  {
    id: 'path-2',
    label: 'Endotoxin / NF-κB Cascade',
    category: 'pathway',
    value: '+34% NFKB1 transcript activity',
    level: 2,
    status: 'attention',
    description: 'Circulating microbial LPS triggers Toll-Like Receptor 4 (TLR4) on macrophages, generating pro-inflammatory cytokines.'
  },

  // Level 3: Circulating Biomarker
  {
    id: 'bio-1',
    label: 'hs-CRP & Fasting Insulin Spike',
    category: 'biomarker',
    value: 'hs-CRP: 2.4 mg/L | Insulin: 14.2 µIU/mL',
    level: 3,
    status: 'attention',
    description: 'Systemic inflammatory markers and compensatory hyperinsulinemia measured in routine venous serum.'
  },
  {
    id: 'bio-2',
    label: 'Glycated Hemoglobin (HbA1c)',
    category: 'biomarker',
    value: '6.1% (Prediabetic zone)',
    level: 3,
    status: 'attention',
    description: '3-month average of red blood cell hemoglobin glycation indicating persistent postprandial excursions.'
  },

  // Level 4: Physiological State
  {
    id: 'phys-1',
    label: 'Hepatic & Peripheral Insulin Resistance',
    category: 'physiological',
    value: 'HOMA-IR: 2.85 | Autonomic Sympathetic Bias',
    level: 4,
    status: 'high-risk',
    description: 'Liver continues gluconeogenesis unsuppressed; skeletal muscle GLUT-4 translocation slowed, aggravated by 5.8h sleep deficit.'
  },

  // Level 5: Health Risk
  {
    id: 'risk-1',
    label: 'Prediabetes & Metabolic Deterioration',
    category: 'risk',
    value: '62% Current Risk ➔ 71% 180-Day Trajectory',
    level: 5,
    status: 'high-risk',
    description: 'Projected clinical trajectory toward frank metabolic syndrome and early glycemic decompensation unless counterfactual preventive interventions are adopted.'
  }
];

export const KNOWLEDGE_GRAPH_LINKS: KnowledgeGraphLink[] = [
  { source: 'mol-1', target: 'path-1', relation: 'Overactivates', contributionScore: 32 },
  { source: 'mol-2', target: 'path-2', relation: 'Triggers TLR4 via LPS', contributionScore: 22 },
  { source: 'path-1', target: 'bio-1', relation: 'Upregulates', contributionScore: 28 },
  { source: 'path-2', target: 'bio-1', relation: 'Secretes IL-6/CRP', contributionScore: 24 },
  { source: 'bio-1', target: 'phys-1', relation: 'Impedes Glucose Clearance', contributionScore: 38 },
  { source: 'bio-2', target: 'phys-1', relation: 'Reflects Chronic Load', contributionScore: 30 },
  { source: 'phys-1', target: 'risk-1', relation: 'Drives Trajectory', contributionScore: 45 },
];
