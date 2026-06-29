import React, { useEffect, useState, useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Database, Cpu, Hammer, FileText, Award, GitBranch, LineChart, Layers, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// High-fidelity custom node styling fit for dark-mode AI applications
const CustomNode = ({ data }) => {
  const getCategoryStyles = (category) => {
    switch (category?.toLowerCase()) {
      case 'model':
        return {
          icon: <Cpu className="w-4 h-4 text-blue-400 animate-pulse" />,
          bg: 'from-slate-900/95 to-blue-950/40',
          border: 'border-blue-500/30 group-hover:border-blue-400/80',
          glow: 'shadow-[0_0_15px_rgba(59,130,246,0.15)] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]',
          badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20'
        };
      case 'method':
        return {
          icon: <Hammer className="w-4 h-4 text-purple-400" />,
          bg: 'from-slate-900/95 to-purple-950/40',
          border: 'border-purple-500/30 group-hover:border-purple-400/80',
          glow: 'shadow-[0_0_15px_rgba(168,85,247,0.15)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]',
          badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
        };
      case 'dataset':
        return {
          icon: <Database className="w-4 h-4 text-teal-400" />,
          bg: 'from-slate-900/95 to-teal-950/40',
          border: 'border-teal-500/30 group-hover:border-teal-400/80',
          glow: 'shadow-[0_0_15px_rgba(45,212,191,0.15)] group-hover:shadow-[0_0_20px_rgba(45,212,191,0.3)]',
          badge: 'bg-teal-500/10 text-teal-400 border-teal-500/20'
        };
      case 'result':
        return {
          icon: <Award className="w-4 h-4 text-emerald-400" />,
          bg: 'from-slate-900/95 to-emerald-950/40',
          border: 'border-emerald-500/30 group-hover:border-emerald-400/80',
          glow: 'shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]',
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
        };
      case 'metric':
        return {
          icon: <LineChart className="w-4 h-4 text-orange-400" />,
          bg: 'from-slate-900/95 to-orange-950/40',
          border: 'border-orange-500/30 group-hover:border-orange-400/80',
          glow: 'shadow-[0_0_15px_rgba(249,115,22,0.15)] group-hover:shadow-[0_0_20px_rgba(249,115,22,0.3)]',
          badge: 'bg-orange-500/10 text-orange-400 border-orange-500/20'
        };
      case 'application':
        return {
          icon: <Layers className="w-4 h-4 text-pink-400" />,
          bg: 'from-slate-900/95 to-pink-950/40',
          border: 'border-pink-500/30 group-hover:border-pink-400/80',
          glow: 'shadow-[0_0_15px_rgba(236,72,153,0.15)] group-hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]',
          badge: 'bg-pink-500/10 text-pink-400 border-pink-500/20'
        };
      default:
        return {
          icon: <FileText className="w-4 h-4 text-slate-400" />,
          bg: 'from-slate-900/95 to-slate-950/40',
          border: 'border-slate-500/20 group-hover:border-slate-400/60',
          glow: 'shadow-[0_0_10px_rgba(148,163,184,0.1)]',
          badge: 'bg-slate-500/10 text-slate-400 border-slate-500/20'
        };
    }
  };

  const styles = getCategoryStyles(data.category);
  const isExpanded = data.isExpanded;

  return (
    <div className={`group px-4 py-3.5 rounded-2xl bg-gradient-to-tr ${styles.bg} border ${styles.border} ${styles.glow} backdrop-blur-2xl min-w-[180px] flex flex-col transition-all duration-300`}>
      {/* Target handle */}
      <Handle 
        type="target" 
        position={Position.Top} 
        style={{ background: '#6366f1', width: 8, height: 8, border: '1.5px solid #020617' }} 
      />
      
      <div className="flex items-center justify-between space-x-3 w-full">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-slate-950/80 border border-slate-850 shadow-inner group-hover:scale-105 transition-transform duration-300">
            {styles.icon}
          </div>
          <div className="text-left">
            <p className="text-[11px] font-bold text-slate-100 max-w-[110px] truncate leading-tight tracking-tight">
              {data.label}
            </p>
            <span className={`text-[8px] uppercase tracking-widest font-extrabold px-1.5 py-0.5 rounded-md mt-1.5 inline-block border ${styles.badge}`}>
              {data.category}
            </span>
          </div>
        </div>

        {data.description && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              data.onToggleExpand(data.id);
            }}
            className="p-1 rounded bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title="Toggle Details"
          >
            <Info className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Expandable info block */}
      <AnimatePresence>
        {isExpanded && data.description && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-3 pt-2.5 border-t border-slate-800/60 text-[9px] text-slate-400 leading-normal text-left font-medium overflow-hidden"
          >
            {data.description}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Source handle */}
      <Handle 
        type="source" 
        position={Position.Bottom} 
        style={{ background: '#6366f1', width: 8, height: 8, border: '1.5px solid #020617' }} 
      />
    </div>
  );
};

const nodeTypes = {
  customNode: CustomNode,
};

