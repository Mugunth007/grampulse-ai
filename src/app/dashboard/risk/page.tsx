"use client";

import { motion } from "framer-motion";
import { ShieldAlert, AlertTriangle, Activity } from "lucide-react";
import { getDashboardStats } from "@/lib/data";
import { getRiskColor, getRiskBg } from "@/lib/utils";

export default function RiskIntelligencePage() {
  const stats = getDashboardStats();

  const riskCategories = [
    { name: "Liquidity Risk", value: 34, severity: "high", trend: "increasing" },
    { name: "Default Risk", value: 12, severity: "medium", trend: "stable" },
    { name: "Weather Risk", value: 45, severity: "critical", trend: "increasing" },
    { name: "Commodity Risk", value: 28, severity: "high", trend: "decreasing" },
    { name: "Revenue Risk", value: 18, severity: "medium", trend: "stable" },
    { name: "Operational Risk", value: 8, severity: "low", trend: "stable" },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-text">Risk Intelligence</h1>
        <p className="text-sm text-text-secondary mt-1">Portfolio-wide risk analysis and early warnings</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-1 stat-card flex flex-col justify-center items-center py-8">
          <div className="text-sm text-text-muted mb-4">Average Portfolio Risk</div>
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#27272A" strokeWidth="8" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="#F59E0B" strokeWidth="8" strokeDasharray={`${stats.avgRiskScore * 2.8} 280`} strokeLinecap="round" />
            </svg>
            <div className="absolute text-3xl font-bold text-warning">{stats.avgRiskScore}</div>
          </div>
          <div className="text-xs text-text-secondary mt-4">Moderate Exposure</div>
        </div>

        <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4">
          {riskCategories.map((risk, i) => (
            <motion.div key={risk.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="stat-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-text">{risk.name}</span>
                <span className={`w-2 h-2 rounded-full`} style={{ background: getRiskColor(risk.severity) }} />
              </div>
              <div className="flex items-end gap-2">
                <div className="text-2xl font-bold text-text">{risk.value}%</div>
                <div className="text-xs text-text-muted mb-1">of portfolio</div>
              </div>
              <div className="mt-3 text-xs text-text-secondary flex items-center gap-1 border-t border-border pt-2">
                <Activity className="w-3 h-3" />
                Trend: {risk.trend}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="chart-container">
        <h3 className="text-sm font-medium text-text mb-4">Early Warning Signals</h3>
        <div className="space-y-3">
          {[
            { msg: "IMD forecast predicts 15% deficit rainfall in Marathwada region. High impact on 145 agricultural enterprises.", level: "critical" },
            { msg: "Cotton prices dropped 8% in the last 7 days. Margins for 82 weaving units under pressure.", level: "high" },
            { msg: "Aggregate UPI transaction volume dropped by 12% across retail sector this week.", level: "medium" }
          ].map((warning, i) => (
            <div key={i} className={`p-4 rounded-xl border ${getRiskBg(warning.level)} flex gap-3`}>
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-medium mb-1 capitalize">{warning.level} Warning</div>
                <div className="text-sm opacity-90">{warning.msg}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
