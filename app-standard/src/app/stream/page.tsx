import { Suspense } from "react";
export const dynamic = "force-dynamic";

async function SlowChunk() {
  await new Promise((r) => setTimeout(r, 2000));
  return <p id="stream-done">stream-complete</p>;
}

export default function StreamPage() {
  return (
    <main>
      <p id="stream-shell">initial-shell</p>
      <Suspense fallback={<p>loading-shell</p>}>
        <SlowChunk />
      </Suspense>
    </main>
  );
}
