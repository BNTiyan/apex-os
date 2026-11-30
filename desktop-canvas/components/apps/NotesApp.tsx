"use client";

import React, { useState } from "react";
import { FileText, Sparkles, Save, Check, Copy } from "lucide-react";
import { FileNode } from "@/lib/filesystem-data";

interface NotesAppProps {
  initialFile?: FileNode | null;
}

export const NotesApp: React.FC<NotesAppProps> = ({ initialFile }) => {
  const [title, setTitle] = useState(initialFile?.name || "Untitled_Document.md");
  const [content, setContent] = useState(
    initialFile?.content ||
      "# APEX-OS AI & Quantum Research Notes\n\n- Zero-ambient authority capability tokens protect against prompt injection.\n- 32-qubit statevector simulator supports full universal quantum gate sets.\n- Post-Quantum ML-KEM-1024 encryption seals local file partitions."
  );
  const [aiGenerating, setAiGenerating] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleAiExpand = () => {
    setAiGenerating(true);
    setTimeout(() => {
      setContent(
        (prev) =>
          prev +
          "\n\n## Neural Memory Architecture\n" +
          "Unified memory on Apple M5 Pro allocates 14 GB of high-bandwidth SRAM for resident quantized neural models, achieving zero-latency intent inference."
      );
      setAiGenerating(false);
    }, 600);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0f1d] text-slate-100 select-none overflow-hidden font-sans">
      {/* Top Toolbar */}
      <div className="h-11 border-b border-white/[0.08] px-4 flex items-center justify-between bg-black/40">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-teal-400" />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-transparent font-medium text-xs text-white focus:outline-none border-b border-transparent focus:border-teal-500/50 px-1"
          />
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleAiExpand}
            disabled={aiGenerating}
            className="flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 border border-teal-500/30 text-xs font-medium transition-all"
          >
            <Sparkles className={`w-3.5 h-3.5 ${aiGenerating ? "animate-spin" : ""}`} />
            <span>{aiGenerating ? "Generating..." : "AI Complete"}</span>
          </button>

          <button
            onClick={handleSave}
            className="flex items-center space-x-1 px-3 py-1 rounded-lg bg-white/[0.06] hover:bg-white/10 text-white text-xs transition-all"
          >
            {saved ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Save className="w-3.5 h-3.5" />}
            <span>{saved ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex-1 p-4 flex">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start typing notes..."
          className="w-full h-full bg-transparent resize-none font-mono text-xs text-slate-200 leading-relaxed focus:outline-none p-2 selection:bg-teal-500/30"
        />
      </div>
    </div>
  );
};
