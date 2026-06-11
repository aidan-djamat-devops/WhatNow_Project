import type { Idea } from "@/types/idea";

const KEY = "what-now:ideas";

export function getIdeas(): Idea[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function saveIdea(idea: Idea): void {
  const ideas = getIdeas();
  localStorage.setItem(KEY, JSON.stringify([...ideas, idea]));
}

export function updateIdea(updated: Idea): void {
  const ideas = getIdeas().map((i) => (i.id === updated.id ? updated : i));
  localStorage.setItem(KEY, JSON.stringify(ideas));
}

export function deleteIdea(id: string): void {
  const ideas = getIdeas().filter((i) => i.id !== id);
  localStorage.setItem(KEY, JSON.stringify(ideas));
}
