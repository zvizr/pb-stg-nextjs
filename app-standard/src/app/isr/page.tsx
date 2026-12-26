import { randomUUID } from "node:crypto";

export const revalidate = 3600;

export default function ISRPage() {
  return <main>ISR_TOKEN={randomUUID()}</main>;
}
