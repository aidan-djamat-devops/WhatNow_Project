import type { Idea } from "@/types/idea";

const TAG_COLORS: Record<string, string> = {
  project: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  build: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  content: "bg-amber-500/15 text-amber-300 border-amber-500/30",
};

function tagStyle(tag: string) {
  return (
    TAG_COLORS[tag.toLowerCase()] ??
    "bg-violet-500/15 text-violet-300 border-violet-500/30"
  );
}

interface IdeaCardProps {
  idea: Idea;
  onEdit?: (idea: Idea) => void;
  onDelete?: (id: string) => void;
  compact?: boolean;
}

export default function IdeaCard({ idea, onEdit, onDelete, compact }: IdeaCardProps) {
  if (compact) {
    return (
      <div className="flex items-start justify-between gap-4 rounded-xl border border-[#222] bg-[#141414] px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-white">{idea.title}</p>
          {idea.description && (
            <p className="mt-0.5 truncate text-sm text-[#888]">
              {idea.description}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tagStyle(idea.tag)}`}
          >
            {idea.tag}
          </span>
          {onEdit && (
            <button
              onClick={() => onEdit(idea)}
              aria-label="Edit idea"
              className="text-[#444] transition-colors hover:text-violet-400"
            >
              ✎
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(idea.id)}
              aria-label="Delete idea"
              className="text-[#444] transition-colors hover:text-red-400"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <span
        className={`rounded-full border px-4 py-1.5 text-sm font-semibold tracking-widest uppercase ${tagStyle(idea.tag)}`}
      >
        {idea.tag}
      </span>
      <h1 className="text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
        {idea.title}
      </h1>
      {idea.description && (
        <p className="max-w-lg text-lg text-[#888] sm:text-xl">
          {idea.description}
        </p>
      )}
    </div>
  );
}
