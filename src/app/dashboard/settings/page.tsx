"use client";

import { motion } from "framer-motion";
import { Settings2, User, BellRing, Key, Palette } from "lucide-react";
import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [user, setUser] = useState({ name: '', role: '', email: '' });

  useEffect(() => {
    const data = localStorage.getItem("grampulse_user");
    if (data) {
      setUser(JSON.parse(data));
    }
  }, []);

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-text flex items-center gap-2">
          <Settings2 className="w-6 h-6 text-primary" /> Settings
        </h1>
        <p className="text-sm text-text-secondary mt-1">Manage your account and platform preferences</p>
      </motion.div>

      <div className="space-y-6">
        {/* Profile */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="chart-container">
          <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
            <User className="w-5 h-5 text-text-muted" />
            <h2 className="text-lg font-semibold text-text">Profile Information</h2>
          </div>
          <div className="flex items-center gap-6 mb-6">
            <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-white text-3xl font-bold">
              {user.name ? user.name[0] : 'U'}
            </div>
            <div>
              <div className="text-lg font-medium text-text">{user.name}</div>
              <div className="text-sm text-text-secondary">{user.email}</div>
              <div className="text-xs px-2 py-1 rounded bg-surface border border-border inline-block mt-2 uppercase tracking-wide">
                {user.role.replace('_', ' ')}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Notifications */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-container">
          <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
            <BellRing className="w-5 h-5 text-text-muted" />
            <h2 className="text-lg font-semibold text-text">Notifications</h2>
          </div>
          <div className="space-y-4">
            {[
              { label: "Critical Risk Alerts", desc: "Get notified immediately for high severity risks" },
              { label: "Weekly Portfolio Digest", desc: "Receive AI summarized weekly reports via email" },
              { label: "New Recommendations", desc: "Notify when AI generates new loan recommendations" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-text">{item.label}</div>
                  <div className="text-xs text-text-secondary">{item.desc}</div>
                </div>
                <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1" />
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* API */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="chart-container">
          <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
            <Key className="w-5 h-5 text-text-muted" />
            <h2 className="text-lg font-semibold text-text">API & Integrations</h2>
          </div>
          <div>
            <div className="text-sm font-medium text-text mb-2">API Key</div>
            <div className="flex gap-3">
              <input type="text" value="gp_live_8f7d9302b1c4a5e6" readOnly className="flex-1 bg-surface border border-border rounded-lg px-4 py-2 text-sm text-text font-mono" />
              <button className="px-4 py-2 rounded-lg bg-surface border border-border text-sm font-medium hover:bg-card-hover">Copy</button>
            </div>
            <p className="text-xs text-text-muted mt-2">Use this key to integrate GramPulse AI with your internal banking systems.</p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
