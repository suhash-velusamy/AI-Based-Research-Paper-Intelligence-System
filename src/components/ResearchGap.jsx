import React from 'react';
import { AlertTriangle, ShieldAlert, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ResearchGap({ gaps }) {
  const getSeverityStyles = (severity) => {
    switch (severity.toLowerCase()) {
      case 'high':
        return {
          icon: <ShieldAlert className="w-5 h-5 text-rose-450" />,
          bg: 'bg-rose-500/5',
          border: 'border-rose-500/20 border-l-4 border-l-rose-500',
          text: 'text-rose-400',
          badge: 'bg-rose-500/10 text-rose-500 border-rose-500/20'
        };
      case 'medium':
        return {
          icon: <AlertTriangle className="w-5 h-5 text-amber-450" />,
          bg: 'bg-amber-500/5',
          border: 'border-amber-500/20 border-l-4 border-l-amber-500',
          text: 'text-amber-400',
          badge: 'bg-amber-500/10 text-amber-500 border-amber-500/20'
        };
      case 'low':
      default:
        return {
          icon: <AlertCircle className="w-5 h-5 text-indigo-400" />,
          bg: 'bg-indigo-500/5',
          border: 'border-indigo-500/20 border-l-4 border-l-indigo-500',
          text: 'text-indigo-400',
          badge: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20'
        };
    }
  };

  if (!gaps || gaps.length === 0) {
    return (
      <div className="glass-card-premium p-6 flex flex-col items-center justify-center text-center">
        <AlertTriangle className="w-8 h-8 text-slate-500 mb-2" />
        <p className="text-slate-500 text-xs font-semibold">No critical research limitations flagged</p>
      </div>
    );
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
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
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 animate-pulse">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-extrabold text-slate-200 tracking-tight">
            Detected Research Gaps
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5 font-medium">
            Validation checks, baseline boundaries, and limits missing in target.
          </p>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {gaps.map((gap, index) => {
          const styles = getSeverityStyles(gap.severity);
          return (
            <motion.div 
              key={gap.id || gap.title || index}
              variants={itemVariants}
              className={`p-4 rounded-2xl ${styles.bg} ${styles.border} flex flex-col space-y-3 hover:bg-slate-900/40 hover:shadow-lg transition-all duration-300 group`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-0.5 shrink-0">
                  {styles.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="font-bold text-slate-200 text-xs md:text-sm tracking-tight">
                      {gap.title}
                    </h4>
                    <span className={`px-2 py-0.5 rounded-md text-[8px] uppercase font-extrabold border ${styles.badge} tracking-widest shrink-0`}>
                      {gap.severity}
                    </span>
                  </div>
                  <p className="text-[11px] md:text-xs text-slate-400 leading-relaxed font-medium mt-1">
                    {gap.description}
                  </p>
                </div>
              </div>

              {/* Advanced info: Impact & suggested work */}
              <div className="pl-8 pt-2 border-t border-slate-800/40 space-y-2 text-[10px] md:text-[11px] leading-relaxed">
                <div>
                  <span className="font-bold text-rose-400 uppercase tracking-wider block mb-0.5">Impact Analysis:</span>
                  <p className="text-slate-400 font-medium">{gap.impact || "Limits the deployment reliability of weights in uncalibrated real-world settings."}</p>
                </div>
                <div>
                  <span className="font-bold text-teal-400 uppercase tracking-wider block mb-0.5">Suggested Future Work:</span>
                  <p className="text-slate-400 font-medium">{gap.suggested_work || "Design cross-validation datasets under diverse physical boundaries."}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
