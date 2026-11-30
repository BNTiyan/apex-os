"use client";

import React, { useState, useEffect } from "react";
import { Cpu, ShieldCheck, Atom, Lock, Wifi, Volume2, Search, Sliders } from "lucide-react";

interface TopMenuBarProps {
  activeAppName: string;
  onOpenSettings: () => void;
  onOpenCopilot: () => void;
}

export const TopMenuBar: React.FC<TopMenuBarProps> = ({
  activeAppName,
  onOpenSettings,
  onOpenCopilot,
}) => {
  const [time, setTime] = useState("");
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) +
          " " +
          now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-7 bg-[#060a14]/85 backdrop-blur-xl border-b border-white/[0.08] px-3 flex items-center justify-between text-xs select-none z-50 fixed top-0 left-0 right-0 font-sans">
      {/* Left Menu Items */}
      <div className="flex items-center space-x-4">
        {/* APEX OS Logo Dropdown */}
        <div className="relative">
          <button
            onClick={() => setAppleMenuOpen(!appleMenuOpen)}
            className="flex items-center space-x-1.5 font-bold text-white hover:text-teal-300 transition-colors"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-teal-400 shadow-[0_0_8px_#2dd4bf] animate-pulse" />
            <span className="font-mono text-xs tracking-wider">APEX</span>
          </button>

          {appleMenuOpen && (
            <div
              onClick={() => setAppleMenuOpen(false)}
              className="absolute left-0 top-6 w-52 py-1.5 bg-[#0a0f1d]/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl text-slate-200 text-xs font-medium z-50 animate-fade-in"
            >
              <div className="px-3 py-1 font-semibold text-white border-b border-white/[0.08]">
                About APEX-OS
              </div>
              <div className="px-3 py-1 text-[11px] font-mono text-slate-400">
                Darwin ARM64 • M5 Pro (48 GB)
              </div>
              <div className="h-px bg-white/[0.06] my-1" />
              <button
                onClick={onOpenSettings}
                className="w-full text-left px-3 py-1.5 hover:bg-teal-500/20 hover:text-teal-300 text-slate-300"
              >
                System Settings...
              </button>
              <div className="h-px bg-white/[0.06] my-1" />
              <button
                onClick={() => window.location.reload()}
                className="w-full text-left px-3 py-1.5 hover:bg-rose-500/20 hover:text-rose-300 text-slate-300"
              >
                Restart MicroVM...
              </button>
            </div>
          )}
        </div>

        {/* Active Application Name */}
        <span className="font-bold text-white tracking-wide">{activeAppName}</span>

        {/* Standard OS Menus */}
        <div className="hidden sm:flex items-center space-x-3 text-slate-400 text-xs">
          <span className="hover:text-white cursor-pointer transition-colors">File</span>
          <span className="hover:text-white cursor-pointer transition-colors">Edit</span>
          <span className="hover:text-white cursor-pointer transition-colors">View</span>
          <span className="hover:text-white cursor-pointer transition-colors">Window</span>
          <span className="hover:text-white cursor-pointer transition-colors">Help</span>
        </div>
      </div>

      {/* Right Control Center Icons */}
      <div className="flex items-center space-x-3 text-slate-300 text-xs">
        <div className="hidden lg:flex items-center space-x-1 font-mono text-[11px] px-2 py-0.5 rounded bg-teal-950/60 text-teal-300 border border-teal-500/20">
          <Cpu className="w-3 h-3 text-teal-400" />
          <span>48 GB (307.2 GB/s)</span>
        </div>

        <div className="hidden md:flex items-center space-x-1 font-mono text-[11px] px-2 py-0.5 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-500/20">
          <Lock className="w-3 h-3 text-indigo-400" />
          <span>NIST PQC</span>
        </div>

        <button
          onClick={onOpenCopilot}
          className="p-1 rounded hover:bg-white/10 text-teal-400 transition-colors"
          title="Search / AI Copilot"
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        <Wifi className="w-3.5 h-3.5 text-slate-400" />
        <Volume2 className="w-3.5 h-3.5 text-slate-400" />

        <div className="font-mono text-slate-200 text-xs font-medium pl-1">
          {time}
        </div>
      </div>
    </header>
  );
};
