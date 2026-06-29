import React from 'react';
import { Lightbulb, CheckCircle2 } from 'lucide-react';

export default function Highlights({ highlights }) {
  if (!highlights || highlights.length === 0) {
    return (
      <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
        <Lightbulb className="w-8 h-8 text-slate-500 mb-2 animate-pulse" />
        <p className="text-slate-500 text-xs font-medium">No diagnostic highlights generated</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 md:p-8 relative overflow-hidden h-full">
      {/* Visual mesh design accent */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>

      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            Top Executive Highlights
          </h3>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
            Key takeaways extracted from the paper abstract, methodology, and findings.
          </p>
        </div>
      </div>

      <ul className="space-y-3.5">
        {highlights.map((highlight, index) => (
          <li 
            key={index}
            className="flex items-start space-x-4 p-3.5 rounded-2xl bg-white/30 dark:bg-slate-900/35 border border-slate-200/20 dark:border-slate-800/30 hover:border-indigo-500/30 hover:bg-white/60 dark:hover:bg-slate-900/50 hover:shadow-md hover:shadow-indigo-500/2 transition-all duration-300 group"
          >
            <div className="mt-0.5 shrink-0">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-teal-400 flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
            </div>
            <span className="text-xs md:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-medium group-hover:text-slate-800 dark:group-hover:text-slate-200">
              {highlight}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
