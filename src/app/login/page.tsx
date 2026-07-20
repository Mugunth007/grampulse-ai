"use client";

import { motion } from "framer-motion";
import { Zap, ArrowRight, Globe, Monitor } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleDemoLogin = (role: string) => {
    // Store role in localStorage for the demo
    localStorage.setItem("grampulse_role", role);
    localStorage.setItem("grampulse_user", JSON.stringify({
      name: role === 'bank_officer' ? 'Dr. Ananya Sharma' : role === 'field_officer' ? 'Rajesh Kumar' : 'Lakshmi Devi',
      email: `${role}@grampulse.ai`,
      role,
    }));
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background grid-bg flex items-center justify-center p-6">
      <div className="absolute inset-0 gradient-hero" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-text">GramPulse</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">AI</span>
          </Link>
          <p className="text-text-secondary text-sm">Sign in to access your dashboard</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-border bg-card p-8 glow-card">
          {/* OAuth Buttons */}
          <div className="space-y-3 mb-6">
            <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-surface border border-border text-text text-sm font-medium hover:bg-card-hover hover:border-border-hover transition-all">
              <Globe className="w-4 h-4" />
              Continue with Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-surface border border-border text-text text-sm font-medium hover:bg-card-hover hover:border-border-hover transition-all">
              <Monitor className="w-4 h-4" />
              Continue with Microsoft
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-text-muted">DEMO ACCESS</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Demo Login Roles */}
          <div className="space-y-3">
            {[
              { role: 'bank_officer', label: 'Bank / NABARD Officer', desc: 'Portfolio monitoring & risk management', color: 'from-blue-500 to-blue-600' },
              { role: 'field_officer', label: 'Field Officer', desc: 'Enterprise visits & assessments', color: 'from-emerald-500 to-emerald-600' },
              { role: 'entrepreneur', label: 'Rural Entrepreneur', desc: 'Financial health & recommendations', color: 'from-amber-500 to-amber-600' },
            ].map((item) => (
              <motion.button
                key={item.role}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleDemoLogin(item.role)}
                className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl bg-surface border border-border hover:border-primary/30 hover:bg-card-hover transition-all text-left group"
              >
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0`}>
                  <span className="text-white text-xs font-bold">{item.label[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-text">{item.label}</div>
                  <div className="text-xs text-text-muted">{item.desc}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
              </motion.button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-text-muted mt-6">
          Demo login requires no credentials. Your data is simulated.
        </p>
      </motion.div>
    </div>
  );
}
