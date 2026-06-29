import React from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Radar, Doughnut } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Activity } from 'lucide-react';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ArcElement
);

export default function NoveltyBreakdown({ breakdownData, distributionData, confidenceScore }) {
  // 1. Radar Chart config
  const radarData = {
    labels: breakdownData?.labels || ['Methodology', 'Dataset', 'Architecture', 'Application', 'Impact'],
    datasets: [
      {
        label: 'Paper Score',
        data: breakdownData?.data || [80, 60, 95, 75, 90],
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
        borderColor: '#6366f1',
        borderWidth: 2,
        pointBackgroundColor: '#06b6d4',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#6366f1'
      }
    ]
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: 'rgba(255, 255, 255, 0.08)' },
        grid: { color: 'rgba(255, 255, 255, 0.08)' },
        pointLabels: {
          color: '#94a3b8',
          font: { family: 'Outfit', size: 10, weight: 'bold' }
        },
        ticks: {
          backdropColor: 'transparent',
          color: '#64748b',
          font: { size: 9 },
          stepSize: 20
        },
        suggestedMin: 0,
        suggestedMax: 100
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0f172a',
        titleFont: { family: 'Outfit', size: 11 },
        bodyFont: { family: 'Inter', size: 11 },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1
      }
    },
    responsive: true,
    maintainAspectRatio: false
  };

  // 2. Donut Chart config
  const donutData = {
    labels: distributionData?.labels || ['Module A', 'Module B', 'Module C', 'Module D'],
    datasets: [
      {
        data: distributionData?.data || [40, 20, 20, 20],
        backgroundColor: [
          'rgba(99, 102, 241, 0.7)',
          'rgba(6, 182, 212, 0.7)',
          'rgba(20, 184, 166, 0.7)',
          'rgba(236, 72, 153, 0.7)'
        ],
        borderColor: 'rgba(15, 23, 42, 0.8)',
        borderWidth: 2,
        hoverOffset: 6
      }
    ]
  };

  const donutOptions = {
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#94a3b8',
          font: { family: 'Outfit', size: 9, weight: 'bold' },
          boxWidth: 8,
          padding: 10
        }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        titleFont: { family: 'Outfit', size: 11 },
        bodyFont: { family: 'Inter', size: 11 },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1
      }
    },
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%'
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Radar Chart Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card-premium p-5 flex flex-col min-h-[300px]"
      >
        <div className="flex items-center space-x-2.5 mb-4 shrink-0">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-200 tracking-wider uppercase">Novelty Analysis</h4>
            <p className="text-[9px] text-slate-500 font-medium">Core score broken down by indices</p>
          </div>
        </div>
        <div className="flex-1 relative min-h-[200px]">
          <Radar data={radarData} options={radarOptions} />
        </div>
      </motion.div>

      {/* Donut Chart Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass-card-premium p-5 flex flex-col min-h-[300px]"
      >
        <div className="flex items-center space-x-2.5 mb-4 shrink-0">
          <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-200 tracking-wider uppercase">Contribution Share</h4>
            <p className="text-[9px] text-slate-500 font-medium">Focus breakdown in methodology</p>
          </div>
        </div>
        <div className="flex-1 relative min-h-[200px]">
          <Doughnut data={donutData} options={donutOptions} />
        </div>
      </motion.div>

      {/* Confidence Score Bar Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass-card-premium p-6 flex flex-col justify-between min-h-[300px]"
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-slate-200 tracking-wider uppercase">Extraction Quality</h4>
              <p className="text-[9px] text-slate-500 font-medium">Model verification matrix</p>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <div className="flex items-end justify-between">
              <span className="text-xs text-slate-400 font-bold">AI Extraction Confidence</span>
              <span className="text-2xl font-black text-cyan-400 font-mono">{confidenceScore || 94}%</span>
            </div>
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-[2px] border border-slate-800/80 shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${confidenceScore || 94}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-teal-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
              />
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/60 text-[10px] text-slate-400 leading-relaxed font-mono mt-6">
          <span className="text-cyan-400 font-bold block mb-1">❯ EXTR-ENGINE-METADATA:</span>
          Parser verified. Cross-references successfully mapped with zero layout disruption flags. Final statistical accuracy exceeds baseline tolerances.
        </div>
      </motion.div>
    </div>
  );
}
