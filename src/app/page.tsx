import { ChatInterface } from "@/components/ChatInterface";

export default function Home() {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center px-4 py-10">
      <header className="mb-8 max-w-2xl text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Workshop chatbot
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Project 5 — Next.js + Anthropic. Follow{" "}
          <code className="rounded bg-zinc-200 px-1 text-xs dark:bg-zinc-800">README.md</code>{" "}
          after cloning; customize behavior with{" "}
          <code className="rounded bg-zinc-200 px-1 text-xs dark:bg-zinc-800">SYSTEM_PROMPT</code> in{" "}
          <code className="rounded bg-zinc-200 px-1 text-xs dark:bg-zinc-800">.env</code>.
        </p>
      </header>
      <ChatInterface />
    </div>
  );
}
