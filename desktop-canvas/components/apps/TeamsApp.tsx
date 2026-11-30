"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Hash,
  Users,
  Video,
  Phone,
  Sparkles,
  Send,
  Paperclip,
  Smile,
  AtSign,
  Search,
  CheckCircle2,
  Calendar,
  Layers,
  ShieldCheck,
  Code2
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: string;
  avatarBg: string;
  avatarText: string;
  time: string;
  text: string;
  codeSnippet?: string;
  reactions?: { emoji: string; count: number }[];
}

export const TeamsApp: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState<string>("os-architecture");
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>({
    "os-architecture": [
      {
        id: "1",
        sender: "Chief Kernel Architect",
        avatarBg: "bg-teal-600",
        avatarText: "CK",
        time: "10:14 AM",
        text: "The Phase 3 VirtIO-FS shared memory mapping is verified! We have eliminated ambient POSIX authority entirely in favor of 0.04 µs CapTokens.",
        codeSnippet: `// Zero-Ambient Authority Ring 0 Check
pub fn validate_capability(token: &CapToken) -> Result<SecurityRing, CapError> {
    if token.verify_lattice_signature() && !token.is_expired() {
        Ok(token.target_ring)
    } else {
        Err(CapError::AmbientAuthorityDenied)
    }
}`,
        reactions: [{ emoji: "🔥", count: 4 }, { emoji: "🚀", count: 3 }],
      },
      {
        id: "2",
        sender: "Principal Systems Engineer",
        avatarBg: "bg-indigo-600",
        avatarText: "PS",
        time: "10:28 AM",
        text: "Confirmed. The ARM64 Linux MicroVM boots under 800 ms with our uncompressed Debian kernel and initramfs cpio archive.",
        reactions: [{ emoji: "⚡", count: 5 }],
      },
      {
        id: "3",
        sender: "Quantum Engineering Lead",
        avatarBg: "bg-cyan-600",
        avatarText: "QE",
        time: "10:45 AM",
        text: "Our 32-qubit statevector engine QAL simulator executed a 3-qubit Grover search with 99.98% fidelity. The Universal Office Suite is also now live on desktop canvas!",
        reactions: [{ emoji: "⚛️", count: 6 }, { emoji: "🎉", count: 4 }],
      },
    ],
    "quantum-research": [
      {
        id: "10",
        sender: "Quantum Algorithms Lead",
        avatarBg: "bg-purple-600",
        avatarText: "QA",
        time: "09:30 AM",
        text: "Evaluating Shor's algorithm polynomial time breakdown against classical 2048-bit RSA. All internal systems must enforce NIST FIPS 203 ML-KEM-1024.",
        reactions: [{ emoji: "🔒", count: 4 }],
      },
    ],
    "trading-desk": [
      {
        id: "20",
        sender: "Quantitative Risk Officer",
        avatarBg: "bg-emerald-600",
        avatarText: "QR",
        time: "08:15 AM",
        text: "Morning risk report: $50M notional fund has 100-day 99% VaR capped at $1,131,200. BTC-PERP and SPY hedge ratios are holding stable.",
        reactions: [{ emoji: "📈", count: 3 }],
      },
    ],
    "general": [
      {
        id: "30",
        sender: "APEX Operations",
        avatarBg: "bg-amber-600",
        avatarText: "AO",
        time: "Yesterday",
        text: "Welcome to the APEX-OS Teams Collaboration Hub. All communications are quantum-encrypted end-to-end.",
        reactions: [{ emoji: "👋", count: 8 }],
      },
    ],
  });

  const [inputMessage, setInputMessage] = useState("");
  const [aiMeetingInsight, setAiMeetingInsight] = useState<string | null>(null);
  const [isAiSummarizing, setIsAiSummarizing] = useState(false);

  const channels = [
    { id: "os-architecture", name: "os-architecture", unread: 0 },
    { id: "quantum-research", name: "quantum-research", unread: 2 },
    { id: "trading-desk", name: "trading-desk", unread: 0 },
    { id: "general", name: "general", unread: 0 },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    const newMsg: ChatMessage = {
      id: String(Date.now()),
      sender: "Upendra Reddy (Me)",
      avatarBg: "bg-teal-500",
      avatarText: "UR",
      time: "Just now",
      text: inputMessage.trim(),
    };
    setMessages((prev) => ({
      ...prev,
      [activeChannel]: [...(prev[activeChannel] || []), newMsg],
    }));
    setInputMessage("");
  };

  const handleSummarizeChannel = () => {
    setIsAiSummarizing(true);
    setAiMeetingInsight(null);
    setTimeout(() => {
      setAiMeetingInsight(
        `Channel #${activeChannel} AI Briefing: The team confirmed zero-ambient-authority CapToken validation (0.04 µs), true ARM64 guest boot (<800 ms), and QAL 32-qubit statevector simulations with 99.98% Bell state fidelity. All operational objectives for Phase 3 are 100% verified.`
      );
      setIsAiSummarizing(false);
    }, 400);
  };

  return (
    <div className="flex h-full w-full bg-[#070b14] text-slate-100 select-none overflow-hidden font-sans">
      {/* Teams Channels Sidebar */}
      <div className="w-60 bg-black/50 border-r border-white/[0.08] p-3 flex flex-col justify-between shrink-0">
        <div className="space-y-5">
          <div className="flex items-center space-x-2.5 px-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-sky-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
              TM
            </div>
            <div>
              <h3 className="text-xs font-bold text-white tracking-wide">APEX Teams</h3>
              <p className="text-[10px] text-teal-400 font-mono">Workspace Collaboration</p>
            </div>
          </div>

          {/* Channel list */}
          <div className="space-y-1">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-2 mb-1">
              Text Channels
            </div>
            {channels.map((chan) => (
              <button
                key={chan.id}
                onClick={() => {
                  setActiveChannel(chan.id);
                  setAiMeetingInsight(null);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  activeChannel === chan.id
                    ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <span className="flex items-center space-x-2 truncate">
                  <Hash className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="truncate">{chan.name}</span>
                </span>
                {chan.unread > 0 && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-500 text-white font-bold">
                    {chan.unread}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Active Voice / Video Rooms */}
          <div className="space-y-1 pt-2 border-t border-white/[0.06]">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-2 mb-1">
              Live Rooms
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center space-x-2">
                <Video className="w-3.5 h-3.5 text-emerald-400" />
                <span className="truncate">Engineering Standup</span>
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>
        </div>

        {/* User Status Bar */}
        <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06] flex items-center space-x-2.5">
          <div className="relative">
            <div className="w-7 h-7 rounded-full bg-teal-500 flex items-center justify-center text-black font-bold text-xs">
              UR
            </div>
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-black" />
          </div>
          <div className="truncate text-xs">
            <div className="font-semibold text-white truncate">Upendra Reddy</div>
            <div className="text-[10px] text-teal-400 font-mono truncate">Available (ARM64 M5)</div>
          </div>
        </div>
      </div>

      {/* Main Chat Stream */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Channel Header */}
        <div className="h-14 bg-black/40 border-b border-white/[0.08] px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2">
            <Hash className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-bold text-white tracking-wide">
              {activeChannel}
            </h3>
            <span className="text-[10px] font-mono text-slate-500 px-2 py-0.5 rounded bg-white/[0.05]">
              E2E Lattice Encrypted
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSummarizeChannel}
              disabled={isAiSummarizing}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 border border-indigo-500/40 text-xs font-semibold shadow-sm transition-all"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isAiSummarizing ? "animate-spin" : ""}`} />
              <span>AI Channel Summary</span>
            </button>

            <button className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-slate-300 text-xs">
              <Video className="w-4 h-4 text-emerald-400" />
            </button>
            <button className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-slate-300 text-xs">
              <Users className="w-4 h-4 text-sky-400" />
            </button>
          </div>
        </div>

        {/* AI Insight Pill */}
        {aiMeetingInsight && (
          <div className="bg-indigo-950/60 border-b border-indigo-500/30 px-6 py-2.5 text-xs text-indigo-200 flex items-center justify-between">
            <span className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{aiMeetingInsight}</span>
            </span>
            <button
              onClick={() => setAiMeetingInsight(null)}
              className="text-slate-400 hover:text-white text-xs ml-3"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {(messages[activeChannel] || []).map((msg) => (
            <div key={msg.id} className="flex items-start space-x-3.5 group">
              <div
                className={`w-9 h-9 rounded-xl ${msg.avatarBg} flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-md`}
              >
                {msg.avatarText}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-xs font-bold text-white">{msg.sender}</span>
                  <span className="text-[10px] font-mono text-slate-500">{msg.time}</span>
                </div>

                <div className="text-xs text-slate-200 leading-relaxed font-sans bg-white/[0.02] p-3 rounded-2xl border border-white/[0.04]">
                  {msg.text}

                  {msg.codeSnippet && (
                    <pre className="mt-2.5 p-3 rounded-xl bg-black/60 border border-white/[0.08] text-[11px] font-mono text-teal-300 overflow-x-auto leading-relaxed">
                      {msg.codeSnippet}
                    </pre>
                  )}
                </div>

                {/* Reactions */}
                {msg.reactions && (
                  <div className="flex items-center space-x-1.5 mt-2">
                    {msg.reactions.map((r, rIdx) => (
                      <span
                        key={rIdx}
                        className="px-2 py-0.5 rounded-full bg-white/[0.05] hover:bg-white/10 text-[10px] font-mono text-slate-300 border border-white/[0.08] cursor-pointer"
                      >
                        {r.emoji} {r.count}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSendMessage}
          className="p-4 bg-black/50 border-t border-white/[0.08] flex items-center space-x-3 shrink-0"
        >
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Message #${activeChannel} with resident Neural Coprocessor...`}
              className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-1.5 text-slate-400">
              <Smile className="w-4 h-4 hover:text-white cursor-pointer" />
              <Paperclip className="w-4 h-4 hover:text-white cursor-pointer" />
            </div>
          </div>

          <button
            type="submit"
            className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 text-white font-semibold text-xs hover:brightness-110 active:scale-95 transition-all shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
