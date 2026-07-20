"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, TrendingDown, RefreshCcw } from "lucide-react";
import { getCommodityData } from "@/lib/data";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

export default function MarketIntelligencePage() {
  const commodities = getCommodityData();

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-text">Market Intelligence</h1>
        <p className="text-sm text-text-secondary mt-1">Commodity prices and AI-driven market forecasts</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {commodities.map((item, i) => (
          <motion.div key={item.commodity} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="chart-container">
            <div className="flex items-center justify-between mb-4">
              <div className="font-semibold text-text">{item.commodity}</div>
              <div className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 ${item.trend === 'up' ? 'bg-success/10 text-success' : item.trend === 'down' ? 'bg-danger/10 text-danger' : 'bg-surface text-text-muted'}`}>
                {item.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : item.trend === 'down' ? <TrendingDown className="w-3 h-3" /> : <RefreshCcw className="w-3 h-3" />}
                {item.changePercent > 0 ? '+' : ''}{item.changePercent}%
              </div>
            </div>
            
            <div className="flex items-end gap-2 mb-6">
              <div className="text-3xl font-bold text-text">₹{item.currentPrice}</div>
              <div className="text-sm text-text-muted mb-1">per {item.unit}</div>
            </div>

            <div className="h-32 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[...item.history, ...item.forecast.map(f => ({ ...f, isForecast: true }))]}>
                  <XAxis dataKey="date" hide />
                  <YAxis domain={['auto', 'auto']} hide />
                  <Tooltip contentStyle={{ background: '#18181B', border: '1px solid #27272A', borderRadius: '8px', color: '#FAFAFA', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="price" stroke={item.trend === 'up' ? '#22C55E' : item.trend === 'down' ? '#EF4444' : '#71717A'} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="p-3 rounded-lg bg-surface border border-border text-xs text-text-secondary leading-relaxed">
              {item.aiSummary}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
