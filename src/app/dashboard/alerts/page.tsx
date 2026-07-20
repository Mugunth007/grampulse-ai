"use client";

import { motion } from "framer-motion";
import { Bell, CheckCircle2, Circle } from "lucide-react";
import { useState } from "react";
import { getAlerts } from "@/lib/data";
import { getRiskColor, getRiskBg } from "@/lib/utils";
import Link from "next/link";

export default function AlertsPage() {
  const allAlerts = getAlerts();
  const [alerts, setAlerts] = useState(allAlerts);

  const toggleRead = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, read: !a.read } : a));
  };

  const markAllRead = () => {
    setAlerts(alerts.map(a => ({ ...a, read: true })));
  };

  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text flex items-center gap-2">
            <Bell className="w-6 h-6 text-primary" /> Alert Center
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            {unreadCount} unread alerts requiring attention
          </p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="text-sm text-primary hover:underline px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors">
            Mark all as read
          </button>
        )}
      </motion.div>

      <div className="space-y-3">
        {alerts.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.05, 0.5) }}
            className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${alert.read ? 'bg-card border-border opacity-70' : `bg-surface border-border-hover shadow-lg shadow-black/20 ${getRiskBg(alert.severity)}`}`}
          >
            <button onClick={() => toggleRead(alert.id)} className="mt-1 shrink-0">
              {alert.read ? <CheckCircle2 className="w-5 h-5 text-text-muted" /> : <Circle className="w-5 h-5" style={{ color: getRiskColor(alert.severity) }} />}
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-4 mb-1">
                <div className="text-sm font-semibold text-text">{alert.title}</div>
                <div className="text-xs text-text-muted shrink-0">
                  {new Date(alert.timestamp).toLocaleDateString()} {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              <div className="text-sm text-text-secondary mb-2">{alert.description}</div>
              {alert.enterpriseId && (
                <Link href={`/dashboard/enterprises/${alert.enterpriseId}`} className="text-xs font-medium text-primary hover:underline flex items-center gap-1">
                  View Enterprise: {alert.enterpriseName}
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
