"use client";

import { motion } from "framer-motion";
import { FileText, Download, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function ReportsPage() {
  const [generating, setGenerating] = useState<string | null>(null);
  const [generated, setGenerated] = useState<string | null>(null);

  const handleGenerate = (id: string) => {
    setGenerating(id);
    setTimeout(() => {
      setGenerating(null);
      setGenerated(id);
    }, 1500);
  };

  const reports = [
    { id: "health", name: "Financial Health Report", desc: "Comprehensive overview of portfolio health scores and trends.", format: "PDF" },
    { id: "cashflow", name: "Cash Flow Forecast", desc: "Detailed 180-day cash flow projections across all enterprises.", format: "CSV" },
    { id: "risk", name: "Risk Assessment", desc: "Breakdown of the 9 risk categories with AI explanations.", format: "PDF" },
    { id: "loans", name: "Loan Recommendations", desc: "AI-generated recommendations for restructuring or new loans.", format: "CSV" },
    { id: "exec", name: "Executive Summary", desc: "High-level metrics for board or senior management review.", format: "PDF" }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-text flex items-center gap-2">
          <FileText className="w-6 h-6 text-primary" /> Reports
        </h1>
        <p className="text-sm text-text-secondary mt-1">Generate and download AI-assisted portfolio reports</p>
      </motion.div>

      <div className="space-y-4">
        {reports.map((report, i) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-5 rounded-xl bg-card border border-border hover:border-border-hover transition-colors"
          >
            <div>
              <h3 className="text-lg font-semibold text-text mb-1">{report.name}</h3>
              <p className="text-sm text-text-secondary">{report.desc}</p>
            </div>
            <button
              onClick={() => handleGenerate(report.id)}
              disabled={generating !== null || generated === report.id}
              className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all min-w-[140px]
                ${generated === report.id ? 'bg-success/20 text-success border border-success/30' : 
                  generating === report.id ? 'bg-surface text-text-muted border border-border cursor-not-allowed' :
                  'bg-primary hover:bg-primary-hover text-white'}`}
            >
              {generated === report.id ? (
                <><CheckCircle2 className="w-4 h-4" /> Ready</>
              ) : generating === report.id ? (
                <>Generating...</>
              ) : (
                <><Download className="w-4 h-4" /> {report.format}</>
              )}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
