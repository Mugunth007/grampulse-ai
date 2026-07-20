"use client";

import { motion } from "framer-motion";
import { Map as MapIcon, Filter } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { getEnterprises } from "@/lib/data";

const IndiaHeatmap = dynamic(() => import("@/components/maps/india-heatmap"), { ssr: false, loading: () => <div className="w-full h-full flex items-center justify-center bg-surface text-text-muted">Loading Map...</div> });

export default function PortfolioMapPage() {
  const enterprises = getEnterprises();
  const criticalCount = enterprises.filter(e => e.riskLevel === 'critical').length;
  const highCount = enterprises.filter(e => e.riskLevel === 'high').length;

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col space-y-4">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="shrink-0 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text flex items-center gap-2">
            <MapIcon className="w-6 h-6 text-primary" /> Portfolio Map
          </h1>
          <p className="text-sm text-text-secondary mt-1">Geographical distribution of enterprises and localized risk</p>
        </div>
      </motion.div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4 overflow-hidden">
        {/* Sidebar Filters */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1 chart-container overflow-y-auto">
          <div className="flex items-center gap-2 mb-6 text-sm font-medium text-text border-b border-border pb-3">
            <Filter className="w-4 h-4" /> Map Filters
          </div>

          <div className="space-y-6">
            <div>
              <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Risk Level</div>
              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-3 text-text cursor-pointer hover:bg-surface p-1 rounded transition-colors">
                  <input type="checkbox" defaultChecked className="accent-red-500" />
                  <div className="w-2 h-2 rounded-full bg-red-600" /> Critical ({criticalCount})
                </label>
                <label className="flex items-center gap-3 text-text cursor-pointer hover:bg-surface p-1 rounded transition-colors">
                  <input type="checkbox" defaultChecked className="accent-red-400" />
                  <div className="w-2 h-2 rounded-full bg-red-500" /> High ({highCount})
                </label>
                <label className="flex items-center gap-3 text-text cursor-pointer hover:bg-surface p-1 rounded transition-colors">
                  <input type="checkbox" defaultChecked className="accent-amber-500" />
                  <div className="w-2 h-2 rounded-full bg-amber-500" /> Medium
                </label>
                <label className="flex items-center gap-3 text-text cursor-pointer hover:bg-surface p-1 rounded transition-colors">
                  <input type="checkbox" defaultChecked className="accent-emerald-500" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500" /> Low
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Cluster Analysis</div>
              <div className="p-3 rounded-lg bg-surface border border-border text-xs text-text-secondary leading-relaxed space-y-2">
                <p><strong className="text-text">High Risk Cluster Detected:</strong> Central Maharashtra region shows elevated liquidity risk due to delayed cane crushing season.</p>
                <p><strong className="text-text">Weather Impact:</strong> Coastal Odisha enterprises flagged for upcoming heavy rainfall.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Map */}
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="lg:col-span-3 rounded-xl border border-border overflow-hidden relative glow-card">
          <IndiaHeatmap />
        </motion.div>
      </div>
    </div>
  );
}
