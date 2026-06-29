import React from 'react';
import { motion } from 'framer-motion';
import UploadCard from '../components/UploadCard';
import { Compass, AlertTriangle, Award, GitBranch, ArrowRight, Sparkles } from 'lucide-react';

export default function Home({ onAnalyze, isLoading, onTryDemo }) {
  const stats = [
    { value: "50K+", label: "MANUSCRIPTS PROCESSED" },
    { value: "95%", label: "ACCURACY TOLERANCE" },
    { value: "10K+", label: "R&D RESEARCHERS" }
  ];

  const features = [
    {
      icon: <Compass className="w-5 h-5 text-indigo-400" />,
      title: "Novelty Index",
      desc: "Mathematical assessment charting methodology originality."
    },
    {
      icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
      title: "Critical Gaps",
      desc: "Locating missing ablation tests, baseline boundaries, and limits."
    },
    {
      icon: <Award className="w-5 h-5 text-teal-400" />,
      title: "Scientific Contributions",
      desc: "Highlighting key architectural contributions and impact scores."
    },
    {
      icon: <GitBranch className="w-5 h-5 text-purple-400" />,
      title: "Knowledge Map",
      desc: "Interactive React Flow nodes mapping entity dependencies."
    }
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden px-4 py-12 md:py-20 select-none">
      
      {/* Animated Aurora Background Blobs */}
      <div className="aurora-container">
        <div className="aurora-blob aurora-blob-1"></div>
        <div className="aurora-blob aurora-blob-2"></div>
        <div className="aurora-blob aurora-blob-3"></div>
        <div className="aurora-blob aurora-blob-4"></div>
        {/* Floating background particle nodes */}
        <div className="floating-particle" style={{ top: '20%', left: '15%', animationDelay: '0s' }}></div>
        <div className="floating-particle" style={{ top: '60%', left: '80%', animationDelay: '2s' }}></div>
        <div className="floating-particle" style={{ top: '75%', left: '25%', animationDelay: '4s' }}></div>
        <div className="floating-particle" style={{ top: '15%', left: '70%', animationDelay: '6s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto w-full space-y-20 z-10 flex-1 flex flex-col justify-center">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-8 relative">
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[10px] uppercase font-bold tracking-wider text-indigo-400"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
            <span>AuraScan enterprise model v4.2</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6.5xl font-black tracking-tight leading-none text-slate-100 font-sans"
          >
            AI Research <span className="text-gradient">Intelligence Platform</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Upload a research paper and instantly discover highlights, contributions, novelty, research gaps, explanations, and knowledge graphs.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <a 
              href="#upload-zone"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] text-xs font-bold text-white uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              Upload Paper
            </a>
            <button 
              onClick={onTryDemo}
              className="px-6 py-3 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-900/60 text-xs font-bold text-slate-300 hover:text-slate-200 uppercase tracking-wider transition-all duration-300 hover:bg-slate-800/80 cursor-pointer flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Try Demo Paper</span>
            </button>
          </motion.div>
        </div>

        {/* Upload Zone container */}
        <div id="upload-zone" className="pt-4 scroll-mt-24">
          <UploadCard onAnalyze={onAnalyze} isLoading={isLoading} />
        </div>

        {/* Stats Row */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-3 gap-6 md:gap-10 max-w-4xl mx-auto border-y border-slate-900/60 py-8 text-center"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1 select-none">
              <h3 className="text-2xl md:text-4.5xl font-black text-slate-100 font-sans tracking-tight">
                {stat.value}
              </h3>
              <p className="text-[8px] md:text-[9px] uppercase font-bold text-slate-500 tracking-widest font-mono">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Capabilities Grid */}
        <div className="space-y-10">
          <h2 className="text-[10px] uppercase font-extrabold text-slate-500 text-center tracking-widest font-mono">
            Platform Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card-premium p-6 border border-slate-800/60 hover:-translate-y-1.5 transition-all duration-500 group relative cursor-default"
              >
                <div className="p-3.5 rounded-2xl bg-slate-900/80 inline-block mb-4 border border-slate-800 shadow-md group-hover:scale-105 transition-transform duration-300">
                  {feature.icon}
                </div>
                
                <h3 className="font-extrabold text-slate-200 text-xs md:text-sm mb-1.5 flex items-center space-x-1.5">
                  <span>{feature.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-indigo-400" />
                </h3>
                
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-900/60 pt-6 text-center text-[10px] text-slate-500 select-none z-10">
        © 2026 AuraScan. All rights reserved. Platform optimized for modern academic layouts.
      </footer>
    </div>
  );
}
