"use server";
export async function pingAction(input: string) {
  return { ok: true, echo: input, ts: Date.now() };
}
