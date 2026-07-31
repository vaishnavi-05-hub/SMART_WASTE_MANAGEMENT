import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { BarChart3, TrendingUp, PieChart } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function AnalyticsCharts({ markets }) {
  const labels = markets.slice(0, 8).map(m => m.name.split(' ')[0]);
  const currentWaste = markets.slice(0, 8).map(m => m.avgDailyWasteKg);
  const predictedSurge = markets.slice(0, 8).map(m => Math.round(m.avgDailyWasteKg * 1.25));

  // Bar Chart Data
  const barData = {
    labels,
    datasets: [
      {
        label: 'Baseline Waste (kg)',
        data: currentWaste,
        backgroundColor: 'rgba(50, 140, 193, 0.7)',
        borderColor: '#328CC1',
        borderWidth: 1,
        borderRadius: 6
      },
      {
        label: 'Predicted Surge Waste (kg)',
        data: predictedSurge,
        backgroundColor: 'rgba(230, 57, 70, 0.8)',
        borderColor: '#E63946',
        borderWidth: 1,
        borderRadius: 6
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#94A3B8', font: { family: 'Inter', size: 11 } }
      }
    },
    scales: {
      x: { ticks: { color: '#94A3B8', font: { size: 10 } }, grid: { color: '#1E293B' } },
      y: { ticks: { color: '#94A3B8', font: { size: 10 } }, grid: { color: '#1E293B' } }
    }
  };

  // Doughnut Risk Distribution Data
  const highCount = markets.filter(m => m.surgeStatus === 'High Surge').length;
  const medCount = markets.filter(m => m.surgeStatus === 'Medium Surge').length;
  const lowCount = markets.filter(m => m.surgeStatus === 'Low Surge').length;

  const doughnutData = {
    labels: ['High Surge', 'Medium Surge', 'Low Surge'],
    datasets: [
      {
        data: [highCount, medCount, lowCount],
        backgroundColor: ['#E63946', '#F4A261', '#2A9D8F'],
        borderWidth: 2,
        borderColor: '#0F172A'
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#94A3B8', font: { size: 11 } }
      }
    }
  };

  // Line Chart Trend
  const lineData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4 (Current)', 'Week 5 (Forecast)'],
    datasets: [
      {
        label: 'GVMC Total Waste (Tons)',
        data: [24.2, 26.5, 25.1, 29.8, 34.5],
        borderColor: '#00A896',
        backgroundColor: 'rgba(0, 168, 150, 0.2)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#00A896',
        pointRadius: 5
      }
    ]
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6">
      {/* Bar Chart */}
      <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-cyan-400" />
          <div>
            <h3 className="text-sm font-bold text-white">Market Waste Surge Comparison</h3>
            <p className="text-xs text-slate-400">Baseline vs AI Surge Volume Forecast by GVMC Market</p>
          </div>
        </div>
        <div className="h-64">
          <Bar data={barData} options={barOptions} />
        </div>
      </div>

      {/* Doughnut Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
        <div className="flex items-center gap-2 mb-4">
          <PieChart className="w-5 h-5 text-amber-400" />
          <div>
            <h3 className="text-sm font-bold text-white">Surge Risk Breakdown</h3>
            <p className="text-xs text-slate-400">Distribution across 15 Visakhapatnam Wards</p>
          </div>
        </div>
        <div className="h-64 flex items-center justify-center">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
}
