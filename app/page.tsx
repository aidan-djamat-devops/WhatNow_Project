"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import type { Idea } from "@/types/idea";
import { getIdeas } from "@/lib/storage";
import IdeaCard from "@/components/IdeaCard";
import ShuffleButton from "@/components/ShuffleButton";

function pickRandom(ideas: Idea[], current: Idea | null): Idea | null {
  if (ideas.length === 0) return null;
  if (ideas.length === 1) return ideas[0];
  const pool = ideas.filter((i) => i.id !== current?.id);
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function HomePage() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [current, setCurrent] = useState<Idea | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = getIdeas();
    setIdeas(stored);
    setCurrent(pickRandom(stored, null));
    setMounted(true);
  }, []);

  const shuffle = useCallback(() => {
    setCurrent((prev) => pickRandom(ideas, prev));
  }, [ideas]);

  if (!mounted) return null;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 px-6 py-16">
      {ideas.length === 0 ? (
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="text-6xl">💡</div>
          <h1 className="text-4xl font-black text-white">No ideas yet</h1>
          <p className="max-w-sm text-lg text-[#666]">
            Add some ideas to your vault and come back when you need
            inspiration.
          </p>
          <Link
            href="/add"
            className="rounded-xl bg-violet-500 px-6 py-3 font-bold text-white transition-colors hover:bg-violet-400"
          >
            Add your first idea →
          </Link>
        </div>
      ) : (
        <>
          {current && <IdeaCard idea={current} />}
          <ShuffleButton onClick={shuffle} />
          <p className="text-sm text-[#444]">
            {ideas.length} idea{ideas.length !== 1 ? "s" : ""} in your vault
          </p>
        </>
      )}

      <Link
        href="/add"
        className="fixed bottom-6 right-6 rounded-full border border-[#222] bg-[#141414] px-4 py-2 text-sm text-[#666] transition-colors hover:border-[#444] hover:text-[#aaa]"
      >
        Manage ideas
      </Link>
    </main>
  );
}
