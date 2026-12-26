import { NextResponse } from "next/server";
import proof from "../../../generated/build-proof.json";
export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json(proof);
}