export default function KnowledgeGraph({ graphData }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [activeNodeDetails, setActiveNodeDetails] = useState(null);

  // Expand helper
  const handleToggleExpand = useCallback((nodeId) => {
    setNodes(prevNodes => 
      prevNodes.map(node => {
        if (node.id === nodeId) {
          const isCurrentlyExpanded = !!node.data.isExpanded;
          
          // Set details panel
          if (!isCurrentlyExpanded) {
            setActiveNodeDetails({
              label: node.data.label,
              category: node.data.category,
              description: node.data.description || "Parsed structural node linked to methodology parameters."
            });
          } else {
            setActiveNodeDetails(null);
          }

          return {
            ...node,
            data: {
              ...node.data,
              isExpanded: !isCurrentlyExpanded
            }
          };
        }
        return node;
      })
    );
  }, [setNodes]);

  useEffect(() => {
    if (graphData?.nodes && graphData?.edges) {
      // Inject toggle helpers and description definitions dynamically for tooltips/expand rules
      const descriptions = {
        'Transformer': 'A sequence-to-sequence model architecture relying entirely on attention mapping without convolutional or recurrent steps.',
        'AuraNet Engine': 'Core neural spatiotemporal forecasting engine utilizing physical loss integration layers.',
        'Multi-Head Attention': 'Computes scaled dot-product attention in parallel projections, attending to multiple context features.',
        'Mass Conservation Loss': 'Adds divergence penalties into calculations to prevent energy creation/drift during rollout steps.',
        'Positional Encoding': 'Trigonometric sine/cosine vectors injected into inputs to code word locations without loops.',
        'Cross-Attention Router': 'Weights geographical coordinates to telemetry feeds without layout configurations.',
        'WMT 2014 Corpus': 'Large validation translation dataset containing English, French, and German sentences.',
        'NOAA Grid Weather': 'High-resolution climate metrics grids documenting spatiotemporal wind, heat, and moisture vectors.',
        '28.4 BLEU Score': 'Evaluation score achieved on translation tasks outperforming convolutional ensembles.',
        '18.4% MAE Reduction': 'Spatiotemporal forecast error reduction over previous benchmark networks.',
        'Inference FLOPs O(N^2)': 'Quadratic complexity footprint of standard attention maps across token arrays.',
        '120ms Inference Latency': 'Inference latency loop per forecasting frame constraint in edge hardware.',
        'Machine Translation': 'Translating textual contexts between language families using neural transduction maps.',
        'Weather Telemetry': 'Deploying real-time forecast equations to remote sensors.'
      };

      const decoratedNodes = graphData.nodes.map(node => ({
        ...node,
        data: {
          ...node.data,
          id: node.id,
          description: descriptions[node.data.label] || "Analyzed entity representing a core research element.",
          onToggleExpand: handleToggleExpand,
          isExpanded: false
        }
      }));

      setNodes(decoratedNodes);
      setEdges(graphData.edges);
    }
  }, [graphData, setNodes, setEdges, handleToggleExpand]);

  const onNodeClick = (_, node) => {
    setActiveNodeDetails({
      label: node.data.label,
      category: node.data.category,
      description: node.data.description || "Parsed structural node linked to methodology parameters."
    });
  };

  return (
    <div className="glass-card-premium relative overflow-hidden h-[520px] flex flex-col">
      {/* Graph Toolbar Header */}
      <div className="p-6 border-b border-slate-200/40 dark:border-slate-800/40 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0 select-none z-10 bg-slate-900/20 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
            <GitBranch className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-200 tracking-tight">
              Dynamic AI Knowledge Map
            </h3>
            <p className="text-[10px] text-slate-500 mt-0.5 font-medium">
              Relational dependencies and research entity pathways parsed from layout structure.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-[8px] uppercase font-extrabold tracking-widest bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-850">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
          <span className="text-slate-400 mr-2">Model</span>
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
          <span className="text-slate-400 mr-2">Method</span>
          <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
          <span className="text-slate-400 mr-2">Dataset</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span className="text-slate-400 mr-2">Result</span>
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
          <span className="text-slate-400 mr-2">Metric</span>
          <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
          <span className="text-slate-400">App</span>
        </div>
      </div>

      <div className="flex-1 bg-slate-950/60 relative flex flex-col lg:flex-row">
        {/* React Flow Viewport */}
        <div className="flex-1 h-full min-h-[300px]">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            onNodeClick={onNodeClick}
            fitView
            attributionPosition="bottom-right"
          >
            <Controls />
            <MiniMap 
              zoomable 
              pannable 
              nodeStrokeColor="#fff"
              nodeColor={(node) => {
                switch (node.data?.category?.toLowerCase()) {
                  case 'model': return '#3b82f6';
                  case 'method': return '#a855f7';
                  case 'dataset': return '#14b8a6';
                  case 'result': return '#10b981';
                  case 'metric': return '#f97316';
                  case 'application': return '#ec4899';
                  default: return '#94a3b8';
                }
              }}
              style={{
                background: '#090d1a',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px'
              }}
            />
            <Background color="#818cf8" gap={16} size={1} opacity={0.06} />
          </ReactFlow>
        </div>

        {/* Dynamic Details Sidebar Panel inside KnowledgeGraph */}
        <AnimatePresence>
          {activeNodeDetails && (
            <motion.div 
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 200, opacity: 0 }}
              className="w-full lg:w-64 border-t lg:border-t-0 lg:border-l border-slate-800/60 bg-slate-950/70 p-5 flex flex-col justify-between shrink-0 select-text relative z-10"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Node Diagnostics</span>
                  <button 
                    onClick={() => setActiveNodeDetails(null)}
                    className="text-[10px] text-slate-500 hover:text-slate-300 font-bold"
                  >
                    Close
                  </button>
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-slate-200">{activeNodeDetails.label}</h4>
                  <span className="inline-block text-[8px] uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded font-extrabold">
                    {activeNodeDetails.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed font-medium font-sans pt-1">
                  {activeNodeDetails.description}
                </p>
              </div>

              <div className="text-[8px] text-slate-500 font-mono tracking-tight pt-4 border-t border-slate-900 select-none">
                Linked node parsed in citation sequence map. Hover components to locate links.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
