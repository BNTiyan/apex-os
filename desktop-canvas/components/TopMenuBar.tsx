"use client";

import React, { useEffect, useState } from "react";
import { Cpu, ShieldCheck, Atom, Terminal, Activity, Layers, Lock } from "lucide-react";

interface TopMenuBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const TopMenuBar: React.FC<TopMenuBarProps> = ({ activeTab, setActiveTab }) => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour12: false }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const tabs = [
    { id: "intent", label: "Intent Canvas", icon: Layers },
    { id: "quantum", label: "Quantum Lab (QAL)", icon: Atom },
    { id: "security", label: "Zero-Trust Rings & PQC", icon: ShieldCheck },
    { id: "terminal", label: "Shell (apexsh)", icon: Terminal },
    { id: "telemetry", label: "MicroVM Hardware", icon: Activity },
  ];

  return (
    <header className="h-14 border-b border-white/[0.08] bg-[#070b12]/80 backdrop-blur-xl px-4 flex items-center justify-between z-50 sticky top-0">
      {/* Brand & Kernel Pill */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf] animate-pulse" />
          <span className="font-mono font-bold tracking-wider text-sm bg-gradient-to-r from-teal-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
            APEX-OS
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-950/60 text-teal-300 border border-teal-500/30">
          ARM64 MICRO-CORE
        </span>
        <div className="hidden lg:flex items-center space-x-1.5 text-xs text-slate-400 border-l border-white/10 pl-3">
          <Cpu className="w-3.5 h-3.5 text-teal-400" />
          <span>M5 Pro • 48 GB Unified RAM (307.2 GB/s)</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex items-center space-x-1 bg-black/40 p-1 rounded-lg border border-white/[0.06]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                isActive
                  ? "bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-[0_0_12px_rgba(20,184,166,0.25)]"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-teal-400" : "text-slate-500"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right Security & Time Badges */}
      <div className="flex items-center space-x-3 text-xs">
        <div className="hidden md:flex items-center space-x-1.5 px-2 py-1 rounded bg-indigo-950/40 border border-indigo-500/30 text-indigo-300 font-mono text-[11px]">
          <Lock className="w-3 h-3 text-indigo-400" />
          <span>ML-KEM / ML-DSA</span>
        </div>
        <div className="font-mono text-slate-300 bg-white/[0.04] px-2.5 py-1 rounded border border-white/[0.06]">
          {time || "00:00:00"}
        </div>
      </div>
    </header>
  );
};
