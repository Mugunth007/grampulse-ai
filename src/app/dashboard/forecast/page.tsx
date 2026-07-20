"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Info } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from "recharts";
import { getDashboardStats } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { useState } from "react";

export default function ForecastPage() {
  const stats = getDashboardStats();
  const [horizon, setHorizon] = useState<'30d' | '90d' | '180d'>('90d');

  // Generate portfolio level forecast based on monthly trends (mock projection)
  const lastCashFlow = stats.monthlyTrends[stats.monthlyTrends.length - 1].cashFlow;
  
  const generateProjection = (days: number) => {
    const data = [];
    const step = days <= 30 ? 1 : days <= 90 ? 3 : 7;
    for (let i = 1; i <= days; i += step) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      const trend = 1 + (i * 0.002);
      const noise = 0.9 + Math.random() * 0.2;
      const val = lastCashFlow * trend * noise;
      data.push({
        date: date.toISOString().split('T')[0],
        expected: Math.round(val),
        upper: Math.round(val * 1.15),
        lower: Math.round(val * 0.85)
      });
    }
    return data;
  };

  const days = horizon === '30d' ? 30 : horizon === '90d' ? 90 : 180;
  const projection = generateProjection(days);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-text">Portfolio Cash Flow Forecast</h1>
        <p className="text-sm text-text-secondary mt-1">Aggregated prediction across all monitored enterprises</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card">
          <div className="text-xs text-text-muted mb-2">Predicted Cash Flow (Next 30 Days)</div>
          <div className="text-2xl font-bold text-text">{formatCurrency(stats.predictedCashFlow)}</div>
          <div className="text-xs text-success mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12.5% vs last 30d</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="stat-card">
          <div className="text-xs text-text-muted mb-2">Model Confidence</div>
          <div className="text-2xl font-bold text-text">92.4%</div>
          <div className="text-xs text-text-secondary mt-2">Based on ensemble ML models</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="stat-card">
          <div className="text-xs text-text-muted mb-2">Primary Risk Factor</div>
          <div className="text-lg font-bold text-warning">Commodity Price Volatility</div>
          <div className="text-xs text-text-secondary mt-2">Affects 34% of portfolio</div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="chart-container">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium text-text">Projection Bands</h3>
            <Info className="w-4 h-4 text-text-muted cursor-help" />
          </div>
          <div className="flex bg-card border border-border rounded-lg p-1">
            {(['30d', '90d', '180d'] as const).map(h => (
              <button
                key={h}
                onClick={() => setHorizon(h)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${horizon === h ? 'bg-primary text-white' : 'text-text-muted hover:text-text'}`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={projection}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
            <XAxis dataKey="date" tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
            <Tooltip contentStyle={{ background: '#18181B', border: '1px solid #27272A', borderRadius: '8px', color: '#FAFAFA', fontSize: '12px' }} />
            <Area type="monotone" dataKey="upper" stroke="transparent" fill="#2563EB" fillOpacity={0.1} name="Upper Bound" />
            <Area type="monotone" dataKey="expected" stroke="#2563EB" fill="transparent" strokeWidth={3} name="Expected Cash Flow" />
            <Area type="monotone" dataKey="lower" stroke="transparent" fill="#2563EB" fillOpacity={0.1} name="Lower Bound" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
