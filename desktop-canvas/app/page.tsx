"use client";

import React, { useState } from "react";
import { TopMenuBar } from "@/components/TopMenuBar";
import { IntentOmnibox } from "@/components/IntentOmnibox";
import { QuantumLab } from "@/components/QuantumLab";
import { CapabilityRing } from "@/components/CapabilityRing";
import { ApexTerminal } from "@/components/ApexTerminal";
import { HardwareMonitor } from "@/components/HardwareMonitor";
import { Layers, Atom, ShieldCheck, Terminal, Activity } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("intent");

  return (
    <div className="flex-1 flex flex-col bg-[#050811] text-slate-100 min-h-screen">
      <TopMenuBar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Workspace Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {activeTab === "intent" && <IntentOmnibox />}
        {activeTab === "quantum" && <QuantumLab />}
        {activeTab === "security" && <CapabilityRing />}
        {activeTab === "terminal" && <ApexTerminal />}
        {activeTab === "telemetry" && <HardwareMonitor />}
      </main>

      {/* Bottom Floating System Pill */}
      <footer className="py-3 px-6 border-t border-white/[0.06] bg-black/40 backdrop-blur-md flex flex-wrap items-center justify-between text-xs font-mono text-slate-400">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-teal-400 inline-block shadow-[0_0_8px_#2dd4bf]" />
          <span>APEX-OS 2026.11-QUANTUM-INIT • Native Darwin ARM64 Hypervisor Appliance</span>
        </div>
        <div className="flex items-center space-x-4">
          <span>Zero Ambient Authority</span>
          <span>•</span>
          <span>FIPS 203 & 204 Standard</span>
          <span>•</span>
          <span>32-Qubit Statevector Sim</span>
        </div>
      </footer>
    </div>
  );
}
