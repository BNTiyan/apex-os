"use client";

import React, { useState } from "react";
import { Folder, FileText, ChevronRight, HardDrive, Shield, Sparkles, Plus, ArrowLeft, ArrowRight, Search, FileCode, Lock } from "lucide-react";
import { FileNode, initialFileSystem } from "@/lib/filesystem-data";

interface FinderAppProps {
  onOpenFile?: (file: FileNode) => void;
}

export const FinderApp: React.FC<FinderAppProps> = ({ onOpenFile }) => {
  const [currentFolder, setCurrentFolder] = useState<FileNode>(initialFileSystem);
  const [pathHistory, setPathHistory] = useState<FileNode[]>([initialFileSystem]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [summarizing, setSummarizing] = useState(false);

  const navigateTo = (folder: FileNode) => {
    const newHistory = pathHistory.slice(0, historyIndex + 1);
    newHistory.push(folder);
    setPathHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCurrentFolder(folder);
    setSelectedFile(null);
    setAiSummary(null);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setCurrentFolder(pathHistory[newIndex]);
      setSelectedFile(null);
      setAiSummary(null);
    }
  };

  const goForward = () => {
    if (historyIndex < pathHistory.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setCurrentFolder(pathHistory[newIndex]);
      setSelectedFile(null);
      setAiSummary(null);
    }
  };

  const handleAiSummarize = (file: FileNode) => {
    setSummarizing(true);
    setAiSummary(null);
    setTimeout(() => {
      setSummarizing(false);
      if (file.name.endsWith(".json")) {
        setAiSummary("AI Neural Insight: Institutional portfolio tracking 3 primary tickers (NVDA, PLTR, GOOGL) with $348.5K valuation. All positions are currently positive with lowest cost basis in NVDA ($138.20).");
      } else if (file.name.endsWith(".qasm")) {
        setAiSummary("AI Neural Insight: Valid OpenQASM 3.0 circuit executing 2-qubit Hadamard and CNOT gates. Theoretical entanglement entropy verified at 1.0000 bits with zero classical leakage.");
      } else if (file.name.endsWith(".md") || file.name.endsWith(".txt")) {
        setAiSummary("AI Neural Insight: Verified systems document outlining zero-ambient-authority security policies and NIST ML-KEM/ML-DSA lattice compliance.");
      } else {
        setAiSummary("AI Neural Insight: Cryptographically sealed file with ML-KEM-1024 header. Quantum state verified.");
      }
    }, 600);
  };

  const items = currentFolder.children?.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="flex h-full bg-[#0a0f1d] text-slate-200 select-none overflow-hidden font-sans">
      {/* Left Sidebar */}
      <div className="w-56 bg-black/40 border-r border-white/[0.08] p-3 flex flex-col justify-between">
        <div className="space-y-4">
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-2 mb-2">
              Favorites
            </div>
            <div className="space-y-1">
              <button
                onClick={() => navigateTo(initialFileSystem)}
                className={`w-full flex items-center space-x-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  currentFolder.id === "root"
                    ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                    : "text-slate-300 hover:bg-white/[0.04]"
                }`}
              >
                <HardDrive className="w-3.5 h-3.5 text-teal-400" />
                <span>APEX Root (/)</span>
              </button>

              {initialFileSystem.children?.map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => navigateTo(folder)}
                  className={`w-full flex items-center space-x-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    currentFolder.id === folder.id
                      ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                      : "text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  {folder.id === "vault" ? (
                    <Lock className="w-3.5 h-3.5 text-indigo-400" />
                  ) : folder.id === "quantum" ? (
                    <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                  ) : (
                    <Folder className="w-3.5 h-3.5 text-amber-400" />
                  )}
                  <span className="truncate">{folder.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Security Storage Pill */}
        <div className="p-2.5 rounded-xl bg-teal-950/30 border border-teal-500/20 text-[11px] font-mono text-teal-300">
          <div className="flex items-center space-x-1.5 font-semibold mb-1">
            <Shield className="w-3.5 h-3.5 text-teal-400" />
            <span>Encrypted Volume</span>
          </div>
          <div className="text-[10px] text-slate-400">
            NIST ML-KEM-1024 Sealed
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Navigation Toolbar */}
        <div className="h-11 border-b border-white/[0.08] px-4 flex items-center justify-between bg-black/20">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <button
                onClick={goBack}
                disabled={historyIndex === 0}
                className="p-1 rounded hover:bg-white/[0.06] disabled:opacity-30"
              >
                <ArrowLeft className="w-4 h-4 text-slate-400" />
              </button>
              <button
                onClick={goForward}
                disabled={historyIndex >= pathHistory.length - 1}
                className="p-1 rounded hover:bg-white/[0.06] disabled:opacity-30"
              >
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Breadcrumb Path */}
            <div className="flex items-center space-x-1 text-xs text-slate-400 font-mono">
              <span>apex</span>
              <ChevronRight className="w-3 h-3 text-slate-600" />
              <span className="text-white font-medium">{currentFolder.name}</span>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative w-52">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files..."
              className="w-full bg-black/40 border border-white/[0.08] rounded-lg pl-8 pr-3 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50"
            />
          </div>
        </div>

        {/* File & Folder Grid */}
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 p-4 overflow-y-auto">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs">
                <Folder className="w-10 h-10 mb-2 opacity-40" />
                <span>This folder is empty</span>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {items.map((item) => {
                  const isFolder = item.type === "folder";
                  const isSelected = selectedFile?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        setSelectedFile(item);
                        setAiSummary(null);
                      }}
                      onDoubleClick={() => {
                        if (isFolder) {
                          navigateTo(item);
                        } else if (onOpenFile) {
                          onOpenFile(item);
                        }
                      }}
                      className={`p-3 rounded-xl cursor-pointer flex flex-col items-center text-center transition-all border ${
                        isSelected
                          ? "bg-teal-500/20 border-teal-500/50 text-white shadow-[0_0_12px_rgba(20,184,166,0.25)]"
                          : "bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.05] hover:border-white/10 text-slate-300"
                      }`}
                    >
                      {isFolder ? (
                        <Folder className="w-10 h-10 text-amber-400 mb-2 drop-shadow" />
                      ) : item.name.endsWith(".json") || item.name.endsWith(".qasm") ? (
                        <FileCode className="w-10 h-10 text-cyan-400 mb-2 drop-shadow" />
                      ) : (
                        <FileText className="w-10 h-10 text-teal-400 mb-2 drop-shadow" />
                      )}
                      <span className="text-xs font-medium line-clamp-2 break-all">
                        {item.name}
                      </span>
                      {item.size && (
                        <span className="text-[10px] font-mono text-slate-500 mt-1">
                          {item.size}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Inspection & AI Inspector Pane */}
          {selectedFile && (
            <div className="w-72 bg-black/50 border-l border-white/[0.08] p-4 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-4">
                <div className="text-center pb-3 border-b border-white/[0.08]">
                  {selectedFile.type === "folder" ? (
                    <Folder className="w-12 h-12 text-amber-400 mx-auto mb-2" />
                  ) : (
                    <FileText className="w-12 h-12 text-teal-400 mx-auto mb-2" />
                  )}
                  <h4 className="text-xs font-semibold text-white break-all">
                    {selectedFile.name}
                  </h4>
                  <p className="text-[10px] font-mono text-slate-500 mt-1">
                    {selectedFile.size ? `Size: ${selectedFile.size}` : "Folder"} • {selectedFile.updatedAt}
                  </p>
                </div>

                {/* File Preview Snippet */}
                {selectedFile.content && (
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase mb-1">
                      File Preview
                    </div>
                    <pre className="text-[11px] font-mono bg-black/60 p-2.5 rounded-lg border border-white/[0.06] text-slate-300 overflow-x-auto max-h-36 leading-relaxed">
                      {selectedFile.content}
                    </pre>
                  </div>
                )}

                {/* AI Neural Inspector */}
                <div>
                  <button
                    onClick={() => handleAiSummarize(selectedFile)}
                    disabled={summarizing}
                    className="w-full flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 border border-teal-500/40 text-xs font-medium transition-all"
                  >
                    <Sparkles className={`w-3.5 h-3.5 ${summarizing ? "animate-spin" : ""}`} />
                    <span>{summarizing ? "Analyzing Neural Tensors..." : "AI Summarize & Inspect"}</span>
                  </button>

                  {aiSummary && (
                    <div className="mt-2.5 p-3 rounded-lg bg-teal-950/40 border border-teal-500/30 text-[11px] text-teal-200 leading-relaxed font-sans animate-fade-in">
                      {aiSummary}
                    </div>
                  )}
                </div>
              </div>

              {selectedFile.type === "file" && onOpenFile && (
                <button
                  onClick={() => onOpenFile(selectedFile)}
                  className="w-full py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-semibold text-xs rounded-lg shadow mt-4 hover:brightness-110"
                >
                  Open in Neural Notes
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
