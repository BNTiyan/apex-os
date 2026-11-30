"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  Download,
  CheckCircle2,
  Sparkles,
  Search,
  Layers,
  Cpu,
  Monitor,
  Globe,
  MessageSquare,
  Mail,
  Code,
  Palette,
  ExternalLink,
  ShieldCheck,
  RefreshCw
} from "lucide-react";

export interface AppItem {
  id: string;
  name: string;
  category: "Productivity" | "Developer" | "Creative" | "Quantum & AI" | "Communication";
  developer: string;
  description: string;
  iconBg: string;
  iconText: string;
  installed: boolean;
  runtimeType: "PWA Container" | "ARM64 Linux MicroVM" | "Mac Host Passthrough";
  downloadSize: string;
  rating: number;
}

interface AppStoreAppProps {
  onLaunchApp?: (appId: string) => void;
}

export const AppStoreApp: React.FC<AppStoreAppProps> = ({ onLaunchApp }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [installingIds, setInstallingIds] = useState<Record<string, number>>({});
  const [installedApps, setInstalledApps] = useState<string[]>([
    "mail",
    "teams",
    "browser",
    "office",
    "finder",
    "trading",
    "quantum",
  ]);

  const appsCatalog: AppItem[] = [
    {
      id: "mail",
      name: "Microsoft Outlook 365",
      category: "Productivity",
      developer: "Microsoft Corporation",
      description: "Enterprise email, calendar scheduling, and contact management with resident AI draft synthesis.",
      iconBg: "bg-sky-600",
      iconText: "OL",
      installed: true,
      runtimeType: "PWA Container",
      downloadSize: "Instant (Zero-Install Container)",
      rating: 4.8,
    },
    {
      id: "teams",
      name: "Microsoft Teams",
      category: "Communication",
      developer: "Microsoft Corporation",
      description: "Real-time team chat, channels, video meetings, and collaborative document sharing.",
      iconBg: "bg-indigo-600",
      iconText: "TM",
      installed: true,
      runtimeType: "PWA Container",
      downloadSize: "Instant (Zero-Install Container)",
      rating: 4.7,
    },
    {
      id: "browser",
      name: "Aero AI Web Browser",
      category: "Productivity",
      developer: "APEX System Core",
      description: "High-speed WebKit/Chromium engine with built-in ad shield, PQC TLS 1.3, and resident AI reader.",
      iconBg: "bg-teal-600",
      iconText: "AE",
      installed: true,
      runtimeType: "PWA Container",
      downloadSize: "Built-in Core Tool",
      rating: 5.0,
    },
    {
      id: "slack",
      name: "Slack Enterprise",
      category: "Communication",
      developer: "Salesforce Inc.",
      description: "Channel-based messaging platform connecting teams to the tools and services they need.",
      iconBg: "bg-emerald-600",
      iconText: "SL",
      installed: false,
      runtimeType: "PWA Container",
      downloadSize: "42 MB Container Cache",
      rating: 4.9,
    },
    {
      id: "notion",
      name: "Notion Workspace",
      category: "Productivity",
      developer: "Notion Labs",
      description: "Connected workspace for wiki, docs, and project management with automated database synchronization.",
      iconBg: "bg-neutral-800",
      iconText: "N",
      installed: false,
      runtimeType: "PWA Container",
      downloadSize: "28 MB Container Cache",
      rating: 4.9,
    },
    {
      id: "vscode",
      name: "Visual Studio Code (ARM64)",
      category: "Developer",
      developer: "Microsoft Corporation",
      description: "Code editor redefined and optimized for building modern web, cloud, and quantum applications.",
      iconBg: "bg-blue-600",
      iconText: "VS",
      installed: false,
      runtimeType: "ARM64 Linux MicroVM",
      downloadSize: "88 MB (Debian ARM64 Package)",
      rating: 5.0,
    },
    {
      id: "figma",
      name: "Figma Design Studio",
      category: "Creative",
      developer: "Figma Inc.",
      description: "Collaborative interface design tool running at 120 FPS via WebGL and Apple Metal acceleration.",
      iconBg: "bg-rose-600",
      iconText: "FG",
      installed: false,
      runtimeType: "PWA Container",
      downloadSize: "18 MB Container Cache",
      rating: 4.9,
    },
    {
      id: "zoom",
      name: "Zoom Workplace",
      category: "Communication",
      developer: "Zoom Video Communications",
      description: "Unified communications platform with HD video meetings, team chat, phone, and AI Companion.",
      iconBg: "bg-blue-500",
      iconText: "ZM",
      installed: false,
      runtimeType: "PWA Container",
      downloadSize: "34 MB Container Cache",
      rating: 4.6,
    },
    {
      id: "chrome",
      name: "Google Chrome",
      category: "Productivity",
      developer: "Google LLC",
      description: "Fast, secure web browser with seamless Google Account sync and enterprise extensions.",
      iconBg: "bg-amber-600",
      iconText: "GC",
      installed: false,
      runtimeType: "Mac Host Passthrough",
      downloadSize: "Host Passthrough (Native macOS)",
      rating: 4.8,
    },
    {
      id: "spotify",
      name: "Spotify Music & Podcasts",
      category: "Creative",
      developer: "Spotify AB",
      description: "Digital music and podcast service giving you access to millions of songs with low-latency DAC playback.",
      iconBg: "bg-emerald-500",
      iconText: "SP",
      installed: false,
      runtimeType: "PWA Container",
      downloadSize: "15 MB Container Cache",
      rating: 4.8,
    },
  ];

  const categories = ["All", "Productivity", "Communication", "Developer", "Creative"];

  const handleInstall = (appId: string) => {
    setInstallingIds((prev) => ({ ...prev, [appId]: 10 }));
    const interval = setInterval(() => {
      setInstallingIds((prev) => {
        const current = prev[appId] || 10;
        if (current >= 100) {
          clearInterval(interval);
          setInstalledApps((installed) => [...installed, appId]);
          const newMap = { ...prev };
          delete newMap[appId];
          return newMap;
        }
        return { ...prev, [appId]: current + 25 };
      });
    }, 250);
  };

  const filteredApps = appsCatalog.filter((app) => {
    const matchesCat = selectedCategory === "All" || app.category === selectedCategory;
    const matchesSearch =
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.developer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="flex h-full w-full bg-[#070b14] text-slate-100 select-none overflow-hidden font-sans">
      {/* Left Sidebar */}
      <div className="w-64 bg-black/50 border-r border-white/[0.08] p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="flex items-center space-x-2.5 px-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-500 flex items-center justify-center shadow-md">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white tracking-wide">APEX App Hub</h3>
              <p className="text-[10px] text-teal-400 font-mono">Multi-Runtime Ecosystem</p>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-1">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-2 mb-2">
              Categories
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Architecture Compatibility Infobox */}
          <div className="p-3.5 rounded-xl bg-gradient-to-br from-indigo-950/40 to-slate-900/60 border border-indigo-500/30 text-[11px] leading-relaxed space-y-2">
            <div className="flex items-center space-x-1.5 text-indigo-300 font-semibold text-xs">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>How Apps Run in APEX-OS</span>
            </div>
            <p className="text-slate-300 text-[10px]">
              APEX-OS uses a 3-tier runtime engine to run any app seamlessly:
            </p>
            <ul className="text-[10px] text-slate-400 space-y-1.5 list-disc pl-3">
              <li>
                <strong className="text-teal-300">PWA Container</strong>: Runs Outlook, Teams, Slack, Notion at 0% overhead via native web engine.
              </li>
              <li>
                <strong className="text-sky-300">ARM64 MicroVM</strong>: Runs Linux ARM64 packages (Debian/Flatpak) in the hypervisor.
              </li>
              <li>
                <strong className="text-amber-300">Host Passthrough</strong>: Bridges macOS native apps installed on your laptop.
              </li>
            </ul>
          </div>
        </div>

        <div className="text-[10px] font-mono text-slate-500 text-center border-t border-white/[0.06] pt-3">
          App Architecture: Universal ARM64
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Search & Filter Bar */}
        <div className="h-14 bg-black/40 border-b border-white/[0.08] px-6 flex items-center justify-between shrink-0">
          <div className="relative w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Outlook, Teams, VS Code, Figma..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
            />
          </div>

          <div className="flex items-center space-x-3 text-xs text-slate-400 font-mono">
            <span>Unified Memory: <strong className="text-teal-400">48 GB Active</strong></span>
            <span>MicroVM Boot: <strong className="text-indigo-400">&lt;800 ms</strong></span>
          </div>
        </div>

        {/* Apps Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-white tracking-tight">
              {selectedCategory} Applications ({filteredApps.length})
            </h2>
            <span className="text-xs text-slate-400 font-mono">
              Ready for immediate deployment
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredApps.map((app) => {
              const isInstalled = installedApps.includes(app.id);
              const installProgress = installingIds[app.id];
              const isInstalling = installProgress !== undefined;

              return (
                <div
                  key={app.id}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/15 hover:bg-white/[0.04] transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="flex items-start space-x-3.5">
                    <div
                      className={`w-12 h-12 rounded-2xl ${app.iconBg} flex items-center justify-center text-white font-bold text-sm shadow-lg shrink-0 group-hover:scale-105 transition-transform`}
                    >
                      {app.iconText}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-white truncate">
                          {app.name}
                        </h4>
                        <span className="text-[10px] font-mono text-amber-400">
                          ★ {app.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-[10px] text-teal-400 font-mono mb-1">
                        {app.developer}
                      </p>
                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                        {app.description}
                      </p>
                    </div>
                  </div>

                  {/* Runtime & Size Badge Strip */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.04] text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 border border-white/[0.05]">
                      {app.runtimeType}
                    </span>
                    <span className="text-slate-500">{app.downloadSize}</span>
                  </div>

                  {/* Action / Install Button */}
                  <div>
                    {isInstalling ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono text-teal-400">
                          <span>Mounting container...</span>
                          <span>{installProgress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-teal-500 to-indigo-500 transition-all duration-200"
                            style={{ width: `${installProgress}%` }}
                          />
                        </div>
                      </div>
                    ) : isInstalled ? (
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => onLaunchApp && onLaunchApp(app.id)}
                          className="flex-1 py-1.5 px-3 rounded-xl bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 border border-teal-500/40 text-xs font-semibold transition-all flex items-center justify-center space-x-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                          <span>Open Application</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleInstall(app.id)}
                        className="w-full py-1.5 px-3 rounded-xl bg-white/[0.08] hover:bg-teal-500 hover:text-black text-white border border-white/10 text-xs font-semibold transition-all flex items-center justify-center space-x-1.5 shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Get & Mount</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
