import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function POST() {
  revalidatePath("/isr");
  return NextResponse.json({ revalidated: true });
}
