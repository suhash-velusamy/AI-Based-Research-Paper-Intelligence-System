import React, { useState } from 'react';
import Highlights from '../components/Highlights';
import Contributions from '../components/Contributions';
import NoveltyScore from '../components/NoveltyScore';
import ResearchGap from '../components/ResearchGap';
import Explanation from '../components/Explanation';
import KnowledgeGraph from '../components/KnowledgeGraph';
import NoveltyBreakdown from '../components/NoveltyBreakdown';
import ResearchAssistant from '../components/ResearchAssistant';
import PdfViewer from '../components/PdfViewer';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Download, Printer, MessageSquare } from 'lucide-react';

export default function Dashboard({ analysisData, fileName, onReset }) {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [highlightedText, setHighlightedText] = useState("");
  const [splitRatio, setSplitRatio] = useState("half"); // "half" | "full-pdf" | "full-analysis"

  if (!analysisData) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleExportMarkdown = () => {
    const { highlights, contributions, novelty_score, research_gap, explanation } = analysisData;
    
    let markdownContent = `# AuraScan AI Analysis Report\n`;
    markdownContent += `**Document Name:** ${fileName || 'research_paper.pdf'}\n`;
    markdownContent += `**Analysis Timestamp:** ${new Date().toLocaleString()}\n`;
    markdownContent += `**Novelty Score:** ${novelty_score}/100\n\n`;
    
    markdownContent += `## 1. Top Insights & Highlights\n`;
    highlights.forEach((h) => {
      markdownContent += `- ${h}\n`;
    });
    markdownContent += `\n`;

    markdownContent += `## 2. Scientific Contributions\n`;
    contributions.forEach((c) => {
      markdownContent += `- **${c.title}**: ${c.description} [Impact: ${c.impact_score}/10]\n`;
    });
    markdownContent += `\n`;

    markdownContent += `## 3. Detected Research Gaps\n`;
    research_gap.forEach((g) => {
      markdownContent += `### [${g.severity} Severity] ${g.title}\n`;
      markdownContent += `${g.description}\n`;
      markdownContent += `*Impact:* ${g.impact}\n`;
      markdownContent += `*Suggested Work:* ${g.suggested_work}\n\n`;
    });

    markdownContent += `## 4. AI Reasoning & Explanation\n`;
    explanation.forEach((e, idx) => {
      markdownContent += `**Step ${idx + 1}:** ${e}\n\n`;
    });

    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${fileName ? fileName.replace('.pdf', '') : 'paper'}_analysis_report.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleContributionClick = (phrase) => {
    // Set highlighted text in PDF viewer
    setHighlightedText(phrase);
  };

  // Metadata parameters
  const metadata = {
    authors: fileName.toLowerCase().includes('attention') 
      ? "A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, L. Kaiser, I. Polosukhin"
      : "R&D Engine Diagnostics, Neural Modeling Labs",
    estYear: fileName.toLowerCase().includes('attention') ? "2017" : "2026",
    readTime: "12 Min Read",
    citationScore: "High Impact (98th percentile)",
    status: "AI Verification Pass"
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] text-slate-100 relative overflow-hidden select-none">
      
      {/* Platform Header Toolbar */}
      <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/40 px-4 md:px-8 py-3.5 flex items-center justify-between print:hidden">
        <div className="flex items-center space-x-4">
          <button
            onClick={onReset}
            className="p-2 rounded-xl hover:bg-slate-800/60 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            title="Back to Upload"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>
          <div className="overflow-hidden">
            <h1 className="text-sm md:text-base font-extrabold text-slate-200 truncate max-w-[200px] md:max-w-md tracking-tight leading-tight">
              {fileName || 'Research Paper Workspace'}
            </h1>
            <p className="text-[9px] uppercase font-bold tracking-widest text-indigo-400 mt-0.5">
              Enterprise Diagnostics Workspace
            </p>
          </div>
        </div>

        {/* Toolbar View Mode Controls */}
        <div className="hidden lg:flex items-center bg-slate-950 p-1 rounded-xl border border-slate-850">
          <button 
            onClick={() => setSplitRatio("full-pdf")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${splitRatio === 'full-pdf' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            PDF Only
          </button>
          <button 
            onClick={() => setSplitRatio("half")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${splitRatio === 'half' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Split Screen
          </button>
          <button 
            onClick={() => setSplitRatio("full-analysis")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${splitRatio === 'full-analysis' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Analytics
          </button>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={handlePrint}
            className="hidden md:inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-slate-800 hover:bg-slate-800/60 text-[10px] uppercase font-bold tracking-wider text-slate-400 hover:text-slate-200 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <button
            onClick={handleExportMarkdown}
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-slate-800 hover:bg-slate-800/60 text-[10px] uppercase font-bold tracking-wider text-slate-400 hover:text-slate-200 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report</span>
          </button>

          <button
            onClick={() => setIsAssistantOpen(prev => !prev)}
            className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-[10px] uppercase font-bold tracking-wider transition-all duration-300 shadow-md ${
              isAssistantOpen 
                ? 'bg-indigo-500 text-white shadow-indigo-500/20' 
                : 'bg-gradient-to-r from-indigo-550 via-purple-550 to-cyan-500/90 text-white shadow-indigo-500/10 hover:shadow-indigo-500/25 hover:-translate-y-0.5'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Ask AI</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Split Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* PDF Panel (Left) */}
        <AnimatePresence mode="wait">
          {splitRatio !== 'full-analysis' && (
            <motion.div 
              key="pdf-panel"
              initial={{ width: 0, opacity: 0 }}
              animate={{ 
                width: splitRatio === 'full-pdf' ? '100%' : '50%',
                opacity: 1 
              }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="h-full border-r border-slate-900 overflow-hidden hidden lg:block"
            >
              <PdfViewer 
                pdfSimulationData={analysisData.pdf_simulation} 
                highlightedText={highlightedText}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Analytics Platform Bento Grid Panel (Right) */}
        <AnimatePresence mode="wait">
          {splitRatio !== 'full-pdf' && (
            <motion.div 
              key="analytics-panel"
              initial={{ width: 0, opacity: 0 }}
              animate={{ 
                width: splitRatio === 'full-analysis' ? '100%' : '50%',
                opacity: 1 
              }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="h-full overflow-y-auto px-4 md:px-8 py-6 space-y-8 flex-1"
            >
              
              {/* Academic Overview Header metadata */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card-premium p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center space-x-2">
                    <span className="text-[8px] uppercase font-bold tracking-widest px-2.5 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-md">
                      {metadata.status}
                    </span>
                    <span className="text-[10px] text-slate-500 font-bold font-mono">
                      {metadata.readTime}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-lg md:text-xl font-extrabold text-slate-200 tracking-tight leading-snug">
                      {fileName.replace('.pdf', '')}
                    </h2>
                    <p className="text-[10px] text-slate-500 leading-relaxed font-semibold italic">
                      {metadata.authors}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-8 border-t md:border-t-0 md:border-l border-slate-800/80 pt-4 md:pt-0 md:pl-8 shrink-0">
                  <div className="space-y-0.5">
                    <span className="text-[8px] uppercase font-bold text-slate-500 tracking-wider">Published</span>
                    <p className="text-xs font-bold text-slate-300">{metadata.estYear}</p>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[8px] uppercase font-bold text-slate-500 tracking-wider">Citation Impact</span>
                    <p className="text-xs font-bold text-slate-300">98th Percentile</p>
                  </div>
                </div>
              </motion.div>

              {/* Bento Grid layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
                {/* Highlights */}
                <div className="md:col-span-2">
                  <Highlights highlights={analysisData.highlights} />
                </div>
                {/* Novelty Score Circle */}
                <div className="md:col-span-1">
                  <NoveltyScore score={analysisData.novelty_score} />
                </div>
              </div>

              {/* Advanced Novelty Breakdown Visualizations (Radar, Donut, Confidence) */}
              <NoveltyBreakdown 
                breakdownData={analysisData.novelty_breakdown} 
                distributionData={analysisData.contribution_distribution}
                confidenceScore={analysisData.confidence_score}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* Contributions */}
                <Contributions 
                  contributions={analysisData.contributions} 
                  onContributionClick={handleContributionClick}
                />
                {/* Research Gaps Findings */}
                <ResearchGap gaps={analysisData.research_gap} />
              </div>

              {/* Explanation Reasoning step logs */}
              <Explanation explanations={analysisData.explanation} />

              {/* Knowledge Graph Full Span */}
              <div className="pt-2">
                <KnowledgeGraph graphData={analysisData.knowledge_graph} />
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapsible Chat Assistant Drawer */}
        <AnimatePresence>
          {isAssistantOpen && (
            <ResearchAssistant 
              onClose={() => setIsAssistantOpen(false)} 
              analysisData={analysisData}
            />
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
