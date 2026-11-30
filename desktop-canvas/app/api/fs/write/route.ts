import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const STORAGE_ROOT = path.resolve(process.cwd(), "../storage");

export async function POST(req: Request) {
  try {
    const { relPath, content } = await req.json();
    if (!relPath) {
      return NextResponse.json({ success: false, error: "Missing relPath" }, { status: 400 });
    }

    const safePath = path.resolve(STORAGE_ROOT, relPath.replace(/^(\.\.[\/\\])+/, ""));
    if (!safePath.startsWith(STORAGE_ROOT)) {
      return NextResponse.json({ success: false, error: "Access denied" }, { status: 403 });
    }

    await fs.mkdir(path.dirname(safePath), { recursive: true });
    await fs.writeFile(safePath, content || "", "utf-8");

    const stats = await fs.stat(safePath);

    return NextResponse.json({
      success: true,
      data: {
        path: relPath,
        size: `${(stats.size / 1024).toFixed(1)} KB`,
        updatedAt: stats.mtime.toISOString().split("T")[0],
      },
    });
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}
