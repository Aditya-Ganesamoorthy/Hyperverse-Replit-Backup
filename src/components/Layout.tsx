"use client";

import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  BarChart3,
  GraduationCap,
  Menu,
  X,
  AlertTriangle,
  Brain,
  Layers,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/mentor", label: "Mentor View", icon: Users },
  { href: "/creator", label: "Creator View", icon: BookOpen },
  { href: "/operator", label: "Operator View", icon: BarChart3 },
  { href: "/learners", label: "Learners", icon: GraduationCap },
  { href: "/modules", label: "Modules", icon: Layers },
  { href: "/cohorts", label: "Cohorts", icon: Brain },
];

const personaColors: Record<string, string> = {
  "/mentor": "text-blue-400 bg-blue-400/10 border-blue-400/30",
  "/creator": "text-purple-400 bg-purple-400/10 border-purple-400/30",
  "/operator": "text-orange-400 bg-orange-400/10 border-orange-400/30",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-60 bg-sidebar border-r border-sidebar-border flex flex-col transition-transform duration-200 lg:relative lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center gap-2 px-4 py-4 border-b border-sidebar-border">
          <AlertTriangle className="h-5 w-5 text-primary" />
          <span className="font-bold text-sm tracking-wide text-foreground">SensAI Intelligence</span>
        </div>

        <div className="px-3 py-2 mt-1">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2 px-1">Platform</p>
          {navItems.slice(0, 1).map(({ href, label, icon: Icon }) => {
            const active = location === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium mb-0.5 transition-colors ${active ? "bg-primary/15 text-primary" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground"}`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {label}
              </Link>
            );
          })}
        </div>

        <div className="px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2 px-1">Persona Views</p>
          {navItems.slice(1, 4).map(({ href, label, icon: Icon }) => {
            const active = location === href || location.startsWith(href + "/");
            const colorClass = personaColors[href] ?? "";
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium mb-0.5 transition-colors ${active ? `${colorClass} border` : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground"}`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {label}
              </Link>
            );
          })}
        </div>

        <div className="px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2 px-1">Data Explorer</p>
          {navItems.slice(4).map(({ href, label, icon: Icon }) => {
            const active = location === href || location.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium mb-0.5 transition-colors ${active ? "bg-primary/15 text-primary" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground"}`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {label}
              </Link>
            );
          })}
        </div>

        <div className="mt-auto p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">SA</span>
            </div>
            <div className="text-xs">
              <p className="font-medium text-foreground">SensAI Platform</p>
              <p className="text-muted-foreground">v1.0 — HyperVerge</p>
            </div>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-12 border-b border-border flex items-center px-4 gap-3 bg-card/50 backdrop-blur-sm flex-shrink-0">
          <button
            className="lg:hidden p-1 rounded hover:bg-accent"
            onClick={() => setMobileOpen(true)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <div className="flex items-center gap-2 ml-auto">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-muted-foreground">Live</span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
