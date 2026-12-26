import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const markerPath = () => path.join(process.env.PB_DATA_DIR || "/data", "marker.txt");

export async function GET() {
  try {
    const text = await readFile(markerPath(), "utf8");
    return new NextResponse(text, { status: 200 });
  } catch {
    return new NextResponse("missing", { status: 404 });
  }
}

export async function POST(req: Request) {
  const body = await req.text();
  await writeFile(markerPath(), body, "utf8");
  return NextResponse.json({ saved: true, bytes: body.length });
}
