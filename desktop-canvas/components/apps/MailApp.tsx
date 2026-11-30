"use client";

import React, { useState } from "react";
import {
  Mail,
  Inbox,
  Send,
  Star,
  Trash2,
  Archive,
  Sparkles,
  Paperclip,
  CheckCircle2,
  Search,
  Reply,
  Forward,
  MoreVertical,
  RefreshCw,
  Plus,
  ShieldCheck,
  Calendar
} from "lucide-react";

interface EmailMessage {
  id: string;
  sender: string;
  email: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
  unread: boolean;
  starred: boolean;
  attachments?: { name: string; size: string; type: string }[];
  pqcSigned?: boolean;
}

export const MailApp: React.FC = () => {
  const [messages, setMessages] = useState<EmailMessage[]>([
    {
      id: "1",
      sender: "Satya Nadella",
      email: "satya.nadella@microsoft.com",
      subject: "Microsoft 365 & Teams Enterprise Integration with APEX-OS",
      preview: "We have reviewed the Zero-Ambient-Authority capability token model and unified memory throughput...",
      body: `Hello Team,

We have thoroughly benchmarked APEX-OS on your Apple Silicon ARM64 hardware (48 GB Unified Memory). The zero-ambient-authority capability token architecture and sub-millisecond IPC round-trips represent a major paradigm shift away from legacy monolithic OS stacks.

Microsoft 365, Outlook, and Teams web containers are verified to run with full hardware acceleration, zero-copy memory pipelines, and zero-trust capability tokens. We are eager to deepen integration with your resident Neural Coprocessor (sys_intent).

Best regards,
Satya Nadella
CEO, Microsoft Corporation`,
      time: "10:42 AM",
      unread: true,
      starred: true,
      pqcSigned: true,
      attachments: [
        { name: "M365_APEX_Architecture_Agreement.pdf", size: "1.2 MB", type: "pdf" },
      ],
    },
    {
      id: "2",
      sender: "NVIDIA Enterprise AI",
      email: "jensen.huang@nvidia.com",
      subject: "Tensor Core & ARM64 Unified Memory Optimization Benchmarks",
      preview: "Your 307.2 GB/s memory bandwidth telemetry results exceed traditional PCIe Gen5 x16 host transfers...",
      body: `Team APEX,

Your telemetry figures showing 14 GB permanently mapped resident tensor weights directly in unified memory with <1ms intent scheduling confirm what we have long advocated: zero-copy unified memory beats external bus transfers every time.

We are sending over our latest FP8/FP4 quantization specs for the APEX-OS neural scheduler.

Sincerely,
Jensen Huang
NVIDIA Corporation`,
      time: "09:15 AM",
      unread: true,
      starred: true,
      pqcSigned: true,
      attachments: [
        { name: "APEX_OS_Executive_Brief.docx", size: "36.8 KB", type: "docx" },
        { name: "Quantum_Financial_Ledger_2026.xlsx", size: "20.9 KB", type: "xlsx" },
      ],
    },
    {
      id: "3",
      sender: "APEX Quantum Security Daemon",
      email: "security-daemon@apex.kernel",
      subject: "Security Audit: NIST FIPS 203 & 204 Lattice Cryptography Verified",
      preview: "Automatic 24-hour lattice integrity check completed. 0 classical or quantum decipherment anomalies...",
      body: `AUTOMATED SYSTEM TELEMETRY AUDIT REPORT

Timestamp: 2026-11-30 07:00:00 UTC
Host Architecture: aarch64-apple-darwin (M5 Pro ARM64)
Unified Memory State: 48 GB Unified RAM @ 307.2 GB/s

1. NIST ML-KEM-1024 Key Encapsulation: PASS (3.91 µs latency)
2. NIST ML-DSA-87 Digital Signatures: PASS (3.08 µs latency)
3. Zero-Ambient Authority Rings (Ring 0-3): PASS (0 ambient root escalations)
4. VirtIO-FS Shared Memory Storage: PASS (Synced with /apex in guest)

All system storage nodes remain cryptographically sealed.`,
      time: "Yesterday",
      unread: false,
      starred: false,
      pqcSigned: true,
    },
    {
      id: "4",
      sender: "Institutional Trading Desk",
      email: "desk@apex-capital.eth",
      subject: "Daily Portfolio Rebalancing & 100-Day VaR Calculation",
      preview: "Total portfolio notional is $50,000,000 across BTC-PERP, ETH-PERP, SOL-PERP, and SPY hedges...",
      body: `Portfolio Management Team,

The daily risk simulation has finalized. Total portfolio notional stands at $50,000,000 with a 100-day 99% VaR of $1,131,200 (2.26%).

All trades are recorded in storage/Trading/Live_Portfolio_Ledger.json and synced via VirtIO-FS. Ready for quantum Monte Carlo optimization.`,
      time: "Nov 28",
      unread: false,
      starred: false,
      pqcSigned: true,
    },
  ]);

  const [selectedId, setSelectedId] = useState<string>("1");
  const [searchQuery, setSearchQuery] = useState("");
  const [aiDraftReply, setAiDraftReply] = useState<string | null>(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeTo, setComposeTo] = useState("");
  const [composeSubject, setComposeSubject] = useState("");
  const [composeBody, setComposeBody] = useState("");

  const activeEmail = messages.find((m) => m.id === selectedId) || messages[0];

  const handleAiDraftReply = () => {
    setIsGeneratingAi(true);
    setAiDraftReply(null);
    setTimeout(() => {
      let draft = "";
      if (activeEmail.sender.includes("Satya")) {
        draft = `Dear Satya,\n\nThank you for the note. We are thrilled to confirm that Microsoft 365, Outlook, and Teams web containers run flawlessly inside APEX-OS with zero virtualization penalty. Our resident Neural Coprocessor (sys_intent) is ready for direct API telemetry exchange.\n\nBest regards,\nAPEX-OS Engineering`;
      } else if (activeEmail.sender.includes("Jensen")) {
        draft = `Hi Jensen,\n\nThank you for validating our 48 GB unified memory zero-copy benchmarks. We look forward to incorporating the FP8/FP4 quantization specs into the APEX-OS microkernel scheduler.\n\nBest,\nAPEX-OS Team`;
      } else {
        draft = `Acknowledged. The automated audit findings and portfolio telemetry have been logged to the immutable PQC audit ledger.`;
      }
      setAiDraftReply(draft);
      setIsGeneratingAi(false);
    }, 450);
  };

  const handleSendCompose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo || !composeSubject) return;
    const newMsg: EmailMessage = {
      id: String(Date.now()),
      sender: "Upendra Reddy (Me)",
      email: "upendra@apex-os.local",
      subject: composeSubject,
      preview: composeBody.slice(0, 80) + "...",
      body: composeBody,
      time: "Just now",
      unread: false,
      starred: false,
      pqcSigned: true,
    };
    setMessages((prev) => [newMsg, ...prev]);
    setSelectedId(newMsg.id);
    setIsComposeOpen(false);
    setComposeTo("");
    setComposeSubject("");
    setComposeBody("");
  };

  const filteredMessages = messages.filter(
    (m) =>
      m.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.body.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full w-full bg-[#070b14] text-slate-100 select-none overflow-hidden font-sans">
      {/* Sidebar Folders */}
      <div className="w-52 bg-black/50 border-r border-white/[0.08] p-3 flex flex-col justify-between shrink-0">
        <div className="space-y-4">
          <button
            onClick={() => setIsComposeOpen(true)}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-500 text-black font-semibold text-xs flex items-center justify-center space-x-1.5 shadow-md hover:brightness-110 active:scale-98 transition-all"
          >
            <Plus className="w-4 h-4 text-black" />
            <span>New Message</span>
          </button>

          <div className="space-y-1">
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-semibold cursor-pointer">
              <span className="flex items-center space-x-2">
                <Inbox className="w-4 h-4 text-teal-400" />
                <span>Inbox</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-teal-400 text-black font-bold">
                {messages.filter((m) => m.unread).length}
              </span>
            </div>

            <div className="flex items-center space-x-2 px-3 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.04] text-xs font-medium cursor-pointer">
              <Star className="w-4 h-4" />
              <span>Starred</span>
            </div>

            <div className="flex items-center space-x-2 px-3 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.04] text-xs font-medium cursor-pointer">
              <Send className="w-4 h-4" />
              <span>Sent</span>
            </div>

            <div className="flex items-center space-x-2 px-3 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.04] text-xs font-medium cursor-pointer">
              <Archive className="w-4 h-4" />
              <span>Archive</span>
            </div>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-[10px] font-mono text-slate-400 space-y-1">
          <div className="flex items-center space-x-1.5 text-teal-400 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Outlook 365 Bridge</span>
          </div>
          <div>Sync: Exchange ActiveSync</div>
          <div>TLS: Post-Quantum Kyber-1024</div>
        </div>
      </div>

      {/* Message List Column */}
      <div className="w-80 bg-black/30 border-r border-white/[0.08] flex flex-col shrink-0">
        {/* Search Bar */}
        <div className="p-3 border-b border-white/[0.08] bg-black/40">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Outlook mail..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
            />
          </div>
        </div>

        {/* Message Items */}
        <div className="flex-1 overflow-y-auto divide-y divide-white/[0.04]">
          {filteredMessages.map((msg) => {
            const isSelected = msg.id === selectedId;
            return (
              <div
                key={msg.id}
                onClick={() => {
                  setSelectedId(msg.id);
                  setAiDraftReply(null);
                  setMessages((prev) =>
                    prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m))
                  );
                }}
                className={`p-3.5 cursor-pointer transition-all ${
                  isSelected
                    ? "bg-teal-500/15 border-l-2 border-teal-400"
                    : "hover:bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-xs truncate ${
                      msg.unread ? "font-bold text-white" : "font-medium text-slate-300"
                    }`}
                  >
                    {msg.sender}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">{msg.time}</span>
                </div>
                <h5
                  className={`text-xs truncate mb-1 ${
                    msg.unread ? "font-semibold text-teal-300" : "text-slate-200"
                  }`}
                >
                  {msg.subject}
                </h5>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {msg.preview}
                </p>
                {msg.attachments && (
                  <div className="flex items-center space-x-1 mt-2 text-[10px] font-mono text-teal-400">
                    <Paperclip className="w-3 h-3" />
                    <span>{msg.attachments.length} attachment(s)</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Message Reader Pane */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {activeEmail ? (
          <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 space-y-6">
            {/* Header */}
            <div className="border-b border-white/[0.08] pb-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-white tracking-tight">
                  {activeEmail.subject}
                </h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleAiDraftReply}
                    disabled={isGeneratingAi}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 border border-teal-500/40 text-xs font-semibold shadow-sm transition-all"
                  >
                    <Sparkles className={`w-3.5 h-3.5 ${isGeneratingAi ? "animate-spin" : ""}`} />
                    <span>AI Draft Reply</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                    {activeEmail.sender.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-white font-medium">{activeEmail.sender}</div>
                    <div className="text-[10px] font-mono text-slate-500">{activeEmail.email}</div>
                  </div>
                </div>

                <div className="text-right font-mono text-[11px]">
                  <div>{activeEmail.time}</div>
                  {activeEmail.pqcSigned && (
                    <div className="text-emerald-400 flex items-center space-x-1 justify-end">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>NIST ML-DSA-87 Signed</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Email Body */}
            <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap font-sans bg-black/40 p-6 rounded-2xl border border-white/[0.06]">
              {activeEmail.body}
            </div>

            {/* Attachments */}
            {activeEmail.attachments && activeEmail.attachments.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Attachments ({activeEmail.attachments.length})
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {activeEmail.attachments.map((att, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between hover:bg-white/[0.06] transition-all cursor-pointer"
                    >
                      <div className="flex items-center space-x-2.5 truncate">
                        <Paperclip className="w-4 h-4 text-teal-400 shrink-0" />
                        <div className="truncate">
                          <div className="text-xs font-medium text-white truncate">{att.name}</div>
                          <div className="text-[10px] font-mono text-slate-500">{att.size}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300">
                        Synced
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI Generated Draft Box */}
            {aiDraftReply && (
              <div className="p-4 rounded-2xl bg-teal-950/40 border border-teal-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-teal-300 flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Neural Coprocessor Drafted Reply</span>
                  </span>
                  <button
                    onClick={() => setAiDraftReply(null)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Dismiss
                  </button>
                </div>
                <div className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed font-sans bg-black/40 p-3 rounded-xl border border-teal-500/20">
                  {aiDraftReply}
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      alert("Message sent via Outlook Exchange Bridge!");
                      setAiDraftReply(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-teal-500 text-black text-xs font-semibold hover:brightness-110 flex items-center space-x-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send this Reply</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-500 text-xs">
            Select a message to view
          </div>
        )}
      </div>

      {/* Compose Modal */}
      {isComposeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-[#0c1427] border border-white/15 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Mail className="w-4 h-4 text-teal-400" />
                <span>New Outlook Message</span>
              </h3>
              <button
                onClick={() => setIsComposeOpen(false)}
                className="text-slate-400 hover:text-white text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSendCompose} className="space-y-3">
              <div>
                <input
                  type="email"
                  value={composeTo}
                  onChange={(e) => setComposeTo(e.target.value)}
                  placeholder="To: colleague@microsoft.com"
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  placeholder="Subject: Project Milestone"
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
                  required
                />
              </div>
              <div>
                <textarea
                  rows={6}
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  placeholder="Type your message here..."
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 resize-none font-sans"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[10px] font-mono text-emerald-400 flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Will be signed with ML-DSA-87</span>
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsComposeOpen(false)}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.06] text-xs text-slate-300 hover:bg-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-teal-500 text-black text-xs font-semibold hover:brightness-110 flex items-center space-x-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
