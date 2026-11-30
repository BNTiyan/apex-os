"use client";

import React, { useState, useEffect } from "react";
import { Atom, Play, Cpu, ShieldCheck, Activity, BarChart3, Check } from "lucide-react";

interface QuantumExecutionData {
  circuit: {
    num_qubits: number;
    metadata: {
      name: string;
      description: string;
    };
  };
  result: {
    num_qubits: number;
    shots: number;
    measurement_counts: Record<string, number>;
    probabilities: Record<string, number>;
    entanglement_entropy: number;
    execution_time_us: number;
  };
}

export const QuantumLab: React.FC = () => {
  const [algorithm, setAlgorithm] = useState("bell");
  const [shots, setShots] = useState(1024);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<QuantumExecutionData | null>(null);

  const algorithms = [
    { id: "bell", name: "Bell State |Phi+>", qubits: 2, desc: "Maximally entangled EPR pair (Superposition & Teleportation base)" },
    { id: "ghz", name: "GHZ Tripartite", qubits: 3, desc: "3-qubit maximally entangled Greenberger-Horne-Zeilinger state" },
    { id: "grover", name: "Grover Search", qubits: 3, desc: "Quadratic quantum speedup searching marked state |011>" },
    { id: "qft", name: "Quantum Fourier", qubits: 4, desc: "Discrete Fourier Transform over 2^n complex amplitudes" },
    { id: "qrng", name: "Quantum RNG", qubits: 8, desc: "True hardware entropy extraction via Hadamard basis measurement" },
  ];

  const runSimulation = async (algoId?: string) => {
    const selected = algoId || algorithm;
    setLoading(true);
    try {
      const res = await fetch("/api/kernel/quantum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          algorithm: selected,
          shots: Number(shots),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSimulation("bell");
  }, []);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel-glow rounded-2xl p-6 relative overflow-hidden">
        <div className="flex items-center space-x-2 text-cyan-400 text-xs font-mono mb-2 uppercase tracking-wider">
          <Atom className="w-4 h-4 animate-spin-slow" />
          <span>APEX-OS Quantum Abstraction Layer (QAL) & Simulator</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              32-Qubit Statevector Execution Unit
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Direct classical-quantum hybrid computing system calls (`sys_quantum_exec`) running on Apple Silicon ARM64 with NEON SIMD acceleration.
            </p>
          </div>
          <button
            onClick={() => runSimulation()}
            disabled={loading}
            className="flex items-center space-x-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-400 text-black font-semibold text-xs hover:from-cyan-400 hover:to-teal-300 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-black" />
            <span>{loading ? "Simulating..." : "Run Quantum Circuit"}</span>
          </button>
        </div>

        {/* Algorithm Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-6">
          {algorithms.map((algo) => {
            const isSelected = algorithm === algo.id;
            return (
              <div
                key={algo.id}
                onClick={() => {
                  setAlgorithm(algo.id);
                  runSimulation(algo.id);
                }}
                className={`p-3 rounded-xl cursor-pointer transition-all border ${
                  isSelected
                    ? "bg-cyan-950/40 border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                    : "bg-black/30 border-white/[0.06] hover:border-white/20 hover:bg-white/[0.02]"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-semibold ${isSelected ? "text-cyan-300" : "text-white"}`}>
                    {algo.name}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/[0.06] text-slate-300">
                    {algo.qubits}q
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">
                  {algo.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics & Histograms */}
      {data && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Key Quantum Metrics */}
          <div className="glass-panel rounded-2xl p-6 border border-white/[0.08] space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>Quantum Telemetry</span>
            </h3>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-between">
                <span className="text-slate-400">Circuit Name</span>
                <span className="text-cyan-300 font-semibold">{data.circuit.metadata.name}</span>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-between">
                <span className="text-slate-400">Hilbert Dimension (2^N)</span>
                <span className="text-white font-semibold">{1 << data.result.num_qubits} States</span>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-between">
                <span className="text-slate-400">Entanglement Entropy S(rho)</span>
                <span className="text-emerald-400 font-bold">{data.result.entanglement_entropy.toFixed(4)} bits</span>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-between">
                <span className="text-slate-400">Execution Latency</span>
                <span className="text-teal-300 font-semibold">{data.result.execution_time_us} µs</span>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-between">
                <span className="text-slate-400">Measurement Shots</span>
                <span className="text-white">{data.result.shots}</span>
              </div>
            </div>
          </div>

          {/* Measurement Histogram & Probabilities */}
          <div className="glass-panel rounded-2xl p-6 border border-white/[0.08] lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-teal-400" />
                <span>State Measurement Distribution |psi&gt;</span>
              </h3>
              <span className="text-xs font-mono text-slate-400">
                P(i) = |&alpha;_i|²
              </span>
            </div>

            <div className="space-y-3 mt-4">
              {Object.entries(data.result.measurement_counts).map(([state, count]) => {
                const pct = (count / data.result.shots) * 100;
                return (
                  <div key={state} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-cyan-300 font-bold">|{state}&gt;</span>
                      <span className="text-slate-400">
                        {count} shots ({pct.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-3 rounded-full bg-black/60 border border-white/[0.06] overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-teal-500 via-cyan-400 to-indigo-500 shadow-[0_0_10px_rgba(20,184,166,0.5)] transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
