"use client";

import React, { useState } from "react";
import { TopMenuBar } from "@/components/desktop/TopMenuBar";
import { DesktopDock } from "@/components/desktop/DesktopDock";
import { DesktopIcons } from "@/components/desktop/DesktopIcons";
import { WindowManager, AppWindow } from "@/components/window/WindowManager";
import { CopilotModal } from "@/components/desktop/CopilotModal";

import { FinderApp, RealFileNode } from "@/components/apps/FinderApp";
import { TradingApp } from "@/components/apps/TradingApp";
import { NotesApp } from "@/components/apps/NotesApp";
import { DocumentViewerApp } from "@/components/apps/DocumentViewerApp";
import { AppStoreApp } from "@/components/apps/AppStoreApp";
import { MailApp } from "@/components/apps/MailApp";
import { TeamsApp } from "@/components/apps/TeamsApp";
import { BrowserApp } from "@/components/apps/BrowserApp";
import { QuantumLab } from "@/components/QuantumLab";
import { CapabilityRing } from "@/components/CapabilityRing";
import { ApexTerminal } from "@/components/ApexTerminal";
import { HardwareMonitor } from "@/components/HardwareMonitor";

import {
  Folder,
  TrendingUp,
  Atom,
  FileText,
  ShieldCheck,
  Terminal,
  Activity,
  FileSpreadsheet,
  ShoppingBag,
  Mail,
  MessageSquare,
  Globe
} from "lucide-react";

