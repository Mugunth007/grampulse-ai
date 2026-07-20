"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Building2, LineChart, ShieldAlert, SlidersHorizontal,
  Brain, BarChart3, CloudRain, Map, FileText, Bell, Settings,
  Zap, ChevronLeft, Search, LogOut, Menu, X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/enterprises", label: "Enterprises", icon: Building2 },
  { href: "/dashboard/forecast", label: "Cash Flow Forecast", icon: LineChart },
  { href: "/dashboard/risk", label: "Risk Intelligence", icon: ShieldAlert },
  { href: "/dashboard/simulator", label: "What-If Simulator", icon: SlidersHorizontal },
  { href: "/dashboard/copilot", label: "AI Copilot", icon: Brain },
  { href: "/dashboard/market", label: "Market Intelligence", icon: BarChart3 },
  { href: "/dashboard/weather", label: "Weather Impact", icon: CloudRain },
  { href: "/dashboard/portfolio", label: "Portfolio Map", icon: Map },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
  { href: "/dashboard/alerts", label: "Alert Center", icon: Bell },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full z-50 bg-surface border-r border-border flex flex-col transition-all duration-200",
          collapsed ? "w-[68px]" : "w-[240px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border shrink-0">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-text text-sm">GramPulse AI</span>
            </Link>
          )}
          {collapsed && (
            <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center mx-auto">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center justify-center w-6 h-6 rounded bg-card border border-border hover:bg-card-hover transition-colors"
          >
            <ChevronLeft className={cn("w-3 h-3 text-text-muted transition-transform", collapsed && "rotate-180")} />
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-text-muted"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all relative group",
                  active
                    ? "text-primary bg-primary/8"
                    : "text-text-secondary hover:text-text hover:bg-card"
                )}
              >
                {active && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className={cn("w-4 h-4 shrink-0", active ? "text-primary" : "text-text-muted group-hover:text-text-secondary")} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="border-t border-border p-3">
          <Link
            href="/login"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-text-secondary hover:text-text hover:bg-card transition-all",
              collapsed && "justify-center"
            )}
          >
            <LogOut className="w-4 h-4 text-text-muted shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn("flex-1 transition-all duration-200", collapsed ? "lg:ml-[68px]" : "lg:ml-[240px]")}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-14 glass-strong border-b border-border flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden text-text-muted hover:text-text">
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card border border-border text-text-muted text-sm cursor-pointer hover:border-border-hover transition-colors">
              <Search className="w-3.5 h-3.5" />
              <span>Search enterprises...</span>
              <kbd className="ml-4 text-[10px] px-1.5 py-0.5 rounded bg-surface border border-border">⌘K</kbd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard/alerts" className="relative p-2 rounded-lg hover:bg-card transition-colors">
              <Bell className="w-4 h-4 text-text-muted" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger" />
            </Link>
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
