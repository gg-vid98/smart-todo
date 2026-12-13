import { DEFAULT_CATEGORIES } from "@smart-todo/shared";

// Phase 0 placeholder: proves the client can import from the shared workspace.
// It's a Server Component (no "use client"), so it renders on the server and ships zero JS.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Smart Todo</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        AI that plans your day and week across every part of life.
      </p>
      <ul className="flex flex-wrap gap-2" aria-label="Default categories">
        {DEFAULT_CATEGORIES.map((c) => (
          <li
            key={c.name}
            className="rounded-full px-3 py-1 text-sm text-white"
            style={{ backgroundColor: c.color }}
          >
            {c.name}
          </li>
        ))}
      </ul>
    </main>
  );
}
