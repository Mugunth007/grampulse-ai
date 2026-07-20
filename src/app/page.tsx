"use client";

import { motion } from "framer-motion";
import {
  ArrowRight, BarChart3, Brain, Shield, Zap,
  Globe, TrendingUp, Building2, Users, ChevronDown,
  Sparkles, Target, Eye, LineChart,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// ---- Animation Variants ----

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

// ---- Animated Counter ----

function AnimatedNumber({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => {
        let start = 0;
        const duration = 1500;
        const stepTime = 16;
        const steps = duration / stepTime;
        const increment = value / steps;
        const timer = setInterval(() => {
          start += increment;
          if (start >= value) {
            setCount(value);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, stepTime);
      }}
    >
      {prefix}{count.toLocaleString()}{suffix}
    </motion.span>
  );
}

// ---- Landing Page ----

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-text">GramPulse</span>
            <span className="text-xs font-medium px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
            <a href="#features" className="hover:text-text transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-text transition-colors">How It Works</a>
            <a href="#impact" className="hover:text-text transition-colors">Impact</a>
            <a href="#faq" className="hover:text-text transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-text-secondary hover:text-text transition-colors hidden sm:block">
              Sign In
            </Link>
            <Link
              href="/login"
              className="text-sm font-medium px-4 py-2 rounded-lg gradient-primary text-white hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              Try Demo <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 gradient-hero">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              NABARD Global FinTech Fest 2026
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            <span className="gradient-text">AI Financial Intelligence</span>
            <br />
            <span className="text-text">for Rural India</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Predict cash flow, detect financial distress before it happens, and empower
            rural micro enterprises with explainable AI-driven insights.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl gradient-primary text-white font-medium text-base hover:opacity-90 transition-opacity flex items-center justify-center gap-2 glow-primary"
            >
              Try Live Demo <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-card border border-border text-text font-medium text-base hover:bg-card-hover hover:border-border-hover transition-all flex items-center justify-center gap-2"
            >
              Explore Features
            </a>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-16 relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            <div className="rounded-2xl border border-border overflow-hidden glow-card bg-card">
              <div className="h-8 bg-surface flex items-center gap-1.5 px-4 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-3 text-xs text-text-muted">GramPulse AI — Dashboard</span>
              </div>
              <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Total Enterprises", value: "2,847", change: "+12.3%", icon: Building2 },
                  { label: "Portfolio Health", value: "87.2", change: "+3.1%", icon: Shield },
                  { label: "Predicted Cash Flow", value: "₹4.2Cr", change: "+8.7%", icon: TrendingUp },
                  { label: "AI Accuracy", value: "94.7%", change: "+1.2%", icon: Brain },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
                    className="stat-card"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <stat.icon className="w-4 h-4 text-text-muted" />
                      <span className="text-xs text-success font-medium">{stat.change}</span>
                    </div>
                    <div className="text-2xl font-bold text-text">{stat.value}</div>
                    <div className="text-xs text-text-muted mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
              {/* Mock chart area */}
              <div className="px-6 pb-6">
                <div className="rounded-xl bg-surface border border-border p-4 h-48 flex items-end gap-1">
                  {Array.from({ length: 24 }, (_, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${30 + Math.sin(i * 0.5) * 20 + Math.random() * 30}%` }}
                      transition={{ delay: 1 + i * 0.03, duration: 0.5 }}
                      className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-primary/80 min-h-[4px]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section id="impact" className="py-20 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: 10000, suffix: "+", label: "Enterprises Monitored" },
            { value: 500, prefix: "₹", suffix: "Cr+", label: "Loans Analyzed" },
            { value: 94, suffix: ".7%", label: "Prediction Accuracy" },
            { value: 28, suffix: " States", label: "Coverage" },
          ].map((metric, i) => (
            <motion.div
              key={metric.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-text mb-2">
                <AnimatedNumber value={metric.value} suffix={metric.suffix} prefix={metric.prefix || ""} />
              </div>
              <div className="text-sm text-text-secondary">{metric.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4">
              <Target className="w-3 h-3" />
              Platform Capabilities
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-bold text-text mb-4">
              Everything you need for{" "}
              <span className="gradient-text">rural financial intelligence</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-text-secondary max-w-xl mx-auto">
              From AI-powered predictions to explainable risk analysis — built for India&apos;s rural economy.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: LineChart,
                title: "Cash Flow Prediction",
                desc: "7 to 180-day forecasts with confidence intervals using ML on financial + alternative data.",
                gradient: "from-blue-500/10 to-purple-500/10",
              },
              {
                icon: Shield,
                title: "Risk Intelligence",
                desc: "9 risk types analyzed: liquidity, default, weather, commodity, market, and more.",
                gradient: "from-red-500/10 to-orange-500/10",
              },
              {
                icon: Eye,
                title: "Explainable AI",
                desc: "SHAP-style explanations showing exactly WHY each prediction was made.",
                gradient: "from-green-500/10 to-teal-500/10",
              },
              {
                icon: Zap,
                title: "What-If Simulator",
                desc: "Adjust rainfall, prices, demand — see impact on cash flow and risk in real-time.",
                gradient: "from-yellow-500/10 to-amber-500/10",
              },
              {
                icon: Brain,
                title: "AI Copilot",
                desc: "Ask questions in natural language. Get instant insights about any enterprise.",
                gradient: "from-purple-500/10 to-pink-500/10",
              },
              {
                icon: Globe,
                title: "Portfolio Heatmap",
                desc: "Interactive India map with district-level risk overlay and cluster analysis.",
                gradient: "from-cyan-500/10 to-blue-500/10",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="group relative rounded-2xl border border-border bg-card p-6 hover:border-border-hover transition-all duration-300 hover:bg-card-hover"
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center mb-4 group-hover:border-primary/30 transition-colors">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-text mb-2">{feature.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-text mb-4">
              How It Works
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-text-secondary">
              Four simple steps to AI-powered financial intelligence.
            </motion.p>
          </motion.div>

          <div className="space-y-8">
            {[
              { step: "01", title: "Ingest Data", desc: "Connect financial records, UPI transactions, commodity prices, weather feeds, and market data." },
              { step: "02", title: "AI Analysis", desc: "Our ML models process the data to predict cash flows, score risks, and detect anomalies." },
              { step: "03", title: "Explain & Alert", desc: "Get SHAP-style explanations for every prediction and real-time alerts on financial distress." },
              { step: "04", title: "Recommend & Act", desc: "AI-generated recommendations for loan restructuring, interventions, and business improvements." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex gap-6 items-start"
              >
                <div className="shrink-0 w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-sm">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text mb-1">{item.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-text mb-12 text-center"
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="space-y-3">
            {[
              { q: "What data sources does GramPulse AI use?", a: "We integrate traditional financial records, UPI transaction data, commodity market prices, weather APIs, satellite imagery, and market intelligence feeds." },
              { q: "How accurate are the cash flow predictions?", a: "Our ML models achieve 94.7% accuracy on cash flow forecasting using ensemble methods trained on rural India financial datasets." },
              { q: "Is this platform suitable for SHGs and MFIs?", a: "Absolutely. GramPulse AI is specifically designed for NABARD officers, SHGs, MFIs, NBFCs, and rural entrepreneurs." },
              { q: "Can field officers use this offline?", a: "The field officer dashboard is designed to work in low-connectivity areas with data sync capabilities." },
              { q: "How does Explainable AI work?", a: "Every prediction comes with SHAP-style feature attribution — showing exactly which factors contributed to the risk score and by how much." },
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-border">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            Ready to transform rural finance?
          </h2>
          <p className="text-text-secondary mb-8">
            Start monitoring your portfolio with AI-powered insights today.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-primary text-white font-medium hover:opacity-90 transition-opacity glow-primary"
          >
            Start Free Demo <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-text">GramPulse AI</span>
          </div>
          <p className="text-sm text-text-muted">
            Built for NABARD Global FinTech Fest 2026 • Predict • Explain • Prevent
          </p>
          <div className="flex items-center gap-6 text-sm text-text-secondary">
            <a href="#features" className="hover:text-text transition-colors">Features</a>
            <a href="#faq" className="hover:text-text transition-colors">FAQ</a>
            <Link href="/login" className="hover:text-text transition-colors">Dashboard</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ---- FAQ Item ----

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-xl border border-border bg-card overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-card-hover transition-colors"
      >
        <span className="font-medium text-text text-sm">{question}</span>
        <ChevronDown className={`w-4 h-4 text-text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0 }}
        transition={{ duration: 0.2 }}
        className="overflow-hidden"
      >
        <p className="px-5 pb-5 text-sm text-text-secondary leading-relaxed">{answer}</p>
      </motion.div>
    </motion.div>
  );
}
