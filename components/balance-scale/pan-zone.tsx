"use client"

import { cn } from "@/lib/utils"
import type { Word } from "@/lib/words-data"

interface PanZoneProps {
  type: 'kind' | 'hurtful'
  words: Word[]
  onClick: () => void
}

export function PanZone({ type, words, onClick }: PanZoneProps) {
  const isKind = type === 'kind'
  
  return (
    <div className="flex-1 flex flex-col items-center gap-1.5">
      <div className={cn(
        "text-xs font-extrabold uppercase tracking-wider",
        isKind ? "text-kind" : "text-hurtful"
      )}>
        {isKind ? "💚 Kind / Repair" : "❌ Hurtful"}
      </div>
      <div
        onClick={onClick}
        className={cn(
          "w-full min-h-[100px] rounded-xl border-2 border-dashed p-2.5",
          "flex flex-wrap gap-1.5 content-start cursor-pointer transition-all duration-200",
          isKind 
            ? "border-kind-border hover:bg-kind-light" 
            : "border-hurtful-border hover:bg-hurtful-light"
        )}
      >
        {words.map((word) => (
          <div
            key={word.id}
            className={cn(
              "text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5",
              isKind 
                ? "bg-kind-light text-kind-chip" 
                : "bg-hurtful-light text-hurtful-chip"
            )}
          >
            {word.emoji && <span className="text-[13px]">{word.emoji}</span>}
            <span>{word.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