export default function Home() {
  const [activeWindowId, setActiveWindowId] = useState<string | null>("finder");
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [selectedNoteFile, setSelectedNoteFile] = useState<RealFileNode | null>(null);
  const [selectedDocPath, setSelectedDocPath] = useState<string>("Documents/Quantum_Financial_Ledger_2026.xlsx");

  const isOfficeDoc = (name: string) => {
    const ext = name.split(".").pop()?.toLowerCase() || "";
    return ["xlsx", "xls", "csv", "docx", "doc", "pptx", "ppt", "pdf"].includes(ext);
  };

  const initialWindows: AppWindow[] = [
    {
      id: "finder",
      title: "Files — Neural Finder",
      icon: Folder,
      component: (
        <FinderApp
          onOpenFile={(file) => {
            if (isOfficeDoc(file.name)) {
              openOfficeDoc(file.relPath);
            } else {
              setSelectedNoteFile(file);
              openApp("notes");
            }
          }}
        />
      ),
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 9,
      x: 60,
      y: 70,
      width: 720,
      height: 520,
    },
    {
      id: "office",
      title: "APEX Office — Universal Document Suite",
      icon: FileSpreadsheet,
      component: <DocumentViewerApp initialFilePath={selectedDocPath} />,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 12,
      x: 280,
      y: 50,
      width: 960,
      height: 590,
    },
    {
      id: "trading",
      title: "APEX Trading & Options Engine",
      icon: TrendingUp,
      component: <TradingApp />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 5,
      x: 180,
      y: 90,
      width: 860,
      height: 540,
    },
    {
      id: "quantum",
      title: "Quantum Studio (QAL 32-Qubit)",
      icon: Atom,
      component: (
        <div className="p-4 h-full overflow-y-auto">
          <QuantumLab />
        </div>
      ),
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 6,
      x: 220,
      y: 80,
      width: 880,
      height: 560,
    },
    {
      id: "notes",
      title: "Neural Notes & Document Editor",
      icon: FileText,
      component: <NotesApp initialFile={selectedNoteFile} />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 7,
      x: 250,
      y: 100,
      width: 740,
      height: 480,
    },
    {
      id: "security",
      title: "Post-Quantum Security & Rings",
      icon: ShieldCheck,
      component: (
        <div className="p-4 h-full overflow-y-auto">
          <CapabilityRing />
        </div>
      ),
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      x: 200,
      y: 90,
      width: 840,
      height: 520,
    },
    {
      id: "terminal",
      title: "APEX Shell (apexsh)",
      icon: Terminal,
      component: <ApexTerminal />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 9,
      x: 260,
      y: 110,
      width: 780,
      height: 500,
    },
    {
      id: "telemetry",
      title: "System Hardware & Memory",
      icon: Activity,
      component: (
        <div className="p-4 h-full overflow-y-auto">
          <HardwareMonitor />
        </div>
      ),
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 4,
      x: 280,
      y: 100,
      width: 820,
      height: 520,
    },
    {
      id: "store",
      title: "APEX App Hub & Store",
      icon: ShoppingBag,
      component: <AppStoreApp onLaunchApp={(appId) => openApp(appId)} />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      x: 180,
      y: 70,
      width: 920,
      height: 580,
    },
    {
      id: "mail",
      title: "Microsoft Outlook 365 — APEX Mail",
      icon: Mail,
      component: <MailApp />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      x: 200,
      y: 75,
      width: 940,
      height: 580,
    },
    {
      id: "teams",
      title: "Microsoft Teams & Workspace Hub",
      icon: MessageSquare,
      component: <TeamsApp />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      x: 220,
      y: 80,
      width: 900,
      height: 560,
    },
    {
      id: "browser",
      title: "Aero AI Web Browser (WebKit Engine)",
      icon: Globe,
      component: <BrowserApp />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      x: 160,
      y: 65,
      width: 960,
      height: 600,
    },
  ];

  const [windows, setWindows] = useState<AppWindow[]>(initialWindows);

  const getTopZIndex = () => {
    return Math.max(...windows.map((w) => w.zIndex), 10) + 1;
  };

  const focusWindow = (id: string) => {
    setActiveWindowId(id);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: getTopZIndex(), isMinimized: false } : w))
    );
  };

  const openOfficeDoc = (relPath: string) => {
    setSelectedDocPath(relPath);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === "office"
          ? {
              ...w,
              component: <DocumentViewerApp initialFilePath={relPath} />,
              isOpen: true,
              isMinimized: false,
              zIndex: getTopZIndex(),
            }
          : w
      )
    );
    setActiveWindowId("office");
  };

  const openApp = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id === id) {
          return {
            ...w,
            isOpen: true,
            isMinimized: false,
            zIndex: getTopZIndex(),
          };
        }
        return w;
      })
    );
    setActiveWindowId(id);
  };

  const closeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: false } : w))
    );
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const minimizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const maximizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  };

  const moveWindow = (id: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  };

  const activeWin = windows.find((w) => w.id === activeWindowId && w.isOpen && !w.isMinimized);
  const activeAppName = activeWin ? activeWin.title.split("—")[0].trim() : "APEX-OS";

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040711] select-none font-sans">
      {/* Dynamic Ambient Background Mesh */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/3 w-[650px] h-[650px] bg-teal-500/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 right-1/3 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-[120px]" />
      </div>

      {/* Top macOS-style Menu Bar */}
      <TopMenuBar
        activeAppName={activeAppName}
        onOpenSettings={() => openApp("telemetry")}
        onOpenCopilot={() => setCopilotOpen(true)}
      />

      {/* Desktop Workspace with Clickable Icons */}
      <DesktopIcons
        onOpenFolder={(folderId) => {
          openApp("finder");
        }}
        onOpenApp={(appId) => openApp(appId)}
      />

      {/* Multi-Window Manager */}
      <WindowManager
        windows={windows}
        activeWindowId={activeWindowId}
        onFocusWindow={focusWindow}
        onCloseWindow={closeWindow}
        onMinimizeWindow={minimizeWindow}
        onMaximizeWindow={maximizeWindow}
        onMoveWindow={moveWindow}
      />

      {/* macOS-style Bottom Dock */}
      <DesktopDock
        runningApps={windows.map((w) => ({ id: w.id, isOpen: w.isOpen }))}
        onOpenApp={(id) => openApp(id)}
        onOpenCopilot={() => setCopilotOpen(true)}
      />

      {/* Global AI Copilot Spotlight */}
      <CopilotModal isOpen={copilotOpen} onClose={() => setCopilotOpen(false)} />
    </div>
  );
}
