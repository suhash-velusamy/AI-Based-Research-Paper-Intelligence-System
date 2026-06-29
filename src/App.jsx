import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import { uploadPDF, analyzePaper } from './services/api';
import { Sparkles, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [step, setStep] = useState('home'); // 'home' | 'dashboard'
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [analysisData, setAnalysisData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add('dark');
    root.classList.remove('light');
  }, []);

  const handleAnalyze = async (file) => {
    setIsLoading(true);
    setError('');
    setFileName(file.name);

    try {
      const uploadResult = await uploadPDF(file);
      const result = await analyzePaper(uploadResult.fileId, file.name);
      setAnalysisData(result);
      setStep('dashboard');
    } catch (err) {
      console.error(err);
      setError('An error occurred during diagnostics. Please check file properties.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTryDemo = async () => {
    setIsLoading(true);
    setError('');
    const demoFileName = 'attention_is_all_you_need.pdf';
    setFileName(demoFileName);

    try {
      // Simulate API calling
      const result = await analyzePaper('demo-file-id', demoFileName);
      setAnalysisData(result);
      setStep('dashboard');
    } catch (err) {
      console.error(err);
      setError('An error occurred loading the demo paper.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStep('home');
    setFileName('');
    setAnalysisData(null);
    setError('');
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300 bg-[#020617] text-slate-100">
      {/* SaaS Navigation Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/40 px-4 md:px-8 py-4 flex items-center justify-between print:hidden">
        <div className="flex items-center space-x-3 cursor-pointer select-none" onClick={handleReset}>
          <div className="w-8.5 h-8.5 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-300 dark:from-white dark:to-slate-200">
              AuraScan
            </span>
            <span className="text-cyan-400 font-extrabold ml-1.5 text-[9px] px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20 tracking-wider">
              AI
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[10px] uppercase font-bold tracking-widest px-4 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800/60 text-slate-400 hover:text-slate-200 transition-colors"
          >
            Documentation
          </a>
        </div>
      </header>

      {/* Global Application Errors */}
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-6xl mx-auto w-full px-4 mt-6"
          >
            <div className="flex items-center space-x-3 p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 text-rose-450 text-xs font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0 animate-bounce" />
              <div className="flex-1">
                {error}
              </div>
              <button 
                onClick={() => setError('')}
                className="text-[10px] uppercase font-bold tracking-wider hover:underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page View Transitions */}
      <main className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {step === 'home' ? (
            <motion.div
              key="home-step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Home 
                onAnalyze={handleAnalyze} 
                isLoading={isLoading} 
                onTryDemo={handleTryDemo} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard-step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <Dashboard 
                analysisData={analysisData} 
                fileName={fileName} 
                onReset={handleReset} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
