import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, Search, ChevronLeft, ChevronRight, FileText, Highlighter } from 'lucide-react';

export default function PdfViewer({ pdfSimulationData, highlightedText = "" }) {
  const [zoom, setZoom] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [activePage, setActivePage] = useState(0); // Index of section mapping to page

  const pages = pdfSimulationData?.sections || [
    { heading: "1. Abstract", content: "Abstract content placeholder." },
    { heading: "2. Introduction", content: "Introduction content placeholder." }
  ];

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 75));

  const highlightMatches = (text, search, globalHighlight) => {
    if (!text) return "";
    
    let elements = [text];
    
    // 1. Process global highlight from active section clicks (e.g. contribution keywords)
    if (globalHighlight && globalHighlight.trim().length > 3) {
      const regex = new RegExp(`(${globalHighlight.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')})`, 'gi');
      let newElements = [];
      for (const el of elements) {
        if (typeof el === 'string') {
          const parts = el.split(regex);
          newElements.push(...parts.map((p, idx) => 
            regex.test(p) ? <mark key={`gh-${idx}`} className="bg-yellow-500/30 text-yellow-200 px-1 py-0.5 rounded border border-yellow-500/40">{p}</mark> : p
          ));
        } else {
          newElements.push(el);
        }
      }
      elements = newElements;
    }

    // 2. Process active search term
    if (search && search.trim().length > 1) {
      const regex = new RegExp(`(${search.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')})`, 'gi');
      let newElements = [];
      for (const el of elements) {
        if (typeof el === 'string') {
          const parts = el.split(regex);
          newElements.push(...parts.map((p, idx) => 
            regex.test(p) ? <mark key={`sh-${idx}`} className="bg-teal-500/40 text-teal-100 font-bold px-0.5 py-0.5 rounded border border-teal-400">{p}</mark> : p
          ));
        } else {
          newElements.push(el);
        }
      }
      elements = newElements;
    }

    return elements;
  };

  return (
    <div className="glass-card-premium h-full flex flex-col relative overflow-hidden">
      {/* Top PDF Toolbar */}
      <div className="p-4 border-b border-slate-200/40 dark:border-slate-800/40 bg-slate-950/40 flex flex-wrap items-center justify-between gap-3 shrink-0 select-none">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
            <FileText className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-slate-200 truncate max-w-[150px]">
            {pdfSimulationData?.title || "Research Document"}
          </span>
        </div>

        {/* Navigation */}
        <div className="flex items-center space-x-1.5 bg-slate-900 px-2 py-1.5 rounded-lg border border-slate-800">
          <button 
            onClick={() => setActivePage(prev => Math.max(prev - 1, 0))}
            disabled={activePage === 0}
            className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 disabled:opacity-30 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-[10px] font-bold font-mono text-slate-300 px-1">
            PAGE {activePage + 1} / {pages.length}
          </span>
          <button 
            onClick={() => setActivePage(prev => Math.min(prev + 1, pages.length - 1))}
            disabled={activePage === pages.length - 1}
            className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 disabled:opacity-30 transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button 
            onClick={handleZoomOut} 
            className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[10px] font-bold font-mono text-slate-300 px-1.5 w-10 text-center">
            {zoom}%
          </span>
          <button 
            onClick={handleZoomIn} 
            className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Search */}
        <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 max-w-[140px] md:max-w-[180px]">
          <Search className="w-3.5 h-3.5 text-slate-500 mr-1.5 shrink-0" />
          <input 
            type="text" 
            placeholder="Search PDF..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-[10px] text-slate-200 w-full focus:outline-none placeholder-slate-500"
          />
        </div>
      </div>

      {/* Abstract highlight notify alert */}
      {highlightedText && (
        <div className="px-4 py-2 bg-indigo-500/10 border-b border-indigo-500/20 flex items-center space-x-2 shrink-0 select-none">
          <Highlighter className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span className="text-[9px] uppercase font-extrabold tracking-wider text-indigo-400 truncate">
            Highlighting references for: "{highlightedText}"
          </span>
        </div>
      )}

      {/* PDF Pages container */}
      <div className="flex-1 overflow-auto bg-slate-950/80 p-6 md:p-8 flex justify-center items-start">
        <motion.div 
          layout
          style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
          className="w-full max-w-2xl bg-white text-slate-900 shadow-2xl p-8 rounded-lg min-h-[500px] border border-slate-200 text-left select-text relative transition-transform duration-200"
        >
          {/* Scientific Paper Header Mockup */}
          {activePage === 0 && (
            <div className="border-b border-slate-300 pb-5 mb-5 text-center">
              <h2 className="text-base font-extrabold tracking-tight uppercase text-slate-900 max-w-xl mx-auto leading-snug">
                {pdfSimulationData?.title || "Research Document Title"}
              </h2>
              <p className="text-[10px] text-slate-500 font-semibold italic mt-1.5">
                Scientific Research Manuscript - Peer Reviewed Analysis Document
              </p>
              <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-md">
                <span className="text-[10px] uppercase font-bold text-slate-700 tracking-wider">Abstract</span>
                <p className="text-[11px] leading-relaxed text-slate-650 mt-1 font-serif">
                  {highlightMatches(pdfSimulationData?.abstract || "", searchTerm, highlightedText)}
                </p>
              </div>
            </div>
          )}

          {/* Regular Page Section */}
          <div className="space-y-4 font-serif">
            <h3 className="text-sm font-bold tracking-tight text-slate-900 font-sans border-b border-slate-100 pb-1">
              {pages[activePage]?.heading}
            </h3>
            <p className="text-[11px] leading-relaxed text-slate-700 whitespace-pre-line">
              {highlightMatches(pages[activePage]?.content || "", searchTerm, highlightedText)}
            </p>
          </div>

          {/* Academic Footer */}
          <div className="absolute bottom-4 left-8 right-8 border-t border-slate-150 pt-2 flex justify-between text-[8px] text-slate-400 font-sans select-none">
            <span>AuraScan Diagnostic Workspace - Confidential</span>
            <span>Page {activePage + 1}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
