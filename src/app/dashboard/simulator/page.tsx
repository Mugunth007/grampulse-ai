"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal, RefreshCcw, Save } from "lucide-react";
import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/lib/utils";

export default function SimulatorPage() {
  const [params, setParams] = useState({
    rainfall: 0,
    commodity: 0,
    interest: 12,
  });

  const [loading, setLoading] = useState(false);

  // Mock baseline
  const baseline = Array.from({ length: 12 }).map((_, i) => ({ month: `M${i+1}`, cashFlow: 100000 + (i * 2000) }));
  
  // Simulated effect
  const simulated = baseline.map((b, i) => {
    const rainfallEffect = params.rainfall * 500;
    const commodityEffect = params.commodity * 800;
    const interestEffect = (params.interest - 12) * -1000;
    const totalEffect = (rainfallEffect + commodityEffect + interestEffect) * (i / 12 + 0.5);
    return {
      month: b.month,
      baseline: b.cashFlow,
      simulated: Math.max(0, b.cashFlow + totalEffect)
    };
  });

  const avgBaseline = baseline.reduce((a, b) => a + b.cashFlow, 0) / 12;
  const avgSimulated = simulated.reduce((a, b) => a + b.simulated, 0) / 12;
  const change = ((avgSimulated - avgBaseline) / avgBaseline) * 100;

  const handleSimulate = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 600);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-text">What-If Simulator</h1>
        <p className="text-sm text-text-secondary mt-1">Simulate macroeconomic and environmental scenarios</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-1 space-y-6">
          <div className="chart-container">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-medium text-text flex items-center gap-2"><SlidersHorizontal className="w-4 h-4" /> Parameters</h3>
              <button onClick={() => setParams({ rainfall: 0, commodity: 0, interest: 12 })} className="text-xs text-text-muted hover:text-text transition-colors">Reset</button>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label className="text-text-secondary">Rainfall Deviation</label>
                  <span className="text-text">{params.rainfall > 0 ? '+' : ''}{params.rainfall}%</span>
                </div>
                <input type="range" min="-50" max="50" value={params.rainfall} onChange={(e) => { setParams({ ...params, rainfall: parseInt(e.target.value) }); handleSimulate(); }} className="w-full accent-primary" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label className="text-text-secondary">Commodity Prices</label>
                  <span className="text-text">{params.commodity > 0 ? '+' : ''}{params.commodity}%</span>
                </div>
                <input type="range" min="-30" max="30" value={params.commodity} onChange={(e) => { setParams({ ...params, commodity: parseInt(e.target.value) }); handleSimulate(); }} className="w-full accent-primary" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label className="text-text-secondary">Avg Interest Rate</label>
                  <span className="text-text">{params.interest}%</span>
                </div>
                <input type="range" min="5" max="25" value={params.interest} onChange={(e) => { setParams({ ...params, interest: parseInt(e.target.value) }); handleSimulate(); }} className="w-full accent-primary" />
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button className="flex-1 px-4 py-2 rounded-lg bg-surface border border-border text-text hover:bg-card-hover transition-colors flex items-center justify-center gap-2 text-sm">
                <Save className="w-4 h-4" /> Save Scenario
              </button>
            </div>
          </div>
        </motion.div>

        {/* Results */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="stat-card">
              <div className="text-xs text-text-muted mb-1">Baseline Avg Cash Flow</div>
              <div className="text-xl font-bold text-text">{formatCurrency(avgBaseline)}</div>
            </div>
            <div className={`stat-card border ${change < 0 ? 'border-red-500/30' : 'border-emerald-500/30'}`}>
              <div className="text-xs text-text-muted mb-1">Simulated Avg Cash Flow</div>
              <div className="text-xl font-bold text-text">{formatCurrency(avgSimulated)}</div>
              <div className={`text-xs mt-1 font-medium ${change < 0 ? 'text-danger' : 'text-success'}`}>
                {change > 0 ? '+' : ''}{change.toFixed(1)}% Impact
              </div>
            </div>
          </div>

          <div className="chart-container relative">
            {loading && (
              <div className="absolute inset-0 z-10 bg-card/50 backdrop-blur-sm flex items-center justify-center rounded-xl">
                <RefreshCcw className="w-6 h-6 text-primary animate-spin" />
              </div>
            )}
            <h3 className="text-sm font-medium text-text mb-4">Cash Flow Impact (12 Months)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={simulated}>
                <defs>
                  <linearGradient id="simG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                <XAxis dataKey="month" tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: '#18181B', border: '1px solid #27272A', borderRadius: '8px', color: '#FAFAFA', fontSize: '12px' }} />
                <Area type="monotone" dataKey="baseline" stroke="#71717A" strokeDasharray="5 5" fill="transparent" name="Baseline" />
                <Area type="monotone" dataKey="simulated" stroke="#7C3AED" fill="url(#simG)" strokeWidth={2} name="Simulated" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
