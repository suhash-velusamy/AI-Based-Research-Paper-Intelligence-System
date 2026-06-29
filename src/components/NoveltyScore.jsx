import React, { useEffect, useState } from 'react';
import { Compass, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NoveltyScore({ score }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const end = score || 90;
    const duration = 1200; // ms
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      const currentScore = Math.floor(easeProgress * end);
      setAnimatedScore(currentScore);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  const getColorConfig = (val) => {
    if (val <= 40) {
      return {
        color: 'text-rose-450',
        stroke: '#ef4444',
        glow: 'shadow-[0_0_20px_rgba(239,68,68,0.15)]',
        bg: 'bg-rose-950/15 border-rose-500/20',
        label: 'Derivative / Low Novelty',
        desc: 'Methodology is derivative, sharing architecture and parameters with existing baselines.'
      };
    } else if (val <= 70) {
      return {
        color: 'text-amber-400',
        stroke: '#f59e0b',
        glow: 'shadow-[0_0_20px_rgba(245,158,11,0.15)]',
        bg: 'bg-amber-950/15 border-amber-500/20',
        label: 'Incremental Evolution',
        desc: 'Proposes architectural variations or applies existing methods to new domains.'
      };
    } else {
      return {
        color: 'text-teal-400',
        stroke: '#14b8a6',
        glow: 'shadow-[0_0_25px_rgba(20,184,166,0.25)]',
        bg: 'bg-teal-950/15 border-teal-500/20',
        label: 'Highly Novel / Breakthrough',
        desc: 'Introduces pioneer mechanisms (e.g. self-attention, physical limits) with strong mathematical novelty.'
      };
    }
  };

  const config = getColorConfig(score);

  const radius = 64;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  // Calculate dashoffset using the state-driven animatedScore
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-card-premium p-6 md:p-8 flex flex-col items-center justify-between text-center relative overflow-hidden h-full"
    >
      {/* Aurora visual blobs inside card */}
      <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full blur-3xl opacity-20 bg-gradient-to-br from-indigo-500 to-cyan-500`}></div>

      <div className="flex items-center space-x-2.5 mb-6 self-start">
        <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
          <Compass className="w-5 h-5" />
        </div>
        <h3 className="text-base font-extrabold text-slate-200 tracking-tight">
          Novelty Quotient
        </h3>
      </div>

      {/* SVG Radial Meter with glowing layers */}
      <div className="relative flex items-center justify-center my-6 select-none">
        {/* Glow halo overlay */}
        <div className="absolute rounded-full w-32 h-32 blur-xl opacity-20 bg-indigo-500 animate-pulse-slow"></div>
        <svg className="w-38 h-38 transform -rotate-90 relative z-10">
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="60%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#14b8a6" />
            </linearGradient>
          </defs>
          {/* Background Ring */}
          <circle
            cx="76"
            cy="76"
            r={radius}
            className="stroke-slate-900/60"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Glowing Animated Ring */}
          <circle
            cx="76"
            cy="76"
            r={radius}
            stroke="url(#scoreGradient)"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300 ease-out"
          />
        </svg>
        
        {/* Central Display */}
        <div className="absolute flex flex-col items-center justify-center z-20">
          <span className="text-3.5xl font-black text-slate-100 tracking-tighter font-mono">
            {animatedScore}%
          </span>
          <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500">
            INDEX SCORE
          </span>
        </div>
      </div>

      {/* Interpretation Section */}
      <div className="w-full">
        <div className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${config.bg} ${config.color} ${config.glow} mb-3`}>
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>{config.label}</span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed max-w-[280px] mx-auto font-medium">
          {config.desc}
        </p>
      </div>
    </motion.div>
  );
}
