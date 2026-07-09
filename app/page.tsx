"use client";

import { useState, FormEvent } from "react";

const PASSWORD = "m0de";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === PASSWORD) {
      setEntered(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!entered) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center bg-black text-white">
        <div className="flex flex-col items-center gap-8 text-center px-6">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-widest">
            ENTERM0DE
          </h1>
          <p className="max-w-sm text-sm text-zinc-400 tracking-wide">
            Site under construction. Placeholder content only.
          </p>
          <button
            onClick={() => setEntered(true)}
            className="rounded-full border border-white/30 px-8 py-3 text-sm font-medium tracking-widest transition-colors hover:bg-white hover:text-black"
          >
            ENTER
          </button>
          <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-zinc-500">
            <span className="h-px w-8 bg-zinc-700" />
            or enter password
            <span className="h-px w-8 bg-zinc-700" />
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3">
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="password"
              className="w-48 rounded-full border border-white/20 bg-transparent px-4 py-2 text-center text-sm tracking-widest text-white placeholder:text-zinc-600 focus:border-white/50 focus:outline-none"
            />
            {error && (
              <p className="text-xs text-red-400">Incorrect password</p>
            )}
            <button
              type="submit"
              className="text-xs tracking-widest text-zinc-400 hover:text-white"
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 text-black dark:bg-black dark:text-white">
      <header className="flex items-center justify-between px-6 py-6 sm:px-12">
        <span className="text-lg font-semibold tracking-widest">
          ENTERM0DE
        </span>
        <button
          onClick={() => setEntered(false)}
          className="text-sm text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          Exit
        </button>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
        <h2 className="text-3xl sm:text-5xl font-bold">Coming Soon</h2>
        <p className="max-w-md text-zinc-600 dark:text-zinc-400">
          This is placeholder content. Real sections — about, work, contact —
          go here.
        </p>
        <div className="mt-4 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {["About", "Work", "Contact"].map((label) => (
            <div
              key={label}
              className="rounded-lg border border-zinc-200 p-6 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
            >
              {label} placeholder
            </div>
          ))}
        </div>
      </main>

      <footer className="px-6 py-6 text-center text-xs text-zinc-400 dark:text-zinc-600">
        © 2026 Enterm0de
      </footer>
    </div>
  );
}
