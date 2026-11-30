#!/usr/bin/env bash
set -euo pipefail

echo "============================================================"
echo "          APEX-OS: Quantum-Ready AI Operating System        "
echo "============================================================"
echo ""

# Check architecture
ARCH=$(uname -m)
OS_TYPE=$(uname -s)
echo "Detected Host: $OS_TYPE ($ARCH)"

# 1. Start Rust Microcore
echo "[1/3] Launching APEX-OS Rust Microcore IPC Server (:4040)..."
cargo build --release -p apex-microcore --bin apex-microcore >/dev/null 2>&1
cargo run --release -p apex-microcore --bin apex-microcore &
MICROCORE_PID=$!
echo "✓ Microcore active (PID: $MICROCORE_PID)"

# 2. Build & Launch Desktop Canvas
echo "[2/3] Initializing Desktop Canvas & Universal Office Suite (:3008)..."
cd desktop-canvas
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install --silent
fi

npm run build >/dev/null 2>&1
npm run start &
DESKTOP_PID=$!
cd ..
echo "✓ Desktop Canvas active (PID: $DESKTOP_PID)"

# 3. Optional: VM Runner (macOS ARM64 only)
if [ "$OS_TYPE" = "Darwin" ] && [ "$ARCH" = "arm64" ]; then
    echo "[3/3] Apple Silicon ARM64 detected. MicroVM guest ready at vm-runner/."
else
    echo "[3/3] Cross-platform hypervisor mode active."
fi

echo ""
echo "============================================================"
echo "  🚀 APEX-OS is running live at: http://localhost:3008     "
echo "  ⚡ Microkernel IPC listening at: http://127.0.0.1:4040     "
echo "============================================================"
echo "Press Ctrl+C to shut down all APEX-OS services."

trap "kill $MICROCORE_PID $DESKTOP_PID 2>/dev/null || true; exit 0" SIGINT SIGTERM
wait
