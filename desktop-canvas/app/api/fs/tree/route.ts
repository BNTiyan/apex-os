import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const STORAGE_ROOT = path.resolve(process.cwd(), "../storage");

interface FileItem {
  id: string;
  name: string;
  type: "folder" | "file";
  size?: string;
  updatedAt: string;
  content?: string;
  children?: FileItem[];
  relPath: string;
}

async function scanDirectory(dir: string, baseId: string = "root"): Promise<FileItem[]> {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const items: FileItem[] = [];

    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const fullPath = path.join(dir, entry.name);
      const relPath = path.relative(STORAGE_ROOT, fullPath);
      const stats = await fs.stat(fullPath);

      if (entry.isDirectory()) {
        const children = await scanDirectory(fullPath, `${baseId}-${entry.name}`);
        items.push({
          id: `${baseId}-${entry.name}`,
          name: entry.name,
          type: "folder",
          updatedAt: stats.mtime.toISOString().split("T")[0],
          children,
          relPath,
        });
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        let content = "";
        if ([".xlsx", ".xls", ".docx", ".doc", ".pptx", ".ppt", ".pdf"].includes(ext)) {
          content = `[Universal Office Document: ${ext.replace(".", "").toUpperCase()}]`;
        } else if (ext === ".mlkem" || ext === ".sig") {
          content = "[Post-Quantum Sealed Cryptographic Object]";
        } else if (stats.size < 100 * 1024) {
          try {
            content = await fs.readFile(fullPath, "utf-8");
          } catch {
            content = "[Binary or Encrypted Content]";
          }
        } else {
          content = "[Large File Preview Truncated]";
        }

        const sizeKb = (stats.size / 1024).toFixed(1);
        items.push({
          id: `${baseId}-${entry.name}`,
          name: entry.name,
          type: "file",
          size: `${sizeKb} KB`,
          updatedAt: stats.mtime.toISOString().split("T")[0],
          content,
          relPath,
        });
      }
    }

    return items;
  } catch (e) {
    console.error("Scan directory error:", e);
    return [];
  }
}

export async function GET() {
  try {
    await fs.mkdir(STORAGE_ROOT, { recursive: true });
    const children = await scanDirectory(STORAGE_ROOT, "root");

    const rootTree: FileItem = {
      id: "root",
      name: "APEX Root (/) [Real Host SSD: /storage]",
      type: "folder",
      updatedAt: new Date().toISOString().split("T")[0],
      children,
      relPath: "",
    };

    return NextResponse.json({ success: true, data: rootTree, storagePath: STORAGE_ROOT });
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}
