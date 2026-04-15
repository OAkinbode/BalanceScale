"use client"

import { useEffect, useState } from "react"

interface ConfettiPiece {
  id: number
  left: string
  width: number
  height: number
  color: string
  duration: number
  delay: number
}

interface Bloom {
  id: number
  emoji: string
  left: string
  top: string
  delay: number
}

interface CelebrationProps {
  show: boolean
  onComplete: () => void
}

const CONFETTI_COLORS = ['#1D9E75', '#0D7377', '#C9920A', '#D85A30', '#9FE1CB', '#FAC775', '#5DCAA5']
const BLOOM_EMOJIS = ['🌸', '🌼', '🌺', '🌻', '🌿', '🍀', '🌷', '✨', '💚', '🎉']

export function Celebration({ show, onComplete }: CelebrationProps) {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])
  const [blooms, setBlooms] = useState<Bloom[]>([])

  useEffect(() => {
    if (show) {
      // Generate confetti
      const newConfetti: ConfettiPiece[] = Array.from({ length: 55 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        width: Math.random() * 10 + 5,
        height: (Math.random() * 10 + 5) * 0.5,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        duration: Math.random() * 2 + 1.5,
        delay: Math.random() * 0.8,
      }))
      setConfetti(newConfetti)

      // Generate blooms
      const newBlooms: Bloom[] = BLOOM_EMOJIS.map((emoji, i) => ({
        id: i,
        emoji,
        left: `${Math.random() * 85 + 5}%`,
        top: `${Math.random() * 60 + 10}%`,
        delay: Math.random() * 0.6,
      }))
      setBlooms(newBlooms)

      const timer = setTimeout(() => {
        setConfetti([])
        setBlooms([])
        onComplete()
      }, 3200)

      return () => clearTimeout(timer)
    }
  }, [show, onComplete])

  if (!show) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute top-[-20px] rounded-sm animate-confetti"
          style={{
            left: piece.left,
            width: piece.width,
            height: piece.height,
            backgroundColor: piece.color,
            animationDuration: `${piece.duration}s`,
            animationDelay: `${piece.delay}s`,
          }}
        />
      ))}
      {blooms.map((bloom) => (
        <div
          key={bloom.id}
          className="absolute text-5xl animate-bloom pointer-events-none"
          style={{
            left: bloom.left,
            top: bloom.top,
            animationDelay: `${bloom.delay}s`,
          }}
        >
          {bloom.emoji}
        </div>
      ))}
    </div>
  )
}
