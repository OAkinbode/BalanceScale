"use client"

import { cn } from "@/lib/utils"
import type { Word } from "@/lib/words-data"

interface WordCardProps {
  word: Word
  isSelected: boolean
  isPlaced: boolean
  flashState: 'good' | 'bad' | null
  onClick: () => void
}

export function WordCard({ word, isSelected, isPlaced, flashState, onClick }: WordCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={isPlaced}
      className={cn(
        "flex items-center gap-2 text-sm font-semibold px-3.5 py-1.5 rounded-lg",
        "border-[1.5px] border-border bg-card text-card-foreground",
        "cursor-pointer select-none transition-all duration-150",
        "hover:translate-y-[-2px] hover:border-accent hover:shadow-md",
        isSelected && "border-accent bg-[#D6EEF2] text-primary",
        isPlaced && "opacity-30 pointer-events-none",
        flashState === 'good' && "animate-flash-good",
        flashState === 'bad' && "animate-flash-bad"
      )}
    >
      <span className="text-[17px] leading-none">{word.emoji}</span>
      <span>{word.text}</span>
    </button>
  )
}
