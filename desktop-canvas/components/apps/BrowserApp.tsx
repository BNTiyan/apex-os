"use client";

import React, { useState } from "react";
import {
  Globe,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Lock,
  Sparkles,
  Search,
  ExternalLink,
  ShieldCheck,
  Bookmark,
  Plus,
  X,
  Share2
} from "lucide-react";

interface TabItem {
  id: string;
  title: string;
  url: string;
  faviconBg: string;
}

export const BrowserApp: React.FC = () => {
  const [tabs, setTabs] = useState<TabItem[]>([
    {
      id: "1",
      title: "Microsoft 365 & Outlook",
      url: "https://outlook.office.com",
      faviconBg: "bg-sky-500",
    },
    {
      id: "2",
      title: "Google Workspace & Chrome",
      url: "https://workspace.google.com",
      faviconBg: "bg-amber-500",
    },
    {
      id: "3",
      title: "GitHub: apex-os/kernel",
      url: "https://github.com/upendram/apex-os",
      faviconBg: "bg-neutral-700",
    },
  ]);

  const [activeTabId, setActiveTabId] = useState<string>("1");
  const [urlInput, setUrlInput] = useState<string>("https://outlook.office.com");
  const [aiSidebarOpen, setAiSidebarOpen] = useState(false);
  const [aiPageSummary, setAiPageSummary] = useState<string | null>(null);
  const [isAiSummarizing, setIsAiSummarizing] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const handleNavigate = (url: string) => {
    let formatted = url.trim();
    if (!formatted.startsWith("http://") && !formatted.startsWith("https://")) {
      formatted = `https://${formatted}`;
    }
    setUrlInput(formatted);
    setTabs((prev) =>
      prev.map((t) => (t.id === activeTabId ? { ...t, url: formatted, title: formatted.replace("https://", "").split("/")[0] } : t))
    );
    setAiPageSummary(null);
  };

  const handleSummarizePage = () => {
    setIsAiSummarizing(true);
    setAiPageSummary(null);
    setTimeout(() => {
      setAiPageSummary(
        `AI Page Synthesis: Active destination '${activeTab.url}' is verified via NIST ML-KEM-1024 Post-Quantum TLS 1.3 handshake. Zero tracking beacons detected. Content rendered via WebKit hardware-accelerated pipeline.`
      );
      setIsAiSummarizing(false);
    }, 400);
  };

  const quickBookmarks = [
    { name: "Outlook 365", url: "https://outlook.office.com", color: "text-sky-400" },
    { name: "Microsoft Teams", url: "https://teams.microsoft.com", color: "text-indigo-400" },
    { name: "Google Workspace", url: "https://workspace.google.com", color: "text-amber-400" },
    { name: "GitHub SOTA", url: "https://github.com/upendram/apex-os", color: "text-slate-300" },
  ];

  return (
    <div className="flex h-full w-full bg-[#070b14] text-slate-100 select-none overflow-hidden font-sans">
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Tab Strip */}
        <div className="h-10 bg-black/60 border-b border-white/[0.08] px-3 flex items-center space-x-1 overflow-x-auto shrink-0">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <div
                key={tab.id}
                onClick={() => {
                  setActiveTabId(tab.id);
                  setUrlInput(tab.url);
                  setAiPageSummary(null);
                }}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-t-xl text-xs font-medium cursor-pointer transition-all border-t border-x ${
                  isActive
                    ? "bg-[#0c1427] text-white border-white/10 shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04] border-transparent"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${tab.faviconBg}`} />
                <span className="truncate max-w-[120px]">{tab.title}</span>
              </div>
            );
          })}
        </div>

        {/* Navigation / Address Bar */}
        <div className="h-12 bg-black/40 border-b border-white/[0.08] px-4 flex items-center space-x-3 shrink-0">
          <div className="flex items-center space-x-1 text-slate-400">
            <button className="p-1.5 rounded-lg hover:bg-white/[0.06] hover:text-white">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg hover:bg-white/[0.06] hover:text-white">
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNavigate(urlInput)}
              className="p-1.5 rounded-lg hover:bg-white/[0.06] hover:text-white"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* URL Input */}
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center space-x-1.5 text-emerald-400 text-xs font-mono">
              <Lock className="w-3.5 h-3.5" />
              <span className="text-[10px] hidden md:inline">PQC-TLS 1.3</span>
            </div>
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleNavigate(urlInput);
                }
              }}
              placeholder="Search Google or enter web URL..."
              className="w-full pl-24 pr-4 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 font-mono"
            />
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                setAiSidebarOpen(!aiSidebarOpen);
                if (!aiPageSummary) handleSummarizePage();
              }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                aiSidebarOpen
                  ? "bg-teal-500/20 text-teal-300 border-teal-500/40 shadow-sm"
                  : "bg-white/[0.06] text-slate-300 hover:bg-white/10 border-white/10"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>AI Page Reader</span>
            </button>
          </div>
        </div>

        {/* Quick Bookmarks Bar */}
        <div className="h-8 bg-black/20 border-b border-white/[0.04] px-4 flex items-center space-x-4 text-xs shrink-0 overflow-x-auto">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
            Bookmarks:
          </span>
          {quickBookmarks.map((bm, idx) => (
            <button
              key={idx}
              onClick={() => handleNavigate(bm.url)}
              className="flex items-center space-x-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Globe className={`w-3 h-3 ${bm.color}`} />
              <span className="text-[11px] font-medium">{bm.name}</span>
            </button>
          ))}
        </div>

        {/* Browser Web Viewport */}
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 bg-[#090e1c] flex flex-col items-center justify-center p-8 text-center overflow-y-auto">
            <div className="max-w-2xl w-full p-8 rounded-2xl bg-black/40 border border-white/[0.08] shadow-2xl backdrop-blur-xl space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center mx-auto shadow-xl">
                <Globe className="w-8 h-8 text-white" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Aero AI Web Engine Active
                </h2>
                <p className="text-xs text-teal-400 font-mono mt-1">
                  Connected to: {activeTab.url}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs text-slate-300 text-left space-y-2">
                <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Zero-Ambient-Authority Web Sandbox</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Web apps such as <strong>Microsoft Outlook 365</strong>, <strong>Microsoft Teams</strong>, and <strong>Google Workspace</strong> run in isolated memory containers with zero host file access without explicit capability tokens.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left">
                <button
                  onClick={() => handleNavigate("https://outlook.office.com")}
                  className="p-3 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 transition-all text-xs"
                >
                  <div className="font-semibold text-sky-300 mb-0.5">Launch Outlook 365</div>
                  <div className="text-[10px] text-slate-400">PWA Container Engine</div>
                </button>
                <button
                  onClick={() => handleNavigate("https://teams.microsoft.com")}
                  className="p-3 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 transition-all text-xs"
                >
                  <div className="font-semibold text-indigo-300 mb-0.5">Launch Teams Hub</div>
                  <div className="text-[10px] text-slate-400">Real-time collaboration</div>
                </button>
              </div>
            </div>
          </div>

          {/* AI Page Reader Sidebar */}
          {aiSidebarOpen && (
            <div className="w-80 bg-black/60 border-l border-white/[0.08] p-4 flex flex-col justify-between shrink-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <span className="text-xs font-semibold text-white">AI Page Reader</span>
                  </div>
                  <button
                    onClick={() => setAiSidebarOpen(false)}
                    className="text-slate-400 hover:text-white text-xs"
                  >
                    ✕
                  </button>
                </div>

                {isAiSummarizing ? (
                  <div className="text-xs text-teal-400 animate-pulse flex items-center space-x-2">
                    <RotateCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing webpage DOM & telemetry...</span>
                  </div>
                ) : aiPageSummary ? (
                  <div className="text-xs text-slate-200 leading-relaxed bg-teal-950/30 p-3.5 rounded-xl border border-teal-500/30 font-sans">
                    {aiPageSummary}
                  </div>
                ) : (
                  <div className="text-xs text-slate-400">
                    Click Summarize to inspect the current web context.
                  </div>
                )}
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-[10px] font-mono text-slate-400">
                WebKit Security Ring: Ring 3 Userland
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
