import { headers } from "next/headers";
import { randomUUID } from "node:crypto";

export const dynamic = "force-dynamic";

export default async function SSRPage() {
  const h = await headers();
  return (
    <main>
      <p>req={randomUUID()}</p>
      <p>ts={Date.now()}</p>
      <p>x-forwarded-host={h.get("x-forwarded-host") ?? ""}</p>
      <p>x-forwarded-proto={h.get("x-forwarded-proto") ?? ""}</p>
      <p>tag={process.env.NEXT_PUBLIC_TAG ?? ""}</p>
    </main>
  );
}
