"use client";

import React from "react";
import {
  Folder,
  TrendingUp,
  Atom,
  ShieldCheck,
  Terminal,
  HardDrive,
  Trash2,
  FileSpreadsheet,
  Mail,
  MessageSquare,
  Globe,
  ShoppingBag
} from "lucide-react";

interface DesktopIconsProps {
  onOpenFolder: (folderId: string) => void;
  onOpenApp: (appId: string) => void;
}

export const DesktopIcons: React.FC<DesktopIconsProps> = ({ onOpenFolder, onOpenApp }) => {
  const icons = [
    { id: "root", name: "APEX Root", icon: HardDrive, color: "text-teal-400", action: () => onOpenFolder("root") },
    { id: "docs", name: "Documents", icon: Folder, color: "text-amber-400", action: () => onOpenFolder("docs") },
    { id: "office", name: "Office Suite", icon: FileSpreadsheet, color: "text-emerald-400", action: () => onOpenApp("office") },
    { id: "mail", name: "Outlook 365", icon: Mail, color: "text-sky-400", action: () => onOpenApp("mail") },
    { id: "teams", name: "Teams Hub", icon: MessageSquare, color: "text-indigo-400", action: () => onOpenApp("teams") },
    { id: "browser", name: "Aero Browser", icon: Globe, color: "text-teal-400", action: () => onOpenApp("browser") },
    { id: "store", name: "App Hub", icon: ShoppingBag, color: "text-purple-400", action: () => onOpenApp("store") },
    { id: "trading", name: "Trading Portfolio", icon: TrendingUp, color: "text-emerald-400", action: () => onOpenApp("trading") },
    { id: "quantum", name: "Quantum Studio", icon: Atom, color: "text-cyan-400", action: () => onOpenApp("quantum") },
    { id: "vault", name: "Secure Vault", icon: ShieldCheck, color: "text-indigo-400", action: () => onOpenFolder("vault") },
    { id: "terminal", name: "Terminal (apexsh)", icon: Terminal, color: "text-slate-300", action: () => onOpenApp("terminal") },
    { id: "trash", name: "Trash", icon: Trash2, color: "text-slate-400", action: () => onOpenFolder("root") },
  ];

  return (
    <div className="absolute top-12 left-4 flex flex-col space-y-4 z-10 select-none">
      {icons.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            onDoubleClick={item.action}
            className="group w-24 p-2 rounded-xl flex flex-col items-center text-center cursor-pointer hover:bg-white/[0.08] active:bg-teal-500/20 border border-transparent hover:border-white/10 transition-all"
          >
            <Icon className={`w-11 h-11 ${item.color} mb-1 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform`} />
            <span className="text-[11px] font-medium text-slate-200 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] leading-tight px-1 rounded group-hover:bg-teal-500/30">
              {item.name}
            </span>
          </div>
        );
      })}
    </div>
  );
};
