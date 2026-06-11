"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Idea } from "@/types/idea";
import { getIdeas, saveIdea, updateIdea, deleteIdea } from "@/lib/storage";
import IdeaForm from "@/components/IdeaForm";
import IdeaCard from "@/components/IdeaCard";

export default function AddPage() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [editing, setEditing] = useState<Idea | null>(null);
  const [mounted, setMounted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIdeas(getIdeas());
    setMounted(true);
  }, []);

  function handleSave(idea: Idea) {
    if (editing) {
      updateIdea(idea);
      setEditing(null);
    } else {
      saveIdea(idea);
    }
    setIdeas(getIdeas());
  }

  function handleEdit(idea: Idea) {
    setEditing(idea);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleDelete(id: string) {
    if (editing?.id === id) setEditing(null);
    deleteIdea(id);
    setIdeas(getIdeas());
  }

  if (!mounted) return null;

  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <div ref={formRef} className="mb-10 flex items-center justify-between">
        <h1 className="text-3xl font-black text-white">
          {editing ? "Edit Idea" : "Add Idea"}
        </h1>
        <Link
          href="/"
          className="rounded-xl border border-[#222] px-4 py-2 text-sm text-[#666] transition-colors hover:border-[#444] hover:text-[#aaa]"
        >
          ← What Now?
        </Link>
      </div>

      <IdeaForm
        onSave={handleSave}
        editing={editing}
        onCancelEdit={() => setEditing(null)}
      />

      {ideas.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#444]">
            Your ideas ({ideas.length})
          </h2>
          <div className="flex flex-col gap-3">
            {[...ideas]
              .sort((a, b) => b.createdAt - a.createdAt)
              .map((idea) => (
                <IdeaCard
                  key={idea.id}
                  idea={idea}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  compact
                />
              ))}
          </div>
        </section>
      )}

      {ideas.length === 0 && (
        <p className="mt-12 text-center text-[#444]">
          No ideas saved yet. Add one above!
        </p>
      )}
    </main>
  );
}
