"use client";

import { motion } from "framer-motion";
import { Search, Filter, Building2, ArrowUpRight } from "lucide-react";
import { getEnterprises } from "@/lib/data";
import { formatCurrency, getRiskBg, getRiskColor } from "@/lib/utils";
import Link from "next/link";
import { useState, useMemo } from "react";

export default function EnterprisesPage() {
  const allEnterprises = getEnterprises();
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState<string>("all");
  const [stateFilter, setStateFilter] = useState<string>("all");

  const states = useMemo(() => [...new Set(allEnterprises.map(e => e.state))].sort(), [allEnterprises]);

  const filtered = useMemo(() => {
    return allEnterprises.filter(e => {
      const matchSearch = !search ||
        e.businessName.toLowerCase().includes(search.toLowerCase()) ||
        e.ownerName.toLowerCase().includes(search.toLowerCase()) ||
        e.district.toLowerCase().includes(search.toLowerCase());
      const matchRisk = riskFilter === "all" || e.riskLevel === riskFilter;
      const matchState = stateFilter === "all" || e.state === stateFilter;
      return matchSearch && matchRisk && matchState;
    });
  }, [allEnterprises, search, riskFilter, stateFilter]);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-text">Enterprises</h1>
        <p className="text-sm text-text-secondary mt-1">{allEnterprises.length} rural micro enterprises monitored</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-card border border-border focus-within:border-primary/30 transition-colors">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search by name, owner, district..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-text placeholder:text-text-muted outline-none"
          />
        </div>
        <select
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-card border border-border text-sm text-text outline-none cursor-pointer hover:border-border-hover transition-colors"
        >
          <option value="all">All Risk Levels</option>
          <option value="low">Low Risk</option>
          <option value="medium">Medium Risk</option>
          <option value="high">High Risk</option>
          <option value="critical">Critical</option>
        </select>
        <select
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-card border border-border text-sm text-text outline-none cursor-pointer hover:border-border-hover transition-colors"
        >
          <option value="all">All States</option>
          {states.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </motion.div>

      {/* Results count */}
      <div className="text-xs text-text-muted">
        Showing {filtered.length} of {allEnterprises.length} enterprises
      </div>

      {/* Enterprise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((ent, i) => (
          <motion.div
            key={ent.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.03, 0.5), duration: 0.3 }}
          >
            <Link
              href={`/dashboard/enterprises/${ent.id}`}
              className="block rounded-xl border border-border bg-card p-5 hover:border-border-hover hover:bg-card-hover transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {ent.ownerName[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text">{ent.businessName}</div>
                    <div className="text-xs text-text-muted">{ent.ownerName}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
              </div>

              <div className="flex items-center gap-2 text-xs text-text-secondary mb-4">
                <Building2 className="w-3 h-3" />
                {ent.village}, {ent.district}, {ent.state}
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div>
                  <div className="text-xs text-text-muted">Revenue</div>
                  <div className="text-sm font-medium text-text">{formatCurrency(ent.monthlyRevenue)}</div>
                </div>
                <div>
                  <div className="text-xs text-text-muted">Health</div>
                  <div className="text-sm font-medium text-text">{ent.healthScore}%</div>
                </div>
                <div>
                  <div className="text-xs text-text-muted">Credit</div>
                  <div className="text-sm font-medium text-text">{ent.creditScore}</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full border ${getRiskBg(ent.riskLevel)}`}>
                  Risk: {ent.riskScore} ({ent.riskLevel})
                </span>
                <span className="text-xs text-text-muted">{ent.businessType}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Filter className="w-8 h-8 text-text-muted mx-auto mb-3" />
          <p className="text-sm text-text-secondary">No enterprises match your filters</p>
        </div>
      )}
    </div>
  );
}
