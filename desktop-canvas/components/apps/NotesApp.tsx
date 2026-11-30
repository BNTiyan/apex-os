"use client";

import React, { useState, useEffect } from "react";
import { FileText, Sparkles, Save, Check, Copy } from "lucide-react";
import { RealFileNode } from "@/components/apps/FinderApp";

interface NotesAppProps {
  initialFile?: RealFileNode | null;
}

export const NotesApp: React.FC<NotesAppProps> = ({ initialFile }) => {
  const [title, setTitle] = useState(initialFile?.name || "Untitled_Document.md");
  const [relPath, setRelPath] = useState(initialFile?.relPath || "Documents/Untitled_Document.md");
  const [content, setContent] = useState(
    initialFile?.content ||
      "# APEX-OS AI & Quantum Research Notes\n\n- Zero-ambient authority capability tokens protect against prompt injection.\n- 32-qubit statevector simulator supports full universal quantum gate sets.\n- Post-Quantum ML-KEM-1024 encryption seals local file partitions on host disk."
  );
  const [aiGenerating, setAiGenerating] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (initialFile) {
      setTitle(initialFile.name);
      setRelPath(initialFile.relPath || `Documents/${initialFile.name}`);
      setContent(initialFile.content || "");
    }
  }, [initialFile]);

  const handleAiExpand = () => {
    setAiGenerating(true);
    setTimeout(() => {
      setContent(
        (prev) =>
          prev +
          "\n\n## Unified Memory Tensor Pipeline\n" +
          "On Apple Silicon M5 Pro with 48 GB unified memory, tensor page tables are mapped with zero copies between the host kernel and the APEX-OS MicroVM appliance."
      );
      setAiGenerating(false);
    }, 500);
  };

  const handleSave = async () => {
    try {
      const res = await fetch("/api/fs/write", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ relPath, content }),
      });
      const data = await res.json();
      if (data.success) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } catch (e) {
      console.error("Save error:", e);
    }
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
          <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
            ({relPath})
          </span>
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
            <span>{saved ? "Saved to Real Disk" : "Save"}</span>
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
