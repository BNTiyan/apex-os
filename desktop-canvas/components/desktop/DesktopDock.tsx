"use client";

import React from "react";
import {
  Folder,
  TrendingUp,
  Atom,
  FileText,
  ShieldCheck,
  Terminal,
  Activity,
  Sparkles,
  LucideIcon,
  FileSpreadsheet,
  ShoppingBag,
  Mail,
  MessageSquare,
  Globe
} from "lucide-react";

interface DockItem {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
  isOpen: boolean;
}

interface DesktopDockProps {
  runningApps: { id: string; isOpen: boolean }[];
  onOpenApp: (id: string) => void;
  onOpenCopilot: () => void;
}

export const DesktopDock: React.FC<DesktopDockProps> = ({
  runningApps,
  onOpenApp,
  onOpenCopilot,
}) => {
  const dockItems: DockItem[] = [
    { id: "finder", name: "Files (Finder)", icon: Folder, color: "text-amber-400 hover:text-amber-300", isOpen: false },
    { id: "office", name: "Universal Office Suite", icon: FileSpreadsheet, color: "text-emerald-400 hover:text-emerald-300", isOpen: false },
    { id: "mail", name: "Outlook 365 Mail", icon: Mail, color: "text-sky-400 hover:text-sky-300", isOpen: false },
    { id: "teams", name: "Microsoft Teams Hub", icon: MessageSquare, color: "text-indigo-400 hover:text-indigo-300", isOpen: false },
    { id: "browser", name: "Aero Web Browser", icon: Globe, color: "text-teal-400 hover:text-teal-300", isOpen: false },
    { id: "store", name: "APEX App Hub & Store", icon: ShoppingBag, color: "text-purple-400 hover:text-purple-300", isOpen: false },
    { id: "trading", name: "APEX Trading Terminal", icon: TrendingUp, color: "text-emerald-400 hover:text-emerald-300", isOpen: false },
    { id: "quantum", name: "Quantum Studio", icon: Atom, color: "text-cyan-400 hover:text-cyan-300", isOpen: false },
    { id: "terminal", name: "Terminal (apexsh)", icon: Terminal, color: "text-slate-300 hover:text-white", isOpen: false },
    { id: "telemetry", name: "Hardware & Memory", icon: Activity, color: "text-rose-400 hover:text-rose-300", isOpen: false },
  ];

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40">
      <div className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-[#080d1a]/80 backdrop-blur-2xl border border-white/[0.12] shadow-[0_15px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(45,212,191,0.15)]">
        {dockItems.map((item) => {
          const Icon = item.icon;
          const isRunning = runningApps.some((a) => a.id === item.id && a.isOpen);
          return (
            <button
              key={item.id}
              onClick={() => onOpenApp(item.id)}
              className="relative group p-2 rounded-xl hover:bg-white/[0.08] transition-all transform hover:-translate-y-2 hover:scale-110 active:scale-95 duration-200"
              title={item.name}
            >
              <Icon className={`w-8 h-8 ${item.color} drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]`} />
              
              {/* Running Indicator Dot */}
              {isRunning && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-teal-400 shadow-[0_0_6px_#2dd4bf]" />
              )}

              {/* Tooltip */}
              <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-black/80 border border-white/10 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                {item.name}
              </span>
            </button>
          );
        })}

        <div className="h-6 w-px bg-white/10 mx-1" />

        {/* Global AI Copilot Spotlight */}
        <button
          onClick={onOpenCopilot}
          className="relative group p-2 rounded-xl bg-gradient-to-r from-teal-500/20 to-indigo-500/20 border border-teal-500/30 hover:border-teal-400 transition-all transform hover:-translate-y-2 hover:scale-110 active:scale-95 duration-200"
          title="Resident AI Copilot"
        >
          <Sparkles className="w-8 h-8 text-teal-300 animate-spin-slow drop-shadow-[0_0_10px_rgba(45,212,191,0.5)]" />
          <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-black/80 border border-white/10 text-[10px] font-medium text-teal-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
            AI Copilot (sys_intent)
          </span>
        </button>
      </div>
    </div>
  );
};
