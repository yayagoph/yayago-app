import type { Metadata } from "next";
import { ThreadList } from "./ThreadList";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <main className="px-5 pt-6">
      <h1 className="mb-4 text-2xl font-extrabold">Messages</h1>
      <ThreadList />
    </main>
  );
}
