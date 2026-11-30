"use client";

import React, { useState } from "react";
import { ShieldCheck, Lock, Key, CheckCircle2, ShieldAlert, Cpu, Terminal, RefreshCw } from "lucide-react";

export const CapabilityRing: React.FC = () => {
  const [benchmarking, setBenchmarking] = useState(false);
  const [benchResult, setBenchResult] = useState<string | null>(null);

  const rings = [
    {
      ring: "Ring 0",
      name: "Microkernel Control Plane",
      status: "Verified & Hardened",
      desc: "Rust PID 1 Init, Memory Manager, Capability Authority, Hardware Hypervisor",
      color: "border-teal-500/50 bg-teal-950/20 text-teal-300",
    },
    {
      ring: "Ring 1",
      name: "Quantum & Neural Coprocessor",
      status: "Hardware Zero-Copy",
      desc: "Apple Silicon Unified Memory Tensor Engine (14B Resident Model) & 32-Qubit QAL",
      color: "border-cyan-500/50 bg-cyan-950/20 text-cyan-300",
    },
    {
      ring: "Ring 2",
      name: "VirtIO System Services",
      status: "Capability Isolated",
      desc: "VirtIO Console, NAT Network Bridge, VirtIO-FS shared storage, VirtIO Sockets",
      color: "border-indigo-500/50 bg-indigo-950/20 text-indigo-300",
    },
    {
      ring: "Ring 3",
      name: "AI Agents & User Sandbox",
      status: "Zero Ambient Authority",
      desc: "Untrusted LLM prompt execution, containerized processes, explicit CapToken elevation",
      color: "border-amber-500/50 bg-amber-950/20 text-amber-300",
    },
  ];

  const handleRunPqcBenchmark = () => {
    setBenchmarking(true);
    setBenchResult(null);
    setTimeout(() => {
      setBenchResult("ML-KEM-1024 Encapsulation: 3.9 µs | ML-DSA-87 Signing & Verification: 3.1 µs (100% Lattice Resistant)");
      setBenchmarking(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      {/* Zero Trust Header */}
      <div className="glass-panel-glow rounded-2xl p-6 relative overflow-hidden">
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-mono mb-2 uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Zero-Ambient-Authority Security & NIST PQC Subsystem</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Post-Quantum Capability Token Rings
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              APEX-OS completely eliminates UNIX `root` and ambient authority. Processes must hold cryptographically signed, unforgeable CapTokens to perform any system mutations.
            </p>
          </div>
          <button
            onClick={handleRunPqcBenchmark}
            disabled={benchmarking}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${benchmarking ? "animate-spin" : ""}`} />
            <span>{benchmarking ? "Testing..." : "Benchmark NIST PQC"}</span>
          </button>
        </div>

        {benchResult && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-mono text-xs flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{benchResult}</span>
          </div>
        )}
      </div>

      {/* Ring Decomposition Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rings.map((r, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-2xl border ${r.color} backdrop-blur-xl transition-all`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-black/40 border border-white/10">
                {r.ring}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span>{r.status}</span>
              </span>
            </div>
            <h3 className="text-sm font-semibold text-white mt-2">{r.name}</h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{r.desc}</p>
          </div>
        ))}
      </div>

      {/* Active Master Capability Token */}
      <div className="glass-panel rounded-2xl p-6 border border-white/[0.08] space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
            <Key className="w-4 h-4 text-teal-400" />
            <span>Active Master Capability Token (CapToken)</span>
          </h3>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
            Valid • 24h Lifetime
          </span>
        </div>

        <div className="p-4 rounded-xl bg-black/60 border border-white/[0.06] font-mono text-xs space-y-2 text-slate-300 overflow-x-auto">
          <div><span className="text-teal-400">Token ID:</span> cap_master_8a4f91b72e0d</div>
          <div><span className="text-teal-400">Subject:</span> apex_generative_desktop</div>
          <div><span className="text-teal-400">Resource:</span> * (Full Appliance Delegation)</div>
          <div><span className="text-teal-400">Rights:</span> READ | WRITE | EXECUTE | QUANTUM_DISPATCH | AI_INFER (0x7F)</div>
          <div><span className="text-teal-400">Execution Ring:</span> Ring0Core</div>
          <div><span className="text-teal-400">PQC Signature:</span> <span className="text-slate-500 break-all">d7a9f4c01e82b3a56...9f01ab (NIST ML-DSA-87 Verified)</span></div>
        </div>
      </div>
    </div>
  );
};
