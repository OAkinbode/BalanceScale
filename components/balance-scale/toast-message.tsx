"use client"

import { cn } from "@/lib/utils"

interface ToastMessageProps {
  message: string
  show: boolean
}

export function ToastMessage({ message, show }: ToastMessageProps) {
  return (
    <div
      className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 z-[1000]",
        "bg-primary text-primary-foreground text-base font-bold",
        "px-7 py-2.5 rounded-full whitespace-nowrap",
        "transition-opacity duration-300 pointer-events-none",
        show ? "opacity-100" : "opacity-0"
      )}
    >
      {message}
    </div>
  )
}
