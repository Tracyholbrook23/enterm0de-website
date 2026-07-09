"use client";

import { useState, FormEvent } from "react";
import LiquidChrome from "./components/LiquidChrome";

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
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black">
        <LiquidChrome />
        <div className="chrome-grain pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-black/10" />

        <div className="relative z-10 rounded-2xl p-[1.5px] shadow-2xl">
          <div className="metallic-ring pointer-events-none absolute inset-0 rounded-2xl" />
          <form
            onSubmit={handleSubmit}
            className="relative flex flex-col items-center gap-3 rounded-2xl bg-black/50 px-10 py-8 backdrop-blur-2xl"
          >
            <input
              type="password"
              autoFocus
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Enter Password"
              className="input-metallic-border w-64 rounded-full bg-white/5 px-5 py-3 text-center text-sm tracking-[0.2em] text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
            />
            {error && (
              <p className="text-xs tracking-wide text-red-300">
                Incorrect password
              </p>
            )}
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
