import React from 'react';
import { Award, Star, Cpu, Compass, Sparkles, Activity, ShieldAlert, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  Cpu: <Cpu className="w-4.5 h-4.5" />,
  Compass: <Compass className="w-4.5 h-4.5" />,
  Sparkles: <Sparkles className="w-4.5 h-4.5" />,
  Activity: <Activity className="w-4.5 h-4.5" />,
  ShieldAlert: <ShieldAlert className="w-4.5 h-4.5" />,
  Database: <Database className="w-4.5 h-4.5" />,
};

export default function Contributions({ contributions, onContributionClick }) {
  const highlightKeyPhrases = (text) => {
    if (!text) return "";
    const keywords = [
      'novel', 'first time', 'state-of-the-art', 'replacement', 'replaces', 
      'efficiency', 'compression', 'physically-informed', 'conservation', 
      'mathematical regularizer', 'optimization', 'minimizing', 'original',
      'multi-head', 'positional encoding', 'self-attention'
    ];
    
    const regex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, i) => {
      const isMatch = keywords.some(keyword => keyword.toLowerCase() === part.toLowerCase());
      return isMatch ? (
        <span 
          key={i} 
          className="font-bold text-teal-400 dark:text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded-md border border-teal-500/20 text-[10px] shadow-sm tracking-wide"
        >
          {part}
        </span>
      ) : (
        part
      );
    });
  };

  if (!contributions || contributions.length === 0) {
    return (
      <div className="glass-card-premium p-6 flex flex-col items-center justify-center text-center">
        <Award className="w-8 h-8 text-slate-500 mb-2" />
        <p className="text-slate-500 text-xs">No contributions detected</p>
      </div>
    );
  }

  // Animation configuration
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card-premium p-6 md:p-8 relative overflow-hidden h-full"
    >
      {/* Background soft lighting */}
      <div className="absolute bottom-0 left-0 w-36 h-36 bg-teal-500/5 rounded-full blur-3xl -ml-16 -mb-16"></div>

      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
          <Award className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <h3 className="text-base font-extrabold text-slate-205 tracking-tight">
            Scientific Contributions
          </h3>
          <p className="text-[10px] text-slate-505 mt-0.5 font-medium">
            Core architecture breakthroughs and novel mathematical optimizations.
          </p>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {contributions.map((contribution, index) => {
          const icon = iconMap[contribution.icon] || <Star className="w-4.5 h-4.5" />;
          return (
            <motion.div 
              key={index}
              variants={itemVariants}
              onClick={() => onContributionClick && onContributionClick(contribution.title)}
              className="p-4 rounded-2xl bg-white/5 dark:bg-slate-900/40 border border-slate-800/40 hover:border-teal-500/30 hover:bg-slate-900/60 hover:shadow-xl transition-all duration-300 group border-l-4 border-l-teal-500/70 flex flex-col space-y-2 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 rounded-xl bg-teal-550/10 text-teal-400 group-hover:scale-105 transition-transform">
                    {icon}
                  </div>
                  <h4 className="font-extrabold text-slate-200 text-xs md:text-sm tracking-tight group-hover:text-slate-100 transition-colors">
                    {contribution.title}
                  </h4>
                </div>

                <div className="flex items-center space-x-1.5 bg-slate-950/80 px-2.5 py-1 rounded-xl border border-slate-800/50">
                  <span className="text-[8px] uppercase font-bold text-slate-500 tracking-wider">Impact</span>
                  <span className="text-[11px] font-black text-cyan-400 font-mono">{contribution.impact_score || '8.5'}/10</span>
                </div>
              </div>

              <p className="text-[11px] md:text-xs text-slate-400 leading-relaxed font-medium pl-8">
                {highlightKeyPhrases(contribution.description)}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
