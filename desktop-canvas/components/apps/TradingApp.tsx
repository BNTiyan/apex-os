"use client";

import React, { useState } from "react";
import { TrendingUp, TrendingDown, DollarSign, Activity, Compass, ShieldAlert, Plus, Check } from "lucide-react";

export const TradingApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"investment" | "trade" | "options">("investment");

  const [holdings, setHoldings] = useState([
    { symbol: "NVDA", name: "NVIDIA Corp", shares: 500, buyPrice: 138.20, currentPrice: 150.49, type: "investment" },
    { symbol: "PLTR", name: "Palantir Technologies", shares: 1000, buyPrice: 142.10, currentPrice: 172.17, type: "investment" },
    { symbol: "GOOGL", name: "Alphabet Inc", shares: 350, buyPrice: 240.00, currentPrice: 274.96, type: "investment" },
    { symbol: "MSFT", name: "Microsoft Corp", shares: 200, buyPrice: 410.00, currentPrice: 428.50, type: "trade" },
    { symbol: "AAPL 250C", name: "Apple 90-Day Call", contracts: 10, buyPrice: 8.50, currentPrice: 12.40, type: "options" },
  ]);

  const [newSymbol, setNewSymbol] = useState("");
  const [newShares, setNewShares] = useState("");
  const [newBuyPrice, setNewBuyPrice] = useState("");

  const filteredHoldings = holdings.filter((h) => h.type === activeTab);

  const totalValue = holdings.reduce((acc, h) => {
    const qty = (h.shares || (h.contracts ? h.contracts * 100 : 0));
    return acc + qty * h.currentPrice;
  }, 0);

  const totalCost = holdings.reduce((acc, h) => {
    const qty = (h.shares || (h.contracts ? h.contracts * 100 : 0));
    return acc + qty * h.buyPrice;
  }, 0);

  const totalPnL = totalValue - totalCost;
  const totalPnLPct = (totalPnL / totalCost) * 100;

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSymbol || !newShares || !newBuyPrice) return;
    const price = parseFloat(newBuyPrice);
    setHoldings([
      ...holdings,
      {
        symbol: newSymbol.toUpperCase(),
        name: newSymbol.toUpperCase() + " Asset",
        shares: parseInt(newShares),
        buyPrice: price,
        currentPrice: price * 1.02,
        type: activeTab,
      },
    ]);
    setNewSymbol("");
    setNewShares("");
    setNewBuyPrice("");
  };

  return (
    <div className="flex flex-col h-full bg-[#070b14] text-slate-100 select-none overflow-y-auto p-4 space-y-4 font-sans">
      {/* Portfolio Header Bar */}
      <div className="p-4 rounded-xl bg-black/40 border border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-400">Total Portfolio Value</span>
          <div className="text-2xl font-bold text-white tracking-tight">
            ${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        <div className="flex items-center space-x-6 text-xs font-mono">
          <div>
            <span className="text-slate-400 text-[10px]">Total Profit / Loss</span>
            <div className={`font-semibold flex items-center space-x-1 ${totalPnL >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
              {totalPnL >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
              <span>+${totalPnL.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({totalPnLPct.toFixed(2)}%)</span>
            </div>
          </div>

          <div className="border-l border-white/10 pl-4">
            <span className="text-slate-400 text-[10px]">Market Sentiment</span>
            <div className="text-amber-400 font-bold flex items-center space-x-1">
              <Activity className="w-3.5 h-3.5" />
              <span>72 • Greed</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Dedicated Pages / Tabs */}
      <div className="flex items-center space-x-2 border-b border-white/[0.08] pb-2">
        <button
          onClick={() => setActiveTab("investment")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === "investment"
              ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Investment (Long-Term)
        </button>
        <button
          onClick={() => setActiveTab("trade")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === "trade"
              ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Trade (90-Day Swing)
        </button>
        <button
          onClick={() => setActiveTab("options")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === "options"
              ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Options (3 - 6 Months)
        </button>
      </div>

      {/* Holdings Table */}
      <div className="rounded-xl border border-white/[0.08] overflow-hidden bg-black/30">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/[0.03] text-slate-400 font-mono text-[11px] border-b border-white/[0.06]">
            <tr>
              <th className="p-3">Symbol / Asset</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Buy Price</th>
              <th className="p-3">Current Price</th>
              <th className="p-3">Market Value</th>
              <th className="p-3">P&L ($ / %)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {filteredHoldings.map((h, idx) => {
              const qty = h.shares || (h.contracts ? h.contracts * 100 : 0);
              const mktVal = qty * h.currentPrice;
              const pnl = mktVal - qty * h.buyPrice;
              const pnlPct = ((h.currentPrice - h.buyPrice) / h.buyPrice) * 100;
              return (
                <tr key={idx} className="hover:bg-white/[0.02]">
                  <td className="p-3">
                    <span className="font-bold text-teal-300 font-mono">{h.symbol}</span>
                    <span className="block text-[10px] text-slate-400">{h.name}</span>
                  </td>
                  <td className="p-3 font-mono">{qty}</td>
                  <td className="p-3 font-mono text-slate-300">${h.buyPrice.toFixed(2)}</td>
                  <td className="p-3 font-mono text-white font-semibold">${h.currentPrice.toFixed(2)}</td>
                  <td className="p-3 font-mono">${mktVal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
                  <td className={`p-3 font-mono font-semibold ${pnl >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                    {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)} ({pnlPct.toFixed(2)}%)
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Quick Add Asset Form */}
      <form onSubmit={handleAddStock} className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex items-center gap-3 text-xs">
        <span className="font-semibold text-white">Add Position:</span>
        <input
          type="text"
          value={newSymbol}
          onChange={(e) => setNewSymbol(e.target.value)}
          placeholder="Ticker (e.g. AMD)"
          className="bg-black/60 border border-white/10 rounded px-2.5 py-1 text-white placeholder-slate-500 w-32 focus:outline-none focus:border-teal-500"
        />
        <input
          type="number"
          value={newShares}
          onChange={(e) => setNewShares(e.target.value)}
          placeholder="Shares"
          className="bg-black/60 border border-white/10 rounded px-2.5 py-1 text-white placeholder-slate-500 w-24 focus:outline-none focus:border-teal-500"
        />
        <input
          type="number"
          step="0.01"
          value={newBuyPrice}
          onChange={(e) => setNewBuyPrice(e.target.value)}
          placeholder="Price ($)"
          className="bg-black/60 border border-white/10 rounded px-2.5 py-1 text-white placeholder-slate-500 w-28 focus:outline-none focus:border-teal-500"
        />
        <button
          type="submit"
          className="px-3 py-1 bg-teal-500 hover:bg-teal-400 text-black font-semibold rounded flex items-center space-x-1"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
};
