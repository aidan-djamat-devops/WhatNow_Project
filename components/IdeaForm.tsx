"use client";

import { useEffect, useState } from "react";
import type { Idea } from "@/types/idea";

const PRESET_TAGS = ["project", "build", "content"];

interface IdeaFormProps {
  onSave: (idea: Idea) => void;
  editing?: Idea | null;
  onCancelEdit?: () => void;
}

export default function IdeaForm({ onSave, editing, onCancelEdit }: IdeaFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("project");
  const [customTag, setCustomTag] = useState("");

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setDescription(editing.description ?? "");
      if (PRESET_TAGS.includes(editing.tag)) {
        setTag(editing.tag);
        setCustomTag("");
      } else {
        setTag("custom");
        setCustomTag(editing.tag);
      }
    } else {
      setTitle("");
      setDescription("");
      setTag("project");
      setCustomTag("");
    }
  }, [editing]);

  const activeTag = tag === "custom" ? customTag.trim() : tag;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !activeTag) return;
    onSave({
      id: editing?.id ?? crypto.randomUUID(),
      title: title.trim(),
      description: description.trim() || undefined,
      tag: activeTag,
      createdAt: editing?.createdAt ?? Date.now(),
    });
    setTitle("");
    setDescription("");
    setTag("project");
    setCustomTag("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-[#888]">
          Title <span className="text-red-400">*</span>
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What's the idea?"
          required
          className="rounded-xl border border-[#222] bg-[#141414] px-4 py-3 text-white placeholder-[#444] outline-none transition-colors focus:border-violet-500"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-[#888]">
          Description{" "}
          <span className="text-[#444] text-xs">(optional)</span>
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Any extra context..."
          rows={3}
          className="resize-none rounded-xl border border-[#222] bg-[#141414] px-4 py-3 text-white placeholder-[#444] outline-none transition-colors focus:border-violet-500"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-[#888]">Tag</label>
        <div className="flex flex-wrap gap-2">
          {PRESET_TAGS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium capitalize transition-colors ${
                tag === t
                  ? "border-violet-500 bg-violet-500/20 text-violet-300"
                  : "border-[#222] text-[#666] hover:border-[#444] hover:text-[#aaa]"
              }`}
            >
              {t}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setTag("custom")}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              tag === "custom"
                ? "border-violet-500 bg-violet-500/20 text-violet-300"
                : "border-[#222] text-[#666] hover:border-[#444] hover:text-[#aaa]"
            }`}
          >
            + Custom
          </button>
        </div>
        {tag === "custom" && (
          <input
            value={customTag}
            onChange={(e) => setCustomTag(e.target.value)}
            placeholder="Enter tag name..."
            required
            className="rounded-xl border border-[#222] bg-[#141414] px-4 py-3 text-white placeholder-[#444] outline-none transition-colors focus:border-violet-500"
          />
        )}
      </div>

      <div className="mt-2 flex gap-3">
        <button
          type="submit"
          disabled={!title.trim() || (tag === "custom" && !customTag.trim())}
          className="flex-1 rounded-xl bg-violet-500 px-6 py-3 font-bold text-white transition-all hover:bg-violet-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {editing ? "Update Idea" : "Save Idea"}
        </button>
        {editing && onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-xl border border-[#222] px-5 py-3 text-sm text-[#666] transition-colors hover:border-[#444] hover:text-[#aaa]"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
