import { OmicsBiomarker } from '../types/healthTwin';

export const OMICS_BIOMARKERS: OmicsBiomarker[] = [
  // Genomics
  {
    id: 'gen-1',
    layer: 'genomics',
    name: 'TCF7L2 rs7903146 (C;T Heterozygote)',
    category: 'Beta-Cell & Incretin Axis',
    variantOrValue: 'Risk Allele (T) Present',
    referenceRange: 'C/C (Normal)',
    clinicalSignificance: 'Elevated Risk',
    impactPercent: 24,
    associatedGenesOrMolecules: ['GLP-1', 'Insulin Exocytosis'],
    description: 'Associated with impaired glucagon-like peptide-1 (GLP-1) secretion and accelerated decline in pancreatic beta-cell sensitivity.'
  },
  {
    id: 'gen-2',
    layer: 'genomics',
    name: 'Polygenic Risk Score: T2D (PRS-M)',
    category: 'Genome-Wide Multigenic Vector',
    variantOrValue: '74th Percentile',
    referenceRange: '10th - 50th Percentile',
    clinicalSignificance: 'Elevated Risk',
    impactPercent: 18,
    associatedGenesOrMolecules: ['PPARG', 'KCNJ11', 'FTO'],
    description: 'Cumulative polygenic weighting indicates hereditary vulnerability to peripheral insulin resistance under sedentary and sleep-deprived conditions.'
  },
  {
    id: 'gen-3',
    layer: 'genomics',
    name: 'APOE Genotype (E3 / E3)',
    category: 'Lipid & Neuro Metabolism',
    variantOrValue: 'Neutral Isoform',
    referenceRange: 'E3 / E3 (Wild type)',
    clinicalSignificance: 'Normal',
    impactPercent: 0,
    associatedGenesOrMolecules: ['Apolipoprotein E', 'LDL-C clearance'],
    description: 'Wild-type neutral cardiovascular and neurovascular baseline risk for cholesterol transport kinetics.'
  },

  // Transcriptomics
  {
    id: 'tra-1',
    layer: 'transcriptomics',
    name: 'IRS1 mRNA Gene Expression',
    category: 'Insulin Receptor Substrate-1',
    variantOrValue: '-28% vs Age-Matched Reference',
    referenceRange: '0.85 - 1.15 Relative Fold',
    clinicalSignificance: 'Altered',
    impactPercent: 19,
    associatedGenesOrMolecules: ['PI3K', 'AKT Phosphorylation'],
    description: 'Down-regulated insulin signaling cascade in peripheral mononuclear blood cells, corroborating subclinical insulin resistance.'
  },
  {
    id: 'tra-2',
    layer: 'transcriptomics',
    name: 'NFKB1 / RELA Inflammatory Cluster',
    category: 'Transcriptional Inflammation',
    variantOrValue: '+34% Relative Overexpression',
    referenceRange: '< 1.10 Relative Fold',
    clinicalSignificance: 'Elevated Risk',
    impactPercent: 15,
    associatedGenesOrMolecules: ['IL-6', 'TNF-alpha', 'ICAM-1'],
    description: 'Mild systemic sterile inflammatory transcript signature, closely correlating with fragmented sleep epochs and high particulate AQI.'
  },

  // Proteomics
  {
    id: 'pro-1',
    layer: 'proteomics',
    name: 'High-Sensitivity C-Reactive Protein (hs-CRP)',
    category: 'Vascular & Systemic Inflammation',
    variantOrValue: '2.4 mg/L',
    referenceRange: '< 1.0 mg/L (Optimal)',
    clinicalSignificance: 'Elevated Risk',
    impactPercent: 16,
    associatedGenesOrMolecules: ['Hepatic acute phase', 'Endothelial IL-1beta'],
    description: 'Low-grade chronic vascular inflammation placing patient in intermediate cardiovascular and cardiometabolic risk category.'
  },
  {
    id: 'pro-2',
    layer: 'proteomics',
    name: 'Adiponectin (Total Serum)',
    category: 'Insulin-Sensitizing Adipokine',
    variantOrValue: '6.8 µg/mL',
    referenceRange: '10.0 - 25.0 µg/mL',
    clinicalSignificance: 'Altered',
    impactPercent: 14,
    associatedGenesOrMolecules: ['AMPK Activation', 'Fatty Acid Oxidation'],
    description: 'Suppressed adiponectin secretion reduces peripheral glucose uptake and lipid clearance in skeletal muscle.'
  },

  // Metabolomics
  {
    id: 'met-1',
    layer: 'metabolomics',
    name: 'Branched-Chain Amino Acids (BCAA)',
    category: 'Essential Amino Acid Catabolism',
    variantOrValue: '512 µmol/L (Valine / Leucine)',
    referenceRange: '310 - 450 µmol/L',
    clinicalSignificance: 'Elevated Risk',
    impactPercent: 21,
    associatedGenesOrMolecules: ['BCAT2', 'BCKDH', 'Mitochondrial Overload'],
    description: 'Elevated circulating BCAAs are a validated predictive metabolite biomarker for progression to impaired glucose tolerance.'
  },
  {
    id: 'met-2',
    layer: 'metabolomics',
    name: 'Fasting Plasma Insulin & HOMA-IR Proxy',
    category: 'Endocrine Glucose Regulation',
    variantOrValue: '14.2 µIU/mL (HOMA-IR 2.85)',
    referenceRange: '< 10.0 µIU/mL (HOMA-IR < 1.8)',
    clinicalSignificance: 'Elevated Risk',
    impactPercent: 22,
    associatedGenesOrMolecules: ['Beta-cell compensation', 'Hepatic gluconeogenesis'],
    description: 'Compensatory hyperinsulinemia sustaining near-normal fasting blood glucose at the expense of metabolic pancreatic workload.'
  },

  // Microbiome
  {
    id: 'mic-1',
    layer: 'microbiome',
    name: 'Firmicutes / Bacteroidetes Ratio',
    category: 'Enteric Phylum Diversity',
    variantOrValue: '3.2 : 1',
    referenceRange: '1.2 : 1 - 2.0 : 1',
    clinicalSignificance: 'Altered',
    impactPercent: 11,
    associatedGenesOrMolecules: ['Short-Chain Fatty Acids', 'Energy Extraction'],
    description: 'Elevated F/B ratio correlates with increased caloric harvest from complex polysaccharides and metabolic endotoxemia.'
  },
  {
    id: 'mic-2',
    layer: 'microbiome',
    name: 'Akkermansia muciniphila Abundance',
    category: 'Gut Mucosal Barrier Integrity',
    variantOrValue: '0.4% Relative Abundance',
    referenceRange: '1.5% - 4.0% Abundance',
    clinicalSignificance: 'Altered',
    impactPercent: 13,
    associatedGenesOrMolecules: ['Mucus Layer', 'GLP-1 release', 'Zonulin'],
    description: 'Low abundance of gut barrier-protective Akkermansia permits mild lipopolysaccharide (LPS) translocation, promoting subclinical inflammation.'
  }
];
