"use client";

import { use } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, Building2, Phone, CreditCard, MapPin, TrendingUp,
  TrendingDown, AlertTriangle, Shield, Banknote, Smartphone,
  Calendar, Star, ChevronRight,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell, LineChart, Line,
} from "recharts";
import Link from "next/link";
import { getEnterprise, generateForecast, generateRiskFactors, generateExplainableFactors } from "@/lib/data";
import { formatCurrency, getRiskColor, getRiskBg, getHealthColor } from "@/lib/utils";
import { useState } from "react";

const fadeUp = (i: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: i * 0.05, duration: 0.4 },
});

export default function EnterpriseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const enterprise = getEnterprise(id);
  const [forecastHorizon, setForecastHorizon] = useState<'7d' | '30d' | '90d' | '180d'>('30d');

  if (!enterprise) {
    return (
      <div className="text-center py-20">
        <p className="text-text-secondary">Enterprise not found</p>
        <Link href="/dashboard/enterprises" className="text-primary text-sm hover:underline mt-2 inline-block">
          Back to enterprises
        </Link>
      </div>
    );
  }

  const forecast = generateForecast(enterprise, forecastHorizon);
  const risks = generateRiskFactors(enterprise);
  const explainable = generateExplainableFactors(enterprise);

  const monthlyChartData = enterprise.monthlyData.slice(-12).map(m => ({
    month: m.month.slice(5),
    revenue: m.revenue,
    expenses: m.expenses,
    cashFlow: m.cashFlow,
  }));

  return (
    <div className="space-y-6">
      {/* Back + Header */}
      <motion.div {...fadeUp(0)}>
        <Link href="/dashboard/enterprises" className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text transition-colors mb-4">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to enterprises
        </Link>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-white text-xl font-bold">
              {enterprise.ownerName[0]}
            </div>
            <div>
              <h1 className="text-xl font-bold text-text">{enterprise.businessName}</h1>
              <div className="flex items-center gap-3 text-sm text-text-secondary mt-1">
                <span>{enterprise.ownerName}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{enterprise.village}, {enterprise.district}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1.5 rounded-full text-xs font-medium border ${getRiskBg(enterprise.riskLevel)}`}>
              Risk: {enterprise.riskScore} ({enterprise.riskLevel})
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-card border border-border text-text-secondary">
              Health: {enterprise.healthScore}%
            </span>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Monthly Revenue", value: formatCurrency(enterprise.monthlyRevenue), icon: TrendingUp, color: "#2563EB" },
          { label: "Monthly Expenses", value: formatCurrency(enterprise.monthlyExpenses), icon: TrendingDown, color: "#EF4444" },
          { label: "Current Loan", value: formatCurrency(enterprise.currentLoan), icon: Banknote, color: "#F59E0B" },
          { label: "Credit Score", value: enterprise.creditScore.toString(), icon: CreditCard, color: "#22C55E" },
        ].map((stat, i) => (
          <motion.div key={stat.label} {...fadeUp(i + 1)} className="stat-card">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              <span className="text-xs text-text-muted">{stat.label}</span>
            </div>
            <div className="text-xl font-bold text-text">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* AI Summary */}
      <motion.div {...fadeUp(5)} className="rounded-xl border border-primary/20 bg-primary/5 p-5">
        <div className="flex items-center gap-2 mb-2">
          <Star className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">AI Summary</span>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed">{enterprise.aiSummary}</p>
      </motion.div>

      {/* Revenue & Cash Flow Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div {...fadeUp(6)} className="chart-container">
          <h3 className="text-sm font-medium text-text mb-4">Revenue vs Expenses (12M)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={monthlyChartData}>
              <defs>
                <linearGradient id="revG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
              <XAxis dataKey="month" tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{ background: '#18181B', border: '1px solid #27272A', borderRadius: '8px', color: '#FAFAFA', fontSize: '12px' }} />
              <Area type="monotone" dataKey="revenue" stroke="#2563EB" fill="url(#revG)" strokeWidth={2} name="Revenue" />
              <Line type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} dot={false} name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Cash Flow Forecast */}
        <motion.div {...fadeUp(7)} className="chart-container">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text">Cash Flow Forecast</h3>
            <div className="flex gap-1">
              {(['7d', '30d', '90d', '180d'] as const).map(h => (
                <button
                  key={h}
                  onClick={() => setForecastHorizon(h)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${forecastHorizon === h ? 'bg-primary text-white' : 'text-text-muted hover:text-text hover:bg-card'}`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 mb-3 text-xs">
            <span className="text-text-secondary">Confidence: <span className="text-text font-medium">{forecast.confidence}%</span></span>
            <span className="text-text-secondary">Trend: <span className={forecast.trend === 'up' ? 'text-success' : forecast.trend === 'down' ? 'text-danger' : 'text-text'}>{forecast.trend}</span></span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={forecast.data.filter((_, i) => i % Math.max(1, Math.floor(forecast.data.length / 30)) === 0)}>
              <defs>
                <linearGradient id="forecastG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
              <XAxis dataKey="date" tick={{ fill: '#71717A', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717A', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#18181B', border: '1px solid #27272A', borderRadius: '8px', color: '#FAFAFA', fontSize: '12px' }} />
              <Area type="monotone" dataKey="upperBound" stroke="transparent" fill="#22C55E" fillOpacity={0.05} name="Upper" />
              <Area type="monotone" dataKey="netCash" stroke="#22C55E" fill="url(#forecastG)" strokeWidth={2} name="Net Cash" />
              <Area type="monotone" dataKey="lowerBound" stroke="transparent" fill="#22C55E" fillOpacity={0.05} name="Lower" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Explainable AI (SHAP-style) */}
      <motion.div {...fadeUp(8)} className="chart-container">
        <h3 className="text-sm font-medium text-text mb-1">Explainable AI — Risk Factors</h3>
        <p className="text-xs text-text-muted mb-4">Top contributing factors to the risk score (SHAP-style attribution)</p>
        <div className="space-y-3">
          {explainable.map((factor, i) => (
            <div key={factor.feature} className="flex items-center gap-4">
              <div className="w-40 text-xs text-text-secondary truncate shrink-0">{factor.feature}</div>
              <div className="flex-1 flex items-center gap-2">
                <div className="flex-1 h-6 bg-surface rounded relative overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.abs(factor.impact) * 100}%` }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                    className={`h-full rounded ${factor.direction === 'positive' ? 'bg-emerald-500/40' : 'bg-red-500/40'}`}
                    style={{ maxWidth: '100%' }}
                  />
                </div>
                <span className={`text-xs font-medium w-12 text-right ${factor.direction === 'positive' ? 'text-success' : 'text-danger'}`}>
                  {factor.direction === 'positive' ? '+' : ''}{(factor.impact * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Risk Factors Grid */}
      <motion.div {...fadeUp(9)}>
        <h3 className="text-sm font-medium text-text mb-4">Risk Intelligence — 9 Categories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {risks.map((risk) => (
            <div key={risk.type} className="stat-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-text">{risk.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${risk.trend === 'increasing' ? 'bg-red-500/10 text-red-400' : risk.trend === 'decreasing' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-500/10 text-zinc-400'}`}>
                  {risk.trend}
                </span>
              </div>
              <div className="flex items-center gap-4 mb-3">
                <div>
                  <div className="text-xs text-text-muted">Probability</div>
                  <div className="text-lg font-bold" style={{ color: getRiskColor(risk.probability > 0.6 ? 'high' : risk.probability > 0.3 ? 'medium' : 'low') }}>
                    {(risk.probability * 100).toFixed(0)}%
                  </div>
                </div>
                <div>
                  <div className="text-xs text-text-muted">Severity</div>
                  <div className="text-lg font-bold" style={{ color: getRiskColor(risk.severity > 0.6 ? 'high' : risk.severity > 0.3 ? 'medium' : 'low') }}>
                    {(risk.severity * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
              <p className="text-xs text-text-muted mb-2">{risk.explanation}</p>
              <p className="text-xs text-primary">{risk.recommendation}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Timeline */}
      <motion.div {...fadeUp(10)} className="chart-container">
        <h3 className="text-sm font-medium text-text mb-4">Enterprise Timeline</h3>
        <div className="space-y-4">
          {enterprise.timeline.map((event, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full shrink-0 ${
                  event.type === 'risk' ? 'bg-red-500' :
                  event.type === 'recommendation' ? 'bg-primary' :
                  event.type === 'weather' ? 'bg-amber-500' :
                  event.type === 'milestone' ? 'bg-emerald-500' :
                  event.type === 'market' ? 'bg-purple-500' :
                  'bg-zinc-500'
                }`} />
                {i < enterprise.timeline.length - 1 && <div className="w-px flex-1 bg-border mt-1" />}
              </div>
              <div className="pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-muted">{event.date}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-surface border border-border text-text-muted uppercase tracking-wide">{event.type}</span>
                </div>
                <div className="text-sm font-medium text-text mt-1">{event.title}</div>
                <div className="text-xs text-text-secondary mt-0.5">{event.description}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recommendations */}
      <motion.div {...fadeUp(11)} className="chart-container">
        <h3 className="text-sm font-medium text-text mb-4">AI Recommendations</h3>
        <div className="space-y-2">
          {enterprise.recommendations.map((rec, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-surface border border-border">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs text-primary font-bold">{i + 1}</span>
              </div>
              <p className="text-sm text-text-secondary">{rec}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
