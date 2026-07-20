"use client";

import { motion } from "framer-motion";
import {
  Building2, TrendingUp, TrendingDown, Shield, BarChart3,
  DollarSign, AlertTriangle, Target, ArrowUpRight, ArrowDownRight,
  Activity,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line,
} from "recharts";
import { getDashboardStats, getEnterprises, getAlerts } from "@/lib/data";
import { formatCurrency, getRiskColor } from "@/lib/utils";
import Link from "next/link";

const fadeUp = (i: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: i * 0.05, duration: 0.4 },
});

export default function DashboardPage() {
  const stats = getDashboardStats();
  const enterprises = getEnterprises();
  const alerts = getAlerts().filter(a => !a.read).slice(0, 5);

  const topRisk = enterprises
    .sort((a, b) => b.riskScore - a.riskScore)
    .slice(0, 5);

  const STAT_CARDS = [
    { label: "Total Enterprises", value: stats.totalEnterprises.toLocaleString(), icon: Building2, change: "+12.3%", up: true },
    { label: "Portfolio Health", value: `${stats.avgHealthScore}%`, icon: Shield, change: "+3.1%", up: true },
    { label: "Active Loans", value: stats.totalLoans.toLocaleString(), icon: DollarSign, change: "-2.1%", up: false },
    { label: "Avg Risk Score", value: stats.avgRiskScore.toString(), icon: AlertTriangle, change: "-5.2%", up: true },
    { label: "Predicted Cash Flow", value: formatCurrency(stats.predictedCashFlow), icon: TrendingUp, change: "+8.7%", up: true },
    { label: "Default Probability", value: `${stats.defaultProbability}%`, icon: Activity, change: "-1.8%", up: true },
    { label: "AI Accuracy", value: `${stats.predictionAccuracy}%`, icon: Target, change: "+0.5%", up: true },
    { label: "Portfolio Growth", value: `${stats.portfolioGrowth}%`, icon: BarChart3, change: "+2.1%", up: true },
  ];

  const riskPieData = stats.enterprisesByRisk.map(r => ({
    name: r.level,
    value: r.count,
    color: getRiskColor(r.level),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fadeUp(0)}>
        <h1 className="text-2xl font-bold text-text">Dashboard</h1>
        <p className="text-sm text-text-secondary mt-1">Portfolio overview and AI insights</p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STAT_CARDS.map((stat, i) => (
          <motion.div key={stat.label} {...fadeUp(i + 1)} className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <stat.icon className="w-4 h-4 text-text-muted" />
              <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.up ? 'text-success' : 'text-danger'}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-text">{stat.value}</div>
            <div className="text-xs text-text-muted mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue vs Expenses Area Chart */}
        <motion.div {...fadeUp(9)} className="chart-container lg:col-span-2">
          <h3 className="text-sm font-medium text-text mb-4">Revenue vs Expenses (Portfolio)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={stats.monthlyTrends}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
              <XAxis dataKey="month" tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
              <Tooltip
                contentStyle={{ background: '#18181B', border: '1px solid #27272A', borderRadius: '8px', color: '#FAFAFA', fontSize: '12px' }}
                formatter={(value: any) => [`₹${(value / 100000).toFixed(1)}L`]}
              />
              <Area type="monotone" dataKey="revenue" stroke="#2563EB" fill="url(#revGrad)" strokeWidth={2} name="Revenue" />
              <Area type="monotone" dataKey="expenses" stroke="#EF4444" fill="url(#expGrad)" strokeWidth={2} name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div {...fadeUp(10)} className="chart-container">
          <h3 className="text-sm font-medium text-text mb-4">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={riskPieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {riskPieData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#18181B', border: '1px solid #27272A', borderRadius: '8px', color: '#FAFAFA', fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {riskPieData.map(r => (
              <div key={r.name} className="flex items-center gap-1.5 text-xs text-text-secondary">
                <div className="w-2 h-2 rounded-full" style={{ background: r.color }} />
                {r.name}: {r.value}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Cash Flow Trend + Top At-Risk */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Cash Flow */}
        <motion.div {...fadeUp(11)} className="chart-container">
          <h3 className="text-sm font-medium text-text mb-4">Cash Flow Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={stats.monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
              <XAxis dataKey="month" tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
              <Tooltip contentStyle={{ background: '#18181B', border: '1px solid #27272A', borderRadius: '8px', color: '#FAFAFA', fontSize: '12px' }} />
              <Line type="monotone" dataKey="cashFlow" stroke="#22C55E" strokeWidth={2} dot={false} name="Cash Flow" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Top At-Risk Enterprises */}
        <motion.div {...fadeUp(12)} className="chart-container">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text">Top At-Risk Enterprises</h3>
            <Link href="/dashboard/enterprises" className="text-xs text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {topRisk.map((ent) => (
              <Link
                key={ent.id}
                href={`/dashboard/enterprises/${ent.id}`}
                className="flex items-center justify-between p-3 rounded-lg bg-surface border border-border hover:border-border-hover transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-xs font-bold text-text-muted shrink-0">
                    {ent.ownerName[0]}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-text truncate">{ent.businessName}</div>
                    <div className="text-xs text-text-muted">{ent.district}, {ent.state}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div className="text-sm font-medium" style={{ color: getRiskColor(ent.riskLevel) }}>
                      {ent.riskScore}
                    </div>
                    <div className="text-xs text-text-muted">Risk</div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Alerts */}
      <motion.div {...fadeUp(13)} className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-text">Recent Alerts</h3>
          <Link href="/dashboard/alerts" className="text-xs text-primary hover:underline">View all</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="p-4 rounded-xl bg-surface border border-border hover:border-border-hover transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: getRiskColor(alert.severity) }}
                />
                <span className="text-xs font-medium uppercase tracking-wide" style={{ color: getRiskColor(alert.severity) }}>
                  {alert.severity}
                </span>
              </div>
              <div className="text-sm font-medium text-text mb-1">{alert.title}</div>
              <div className="text-xs text-text-muted">{alert.enterpriseName}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
