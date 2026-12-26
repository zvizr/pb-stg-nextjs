import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
const sha = (v?: string) => (v ? createHash("sha256").update(v).digest("hex") : null);
export async function GET() {
  return NextResponse.json({
    runtimeSecretSha256: sha(process.env.RUNTIME_SECRET_PROBE),
    buildSecretSha256: sha(process.env.BUILD_SECRET_PROBE),
  });
}
