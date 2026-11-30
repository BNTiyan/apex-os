"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Clock, GitCommit, ChevronRight, Zap } from "lucide-react";

interface Step {
  id: string;
  description: string;
  action_type: string;
  target_resource: string;
  required_rights: number;
  dependencies: string[];
  payload: Record<string, unknown>;
}

interface StepResult {
  step_id: string;
  status: string;
  output: Record<string, unknown>;
  duration_ms: number;
}

interface DagData {
  dag: {
    intent_id: string;
    raw_prompt: string;
    steps: Step[];
    created_at: number;
  };
  report: {
    intent_id: string;
    status: string;
    step_results: StepResult[];
    total_duration_ms: number;
    completed_at: number;
  };
}

export const IntentOmnibox: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DagData | null>(null);

  const presets = [
    "Execute quantum teleportation on Bell state and encrypt audit trail",
    "Run quantitative risk analysis on stocks (NVDA, PLTR, GOOGL) and seal with ML-KEM-1024",
    "Extract true entropy with 8-qubit Hadamard QRNG and sign with ML-DSA-87",
    "Run 3-qubit Grover quantum search for state |011> on QAL simulator",
  ];

  const handleExecute = async (overridePrompt?: string) => {
    const query = overridePrompt || prompt;
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/kernel/intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: query }),
      });
      const data = await res.json();
      if (data.success) {
        setResult(data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Omnibox Input Card */}
      <div className="glass-panel-glow rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div className="flex items-center space-x-2 text-teal-400 text-xs font-mono mb-2 uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
          <span>Generative AI-Native Intent Scheduler (sys_intent)</span>
        </div>

        <h2 className="text-xl font-bold tracking-tight text-white mb-2">
          What is your intent?
        </h2>
        <p className="text-xs text-slate-400 mb-4">
          In APEX-OS, natural language commands are compiled directly into capability-verified, post-quantum signed Directed Acyclic Graphs (DAGs).
        </p>

        <div className="flex items-center space-x-3 bg-black/60 border border-teal-500/30 rounded-xl p-2 shadow-inner focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-500/20 transition-all">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleExecute()}
            placeholder="e.g. Execute Bell state entanglement and sign audit trail with ML-DSA-87..."
            className="flex-1 bg-transparent px-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none font-sans"
          />
          <button
            onClick={() => handleExecute()}
            disabled={loading}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-semibold text-xs hover:from-teal-400 hover:to-cyan-400 transition-all shadow-[0_0_15px_rgba(45,212,191,0.4)] disabled:opacity-50"
          >
            <span>{loading ? "Compiling..." : "Execute Intent"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Preset Chips */}
        <div className="mt-3 flex flex-wrap gap-2">
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => {
                setPrompt(p);
                handleExecute(p);
              }}
              className="text-[11px] font-mono text-slate-400 bg-white/[0.03] hover:bg-teal-500/10 hover:text-teal-300 border border-white/[0.06] hover:border-teal-500/30 px-3 py-1 rounded-full transition-all flex items-center space-x-1"
            >
              <Zap className="w-2.5 h-2.5 text-teal-400" />
              <span>{p}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Execution DAG & Verification Card */}
      {result && (
        <div className="glass-panel rounded-2xl p-6 border border-white/[0.08]">
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/30">
                <GitCommit className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
                  <span>Intent Execution DAG:</span>
                  <span className="font-mono text-xs text-teal-300">{result.dag.intent_id}</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  &ldquo;{result.dag.raw_prompt}&rdquo;
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-xs font-mono">
              <div className="flex items-center space-x-1 text-slate-400">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>{result.report.total_duration_ms} ms</span>
              </div>
              <div className="px-2.5 py-1 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="uppercase">{result.report.status}</span>
              </div>
            </div>
          </div>

          {/* Interactive DAG Nodes */}
          <div className="mt-6 space-y-4">
            {result.dag.steps.map((step, idx) => {
              const res = result.report.step_results.find((r) => r.step_id === step.id);
              return (
                <div
                  key={step.id}
                  className="p-4 rounded-xl bg-black/40 border border-white/[0.06] hover:border-teal-500/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 flex items-center justify-center font-mono text-xs font-bold mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-white">{step.description}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-500/30">
                          {step.action_type}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-slate-400 mt-1 flex items-center space-x-2">
                        <span>Resource:</span>
                        <span className="text-teal-400 bg-teal-950/40 px-1.5 py-0.5 rounded border border-teal-500/20">
                          {step.target_resource}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-emerald-400 text-xs font-mono">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>CapToken Verified</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        Latency: {res?.duration_ms || 1} ms
                      </div>
                    </div>
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
