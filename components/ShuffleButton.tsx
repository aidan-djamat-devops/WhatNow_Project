"use client";

interface ShuffleButtonProps {
  onClick: () => void;
}

export default function ShuffleButton({ onClick }: ShuffleButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full max-w-xs rounded-2xl bg-violet-500 px-8 py-5 text-xl font-bold text-white shadow-lg shadow-violet-500/20 transition-all duration-150 hover:bg-violet-400 hover:shadow-violet-400/30 active:scale-95"
    >
      Shuffle ↻
    </button>
  );
}
