import React from 'react';
import { Cpu, Terminal, Brain } from 'lucide-react';

export default function Explanation({ explanations }) {
  if (!explanations || explanations.length === 0) {
    return (
      <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
        <Brain className="w-8 h-8 text-slate-500 mb-2" />
        <p className="text-slate-500 text-xs font-semibold">No reasoning logs generated</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 md:p-8 relative overflow-hidden h-full">
      {/* Decorative design mesh */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-purple-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
              AI Reasoning Trace
            </h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
              Decisions computed through latent embeddings and cross-referencing pipelines.
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/40 text-[9px] font-mono text-indigo-500 dark:text-indigo-400 tracking-wider">
          <Terminal className="w-3 h-3" />
          <span>ENG-REASONER-V4.2</span>
        </div>
      </div>

      <div className="space-y-6">
        {explanations.map((explanation, index) => {
          const stepTitles = [
            "Quantifying Novelty Coefficient",
            "Validating Research Constraints",
            "Synthesizing Comparative Limitations"
          ];
          const stepTitle = stepTitles[index] || `Reasoning Phase ${index + 1}`;

          return (
            <div key={index} className="flex items-start space-x-4 group">
              <div className="flex flex-col items-center shrink-0">
                <div className="w-7 h-7 rounded-lg bg-purple-500/10 dark:bg-purple-950/40 border border-purple-500/25 text-purple-400 flex items-center justify-center font-mono text-xs font-bold group-hover:border-purple-400 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all duration-300">
                  {index + 1}
                </div>
                {index < explanations.length - 1 && (
                  <div className="w-0.5 h-16 bg-gradient-to-b from-purple-500/20 to-transparent my-1"></div>
                )}
              </div>

              <div className="flex-1 space-y-2 pt-0.5">
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-slate-800 dark:text-slate-205 text-xs md:text-sm">
                    {stepTitle}
                  </h4>
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-ping"></span>
                </div>
                <p className="text-[11px] md:text-xs text-slate-650 dark:text-slate-400 leading-relaxed font-mono bg-slate-50/50 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-200/20 dark:border-slate-800/30">
                  <span className="text-purple-400 dark:text-purple-400 mr-1.5">❯</span>
                  {explanation}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
