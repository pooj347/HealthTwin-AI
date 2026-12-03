import React, { useState } from 'react';
import {
  Dna,
  TestTube2,
  Microscope,
  FlaskConical,
  Bug,
  Sparkles,
  ArrowRight,
  Info,
  CheckCircle2,
  AlertCircle,
  Network,
  Share2
} from 'lucide-react';
import { OMICS_BIOMARKERS } from '../../data/omicsData';
import { KNOWLEDGE_GRAPH_NODES, KNOWLEDGE_GRAPH_LINKS } from '../../data/knowledgeGraphData';
import { OmicsBiomarker, KnowledgeGraphNode } from '../../types/healthTwin';

export const MultiOmicsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'genomics' | 'transcriptomics' | 'proteomics' | 'metabolomics' | 'microbiome'>('genomics');
  const [selectedGraphNode, setSelectedGraphNode] = useState<KnowledgeGraphNode>(KNOWLEDGE_GRAPH_NODES[0]);

  const tabs = [
    { id: 'genomics', label: 'Genomics', icon: Dna, count: 3 },
    { id: 'transcriptomics', label: 'Transcriptomics', icon: TestTube2, count: 2 },
    { id: 'proteomics', label: 'Proteomics', icon: Microscope, count: 2 },
    { id: 'metabolomics', label: 'Metabolomics', icon: FlaskConical, count: 2 },
    { id: 'microbiome', label: 'Microbiome', icon: Bug, count: 2 },
  ];

  const filteredBiomarkers = OMICS_BIOMARKERS.filter(b => b.layer === activeTab);

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-mono font-bold">
              DEEP PHENOTYPING & MOLECULAR TENSORS
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Next-Gen Sequencing + LC-MS Mass Spectrometry
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Molecular Health Profile (Multi-Omics)
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Deciphering gene expression, circulating proteomic cascades, metabolic byproducts, and enteric commensals.
          </p>
        </div>
      </div>

      {/* 5 Molecular Layers Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-glow-purple'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-purple-400' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-950 text-slate-400">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Biomarker Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBiomarkers.map((bio) => (
          <div
            key={bio.id}
            className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-purple-500/40 transition-all space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400">
                  {bio.category}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                  bio.clinicalSignificance === 'Normal' || bio.clinicalSignificance === 'Protective'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                }`}>
                  {bio.clinicalSignificance}
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-1">{bio.name}</h3>
            </div>

            {/* Measured Value vs Ref */}
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Measured Value:</span>
                <span className="font-mono font-bold text-white">{bio.variantOrValue}</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/80">
                <span className="text-slate-500">Reference:</span>
                <span className="font-mono text-slate-400 text-[11px]">{bio.referenceRange}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-300 leading-relaxed">
              {bio.description}
            </p>

            {/* Associated Genes/Molecules */}
            {bio.associatedGenesOrMolecules && (
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                {bio.associatedGenesOrMolecules.map((gene, idx) => (
                  <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {gene}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Section 13: Molecular ➔ Health Knowledge Graph */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/30 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-400">
              <Network className="w-4 h-4" />
              <span>Section 13 • Causal Biological Representation</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
              Molecular ➔ Health Risk Knowledge Graph
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
            Interactive Causal Chain
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          Tracing how deep molecular variants cascade through biological pathways, serum biomarkers, and physiological states to produce the estimated metabolic risk score. Click any node in the chain to inspect the causal mechanism.
        </p>

        {/* 5-Level Causal Pathway Visualizer */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          {KNOWLEDGE_GRAPH_NODES.map((node, idx) => {
            const isSelected = selectedGraphNode.id === node.id;

            return (
              <div key={node.id} className="relative flex flex-col">
                <button
                  onClick={() => setSelectedGraphNode(node)}
                  className={`p-4 rounded-2xl border text-left transition-all h-full flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-purple-950/50 border-purple-400 shadow-glow-purple text-white'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono mb-2">
                      <span className="text-purple-400 uppercase font-bold">LEVEL 0{node.level}</span>
                      <span className="text-slate-500 uppercase">{node.category}</span>
                    </div>
                    <div className="font-bold text-xs sm:text-sm text-white group-hover:text-purple-300 transition-colors">
                      {node.label}
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] font-mono text-cyan-300 truncate">
                    {node.value}
                  </div>
                </button>

                {/* Arrow connector between levels */}
                {idx < KNOWLEDGE_GRAPH_NODES.length - 1 && (
                  <div className="hidden md:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-full bg-purple-500/30 border border-purple-400 items-center justify-center text-purple-300 pointer-events-none">
                    <ArrowRight className="w-2.5 h-2.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Node Detailed Mechanism Banner */}
        <div className="p-5 rounded-2xl bg-slate-950/70 border border-purple-500/30 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-purple-400 font-bold">
            <Sparkles className="w-4 h-4" />
            <span>CAUSAL ATTRIBUTION STATEMENT:</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            "{selectedGraphNode.description}"
          </p>
          <div className="text-[11px] text-cyan-400/90 font-mono pt-1">
            ➔ This relationship directly contributes to the current metabolic risk estimation.
          </div>
        </div>

        <div className="text-[11px] text-slate-500 font-mono">
          *Research prototype knowledge representation — illustrative causal graph modeling biological systems biology.
        </div>

      </div>

    </div>
  );
};
