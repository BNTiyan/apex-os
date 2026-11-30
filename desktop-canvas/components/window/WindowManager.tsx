"use client";

import React, { useState, useRef, useEffect } from "react";
import { Minus, Square, X, LucideIcon } from "lucide-react";

export interface AppWindow {
  id: string;
  title: string;
  icon: LucideIcon;
  component: React.ReactNode;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface WindowManagerProps {
  windows: AppWindow[];
  activeWindowId: string | null;
  onFocusWindow: (id: string) => void;
  onCloseWindow: (id: string) => void;
  onMinimizeWindow: (id: string) => void;
  onMaximizeWindow: (id: string) => void;
  onMoveWindow: (id: string, x: number, y: number) => void;
}

export const WindowManager: React.FC<WindowManagerProps> = ({
  windows,
  activeWindowId,
  onFocusWindow,
  onCloseWindow,
  onMinimizeWindow,
  onMaximizeWindow,
  onMoveWindow,
}) => {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragOffset = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent, win: AppWindow) => {
    if (win.isMaximized) return;
    onFocusWindow(win.id);
    setDraggingId(win.id);
    dragOffset.current = {
      x: e.clientX - win.x,
      y: e.clientY - win.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingId) return;
      const newX = Math.max(10, Math.min(window.innerWidth - 300, e.clientX - dragOffset.current.x));
      const newY = Math.max(40, Math.min(window.innerHeight - 150, e.clientY - dragOffset.current.y));
      onMoveWindow(draggingId, newX, newY);
    };

    const handleMouseUp = () => {
      setDraggingId(null);
    };

    if (draggingId) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [draggingId, onMoveWindow]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {windows.map((win) => {
        if (!win.isOpen || win.isMinimized) return null;
        const Icon = win.icon;
        const isActive = activeWindowId === win.id;

        const style: React.CSSProperties = win.isMaximized
          ? {
              top: "3rem",
              left: "0.5rem",
              right: "0.5rem",
              bottom: "4.5rem",
              zIndex: win.zIndex,
            }
          : {
              top: `${win.y}px`,
              left: `${win.x}px`,
              width: `${win.width}px`,
              height: `${win.height}px`,
              zIndex: win.zIndex,
            };

        return (
          <div
            key={win.id}
            onMouseDown={() => onFocusWindow(win.id)}
            style={style}
            className={`absolute flex flex-col rounded-2xl overflow-hidden pointer-events-auto border transition-shadow duration-200 ${
              isActive
                ? "border-teal-500/40 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8),0_0_20px_rgba(45,212,191,0.2)]"
                : "border-white/[0.08] shadow-[0_15px_40px_-10px_rgba(0,0,0,0.6)]"
            } bg-[#070b14]/95 backdrop-blur-2xl`}
          >
            {/* Window Title Bar */}
            <div
              onMouseDown={(e) => handleMouseDown(e, win)}
              className="h-10 px-4 bg-black/60 border-b border-white/[0.08] flex items-center justify-between cursor-move select-none"
            >
              {/* Traffic Light Buttons */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseWindow(win.id);
                  }}
                  className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-400 border border-rose-600/50 flex items-center justify-center group"
                >
                  <X className="w-2 h-2 text-rose-950 opacity-0 group-hover:opacity-100" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMinimizeWindow(win.id);
                  }}
                  className="w-3 h-3 rounded-full bg-amber-500 hover:bg-amber-400 border border-amber-600/50 flex items-center justify-center group"
                >
                  <Minus className="w-2 h-2 text-amber-950 opacity-0 group-hover:opacity-100" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMaximizeWindow(win.id);
                  }}
                  className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-400 border border-emerald-600/50 flex items-center justify-center group"
                >
                  <Square className="w-1.5 h-1.5 text-emerald-950 opacity-0 group-hover:opacity-100" />
                </button>
              </div>

              {/* Title & Icon */}
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-200">
                <Icon className="w-3.5 h-3.5 text-teal-400" />
                <span>{win.title}</span>
              </div>

              {/* Spacer */}
              <div className="w-12" />
            </div>

            {/* Window Content */}
            <div className="flex-1 overflow-hidden relative">{win.component}</div>
          </div>
        );
      })}
    </div>
  );
};
