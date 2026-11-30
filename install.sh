#!/usr/bin/env bash
# APEX-OS One-Line Quickstart Installer
# Usage: curl -fsSL https://raw.githubusercontent.com/BNTiyan/apex-os/main/install.sh | bash

set -euo pipefail

echo "============================================================"
echo "          Installing APEX-OS: Quantum-Ready System          "
echo "============================================================"

# Check requirements
command -v git >/dev/null 2>&1 || { echo "Git is required. Please install git."; exit 1; }
command -v cargo >/dev/null 2>&1 || { echo "Rust cargo is required. Please install from https://rustup.rs"; exit 1; }
command -v node >/dev/null 2>&1 || { echo "Node.js 18+ is required. Please install node."; exit 1; }

TARGET_DIR="${HOME}/apex-os"

if [ -d "$TARGET_DIR" ]; then
    echo "Found existing installation at $TARGET_DIR. Updating..."
    cd "$TARGET_DIR"
    git pull origin main
else
    echo "Cloning APEX-OS into $TARGET_DIR..."
    git clone https://github.com/BNTiyan/apex-os.git "$TARGET_DIR"
    cd "$TARGET_DIR"
fi

echo "Running automated launch sequence..."
./start.sh
