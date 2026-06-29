import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, X, AlertCircle, Loader2, Sparkles, Check } from 'lucide-react';

const LOADING_PHASES = [
  "Reading Paper...",
  "Extracting Metadata...",
  "Finding Contributions...",
  "Calculating Novelty...",
  "Building Knowledge Graph...",
  "Generating Insights..."
];

export default function UploadCard({ onAnalyze, isLoading }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [loadingPhaseIndex, setLoadingPhaseIndex] = useState(0);
  const inputRef = useRef(null);

  // Rotate loading phases during upload simulation
  useEffect(() => {
    let interval;
    if (isLoading) {
      setLoadingPhaseIndex(0);
      interval = setInterval(() => {
        setLoadingPhaseIndex((prev) => {
          if (prev < LOADING_PHASES.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    setError('');
    if (!selectedFile) return;

    if (selectedFile.type !== 'application/pdf') {
      setError('Invalid format. AuraScan accepts PDF research documents only.');
      return;
    }

    if (selectedFile.size > 25 * 1024 * 1024) {
      setError('File too large. Maximum supported limit is 25MB.');
      return;
    }

    setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    inputRef.current.click();
  };

  const removeFile = () => {
    setFile(null);
    setError('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) {
      onAnalyze(file);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto select-none">
      <form onSubmit={handleSubmit} onDragEnter={handleDrag} className="space-y-6">
        <AnimatePresence mode="wait">
          {isLoading ? (
            /* Premium simulated progress indicator view */
            <motion.div 
              key="loader"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass-card-premium p-10 md:p-14 text-center space-y-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[350px]"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 via-transparent to-cyan-500/5 animate-pulse-slow"></div>

              <div className="relative flex items-center justify-center mb-2">
                {/* Overlapping concentric rotating widgets */}
                <div className="w-20 h-20 rounded-full border-4 border-indigo-500/10 border-t-indigo-400 animate-spin absolute"></div>
                <div className="w-16 h-16 rounded-full border-4 border-cyan-500/5 border-b-cyan-400 animate-spin absolute" style={{ animationDirection: 'reverse', animationDuration: '1.2s' }}></div>
                <Loader2 className="w-6 h-6 text-indigo-400 animate-pulse relative" />
              </div>

              <div className="space-y-3 max-w-md w-full relative z-10">
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-100 flex items-center justify-center space-x-1.5">
                    <span>Processing Diagnostics</span>
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-bounce" />
                  </h3>
                  <p className="text-[10px] font-mono text-slate-500 tracking-wider">
                    PHASE {loadingPhaseIndex + 1} OF {LOADING_PHASES.length}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-950/80 border border-slate-800/40 p-[2px] h-3.5 rounded-full overflow-hidden shadow-inner">
                  <motion.div 
                    className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 h-full rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${((loadingPhaseIndex + 1) / LOADING_PHASES.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950/50 border border-slate-900/60 font-mono text-xs text-cyan-400 min-h-[48px] flex items-center justify-center shadow-inner">
                  <span className="animate-pulse">{LOADING_PHASES[loadingPhaseIndex]}</span>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Upload file drop zone */
            <motion.div 
              key="uploader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={file ? null : onButtonClick}
              className={`relative group rounded-3xl border border-dashed p-10 md:p-14 transition-all duration-500 text-center cursor-pointer overflow-hidden ${
                dragActive 
                  ? 'border-cyan-400 bg-cyan-500/5 shadow-[0_0_30px_rgba(6,182,212,0.15)]' 
                  : 'border-slate-800 hover:border-indigo-500/50 hover:bg-indigo-500/5 hover:shadow-[0_0_30px_rgba(99,102,241,0.08)]'
              }`}
            >
              {/* Mesh visual accents */}
              <div className="absolute -top-16 -left-16 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <input
                ref={inputRef}
                type="file"
                className="hidden"
                accept=".pdf"
                onChange={handleChange}
                disabled={isLoading}
              />

              {!file ? (
                <div className="flex flex-col items-center justify-center space-y-5 relative z-10">
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-indigo-400 group-hover:scale-105 group-hover:text-cyan-450 transition-all duration-550 shadow-md">
                    <UploadCloud className="w-8 h-8 animate-pulse-slow" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-bold text-slate-200">
                      Select or drag & drop research paper
                    </p>
                    <p className="text-xs text-slate-500">
                      AuraScan AI will extract contributions, novelty, and knowledge graphs
                    </p>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 bg-slate-900/80 text-slate-400 rounded-md border border-slate-800/10">
                    PDF up to 25MB
                  </span>
                </div>
              ) : (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/40 border border-slate-800/60 shadow-lg relative z-10 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center space-x-4 text-left">
                    <div className="p-3 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 text-white shadow-md">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="font-bold text-slate-200 text-sm truncate pr-4 max-w-[220px] md:max-w-[300px]">
                        {file.name}
                      </h4>
                      <p className="text-[10px] font-semibold text-slate-500 mt-0.5">
                        {formatBytes(file.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    disabled={isLoading}
                    className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                    title="Remove file"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 text-rose-450 text-xs justify-center p-4 rounded-2xl bg-rose-950/15 border border-rose-500/20"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        {file && !isLoading && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            type="submit"
            className="w-full py-4 rounded-2xl font-extrabold text-xs uppercase tracking-widest text-white shadow-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 hover:shadow-[0_0_25px_rgba(99,102,241,0.35)] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
          >
            <Check className="w-4.5 h-4.5" />
            <span>Run Diagnostics</span>
          </motion.button>
        )}
      </form>
    </div>
  );
}
