import { pingAction } from "./actions";
export const dynamic = "force-dynamic";
export default function ActionPage() {
  async function submit(fd: FormData) {
    "use server";
    await pingAction(String(fd.get("msg") ?? "ok"));
  }
  return (
    <form action={submit}>
      <input name="msg" defaultValue="hello" />
      <button type="submit">Send</button>
    </form>
  );
}
