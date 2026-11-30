import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const STORAGE_ROOT = path.resolve(process.cwd(), "../storage");

export async function POST(req: Request) {
  try {
    const { relPath } = await req.json();
    if (!relPath) {
      return NextResponse.json({ success: false, error: "Missing relPath" }, { status: 400 });
    }

    const safePath = path.resolve(STORAGE_ROOT, relPath.replace(/^(\.\.[\/\\])+/, ""));
    if (!safePath.startsWith(STORAGE_ROOT)) {
      return NextResponse.json({ success: false, error: "Access denied" }, { status: 403 });
    }

    await fs.mkdir(safePath, { recursive: true });

    return NextResponse.json({ success: true, data: { path: relPath } });
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}
