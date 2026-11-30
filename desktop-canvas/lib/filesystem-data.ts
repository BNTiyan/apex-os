export interface FileNode {
  id: string;
  name: string;
  type: "folder" | "file";
  size?: string;
  updatedAt: string;
  content?: string;
  children?: FileNode[];
  icon?: string;
}

export const initialFileSystem: FileNode = {
  id: "root",
  name: "APEX Root (/) ",
  type: "folder",
  updatedAt: "2026-11-30",
  children: [
    {
      id: "docs",
      name: "Documents",
      type: "folder",
      updatedAt: "2026-11-30",
      children: [
        {
          id: "doc-1",
          name: "Quantum_Cryptography_Spec.md",
          type: "file",
          size: "14.2 KB",
          updatedAt: "2026-11-29",
          content: "# NIST Post-Quantum Cryptography Architecture\n\nStandards implemented:\n- FIPS 203: ML-KEM-1024 (Lattice-based Key Encapsulation)\n- FIPS 204: ML-DSA-87 (Digital Signature Algorithm)\n\nZero-ambient-authority capability tokens are required for all file and memory mutations.",
        },
        {
          id: "doc-2",
          name: "Operating_System_Manifesto.txt",
          type: "file",
          size: "4.8 KB",
          updatedAt: "2026-11-28",
          content: "APEX-OS is built for the AI and Quantum era.\n1. No root superuser. Direct ambient authority eliminated.\n2. 48 GB Unified Memory zero-copy tensor mappings.\n3. Native 32-qubit statevector simulator in the kernel.\n4. Fluid multi-window desktop with AI-native intent execution.",
        },
      ],
    },
    {
      id: "trading",
      name: "Trading & Investments",
      type: "folder",
      updatedAt: "2026-11-30",
      children: [
        {
          id: "trade-1",
          name: "Institutional_Portfolio_Ledger.json",
          type: "file",
          size: "28.5 KB",
          updatedAt: "2026-11-30",
          content: '{\n  "portfolio_name": "Apex Institutional Growth",\n  "total_value": 348500.00,\n  "holdings": [\n    { "symbol": "NVDA", "shares": 500, "basis": 138.20, "price": 150.49 },\n    { "symbol": "PLTR", "shares": 1000, "basis": 142.10, "price": 172.17 },\n    { "symbol": "GOOGL", "shares": 350, "basis": 240.00, "price": 274.96 }\n  ]\n}',
        },
        {
          id: "trade-2",
          name: "Options_90Day_Hedge_Strategy.md",
          type: "file",
          size: "12.1 KB",
          updatedAt: "2026-11-29",
          content: "# 90-Day Options Hedging Protocol\n\nDelta-neutral straddle overlays for volatility compression.\nContract expiration target: 90 - 180 days.\nMax risk tolerance per leg: 2.5% of total liquidity.",
        },
      ],
    },
    {
      id: "quantum",
      name: "Quantum Circuits",
      type: "folder",
      updatedAt: "2026-11-30",
      children: [
        {
          id: "q-1",
          name: "Bell_EPR_Entanglement.qasm",
          type: "file",
          size: "1.2 KB",
          updatedAt: "2026-11-30",
          content: "OPENQASM 3.0;\nqubit[2] q;\nbit[2] c;\nh q[0];\ncx q[0], q[1];\nc = measure q;\n// Entanglement Entropy: 1.0000 bits",
        },
        {
          id: "q-2",
          name: "Grover_3Qubit_Search.qasm",
          type: "file",
          size: "3.4 KB",
          updatedAt: "2026-11-29",
          content: "OPENQASM 3.0;\nqubit[3] q;\n// Equal superposition\nh q;\n// Oracle targeting |011>\nx q[0];\nccx q[0], q[1], q[2];\nx q[0];\n// Diffusion inversion about mean",
        },
      ],
    },
    {
      id: "vault",
      name: "Secure Vault (PQC)",
      type: "folder",
      updatedAt: "2026-11-30",
      children: [
        {
          id: "v-1",
          name: "Master_CapToken.cert",
          type: "file",
          size: "8.1 KB",
          updatedAt: "2026-11-30",
          content: "CAPTOKEN_V1:SUBJECT=apex_desktop:RESOURCE=*:RIGHTS=0x7F:RING=0:SIG_ML_DSA_87=4fa2...88c9",
        },
        {
          id: "v-2",
          name: "Encrypted_Backup.mlkem",
          type: "file",
          size: "128.0 KB",
          updatedAt: "2026-11-30",
          content: "[BINARY ENCRYPTED PAYLOAD SEALED WITH NIST ML-KEM-1024 LATTICE CIPHER]",
        },
      ],
    },
  ],
};
