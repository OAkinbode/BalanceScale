"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { cn } from "@/lib/utils";
import { type Word, INITIAL_WORDS, shuffleArray } from "@/lib/words-data";
import { WordCard } from "./word-card";
import { ScaleSVG } from "./scale-svg";
import { PanZone } from "./pan-zone";
import { Celebration } from "./celebration";
import { ToastMessage } from "./toast-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type FeedbackType = {
  type: "correct" | "wrong";
  text: string;
  extra?: string;
} | null;

export function BalanceScale() {
  const [allWords, setAllWords] = useState<Word[]>(() =>
    INITIAL_WORDS.map((w, i) => ({ ...w, id: i })),
  );

  // FIX: State to hold the shuffled words safely after hydration
  const [displayWords, setDisplayWords] = useState<Word[]>([]);

  const [placedKind, setPlacedKind] = useState<Word[]>([]);
  const [placedHurtful, setPlacedHurtful] = useState<Word[]>([]);
  const [pendingWord, setPendingWord] = useState<Word | null>(null);
  const [feedback, setFeedback] = useState<FeedbackType>(null);
  const [flashStates, setFlashStates] = useState<
    Record<number, "good" | "bad" | null>
  >({});
  const [showCelebration, setShowCelebration] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const [customSide, setCustomSide] = useState<"kind" | "hurtful">("kind");

  // FIX: Shuffle only on the client side to prevent Hydration Mismatch
  useEffect(() => {
    setDisplayWords(shuffleArray(allWords));
  }, [allWords]);

  const placedIds = useMemo(() => {
    const ids = new Set<number>();
    placedKind.forEach((w) => ids.add(w.id));
    placedHurtful.forEach((w) => ids.add(w.id));
    return ids;
  }, [placedKind, placedHurtful]);

  const diff = placedHurtful.length - placedKind.length;

  const bgClass = useMemo(() => {
    if (diff > 2) return "bg-tense-bg";
    if (diff <= 0 && placedKind.length > 0) return "bg-balanced-bg";
    return "bg-background";
  }, [diff, placedKind.length]);

  const balanceMessage = useMemo(() => {
    if (placedKind.length === 0 && placedHurtful.length === 0) {
      return { text: "Place a word card to begin", className: "text-muted" };
    }
    if (diff === 0 && placedKind.length > 0) {
      return {
        text: "⚖️ The scale is balanced — reconciliation is happening!",
        className: "text-kind",
      };
    }
    if (diff > 0) {
      return {
        text:
          diff === 1
            ? "Scale is tipping toward hurt — what can we add to restore balance?"
            : "Heavy with hurt — it takes many acts of repair to restore balance!",
        className: "text-hurtful",
      };
    }
    return {
      text:
        Math.abs(diff) === 1
          ? "Kind acts are building — almost balanced!"
          : "Kindness is winning — the community feels it!",
      className: "text-kind",
    };
  }, [diff, placedKind.length, placedHurtful.length]);

  const flashCard = useCallback((id: number, good: boolean) => {
    setFlashStates((prev) => ({ ...prev, [id]: good ? "good" : "bad" }));
    setTimeout(() => {
      setFlashStates((prev) => ({ ...prev, [id]: null }));
    }, 600);
  }, []);

  const showFeedbackMessage = useCallback(
    (correct: boolean, text: string, extra?: string) => {
      setFeedback({ type: correct ? "correct" : "wrong", text, extra });
      setTimeout(() => {
        setFeedback((prev) => (prev?.text === text ? null : prev));
      }, 3200);
    },
    [],
  );

  const clearFeedback = useCallback(() => {
    setFeedback(null);
  }, []);

  const triggerToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  }, []);

  const checkCelebration = useCallback(
    (newKindCount: number, newHurtfulCount: number) => {
      const newDiff = newHurtfulCount - newKindCount;
      if (newDiff <= 0 && newKindCount >= 3) {
        setShowCelebration(true);
        triggerToast("🌸 Balance restored! The community feels it!");
      }
    },
    [triggerToast],
  );

  const selectWord = useCallback(
    (word: Word) => {
      if (placedIds.has(word.id)) return;
      setPendingWord(word);
      clearFeedback();
    },
    [placedIds, clearFeedback],
  );

  const placePending = useCallback(
    (side: "kind" | "hurtful") => {
      if (!pendingWord) return;

      const correct = pendingWord.side === side;

      if (correct) {
        if (side === "kind") {
          setPlacedKind((prev) => [...prev, pendingWord]);
          checkCelebration(placedKind.length + 1, placedHurtful.length);
        } else {
          setPlacedHurtful((prev) => [...prev, pendingWord]);
          checkCelebration(placedKind.length, placedHurtful.length + 1);
        }

        const wheelPart = pendingWord.wheel
          ? ` — heals the ${pendingWord.wheel} part of the Wheel`
          : "";
        showFeedbackMessage(true, pendingWord.text, wheelPart);
        flashCard(pendingWord.id, true);
        setPendingWord(null);
      } else {
        showFeedbackMessage(false, pendingWord.text);
        flashCard(pendingWord.id, false);
      }
    },
    [
      pendingWord,
      placedKind.length,
      placedHurtful.length,
      showFeedbackMessage,
      flashCard,
      checkCelebration,
    ],
  );

  const zoneClick = useCallback(
    (side: "kind" | "hurtful") => {
      if (pendingWord) placePending(side);
    },
    [pendingWord, placePending],
  );

  const addCustomWord = useCallback(() => {
    if (!customInput.trim()) return;
    const newWord: Word = {
      id: allWords.length + Date.now(),
      text: customInput.trim(),
      side: customSide,
      emoji: customSide === "kind" ? "💛" : "⚡",
      wheel: "",
    };
    setAllWords((prev) => [...prev, newWord]);
    setCustomInput("");
  }, [customInput, customSide, allWords.length]);

  const resetAll = useCallback(() => {
    setPlacedKind([]);
    setPlacedHurtful([]);
    setPendingWord(null);
    clearFeedback();
    setShowCelebration(false);
  }, [clearFeedback]);

  return (
    <div
      className={cn(
        "min-h-screen p-4 md:p-6 pb-8 transition-colors duration-500",
        bgClass,
      )}
    >
      <Celebration
        show={showCelebration}
        onComplete={() => setShowCelebration(false)}
      />
      <ToastMessage message={toastMessage} show={showToast} />

      <header className="text-center mb-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-primary mb-1">
          🌿 The Balance Scale
        </h1>
        <p className="text-sm md:text-base text-muted">
          Click a word — then choose which side it belongs on. Can you restore
          the balance?
        </p>
      </header>

      {/* Word Bank */}
      <section className="mb-4">
        <div className="text-xs font-bold text-muted uppercase tracking-wider mb-2">
          Word cards — click one to place it
        </div>
        <div className="flex flex-wrap gap-2 min-h-[44px]">
          {/* Map over displayWords (which is client-safe) instead of shuffledWords */}
          {displayWords.map((word) => (
            <WordCard
              key={word.id}
              word={word}
              isSelected={pendingWord?.id === word.id}
              isPlaced={placedIds.has(word.id)}
              flashState={flashStates[word.id] || null}
              onClick={() => selectWord(word)}
            />
          ))}
        </div>
      </section>

      {/* Pending Selection */}
      <section
        className={cn(
          "text-center mb-3 min-h-[56px]",
          !pendingWord && "invisible",
        )}
      >
        <div className="text-sm md:text-base font-bold text-primary mb-2">
          {pendingWord &&
            `"${pendingWord.text}" — which side does this belong on?`}
        </div>
        <div className="flex justify-center gap-3">
          <Button
            onClick={() => placePending("kind")}
            className="bg-kind hover:bg-kind/90 text-white font-bold shadow-md hover:scale-105 transition-transform"
          >
            💚 Kind / Repair side
          </Button>
          <Button
            onClick={() => placePending("hurtful")}
            className="bg-destructive hover:bg-destructive/90 text-white font-bold shadow-md hover:scale-105 transition-transform"
          >
            🔴 Hurtful side
          </Button>
        </div>
      </section>

      {/* Feedback Message */}
      <div
        className={cn(
          "text-center text-sm md:text-base font-bold min-h-[24px] mb-2 transition-opacity",
          feedback?.type === "correct" && "text-kind",
          feedback?.type === "wrong" && "text-hurtful",
        )}
      >
        {feedback &&
          (feedback.type === "correct"
            ? `✅ Correct! "${feedback.text}"${feedback.extra || ""}.`
            : `❌ Try again! Think about whether "${feedback.text}" helps or hurts.`)}
      </div>

      {/* Scale Area */}
      <section className="flex flex-col items-center mb-4">
        <ScaleSVG
          kindCount={placedKind.length}
          hurtfulCount={placedHurtful.length}
        />

        <div className="flex gap-3 md:gap-4 w-full max-w-[680px] mt-1.5">
          <PanZone
            type="kind"
            words={placedKind}
            onClick={() => zoneClick("kind")}
          />
          <PanZone
            type="hurtful"
            words={placedHurtful}
            onClick={() => zoneClick("hurtful")}
          />
        </div>

        <div className="flex justify-between w-full max-w-[680px] mt-2">
          <div className="text-sm md:text-base font-extrabold text-kind">
            {placedKind.length} {placedKind.length === 1 ? "word" : "words"}
          </div>
          <div className="text-sm md:text-base font-extrabold text-hurtful">
            {placedHurtful.length}{" "}
            {placedHurtful.length === 1 ? "word" : "words"}
          </div>
        </div>

        <div
          className={cn(
            "mt-2 text-base md:text-lg font-bold text-center min-h-[28px] transition-colors",
            balanceMessage.className,
          )}
        >
          {balanceMessage.text}
        </div>
      </section>

      {/* Controls */}
      <section className="flex flex-wrap gap-2 items-center mt-4 pt-4 border-t border-border">
        <Input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addCustomWord()}
          placeholder="Add your own word or phrase..."
          maxLength={40}
          className="flex-1 min-w-[180px]"
        />
        <select
          value={customSide}
          onChange={(e) => setCustomSide(e.target.value as "kind" | "hurtful")}
          className="text-sm px-3 py-2 rounded-lg border border-border bg-card text-card-foreground"
        >
          <option value="kind">Kind / Repair</option>
          <option value="hurtful">Hurtful</option>
        </select>
        <Button
          onClick={addCustomWord}
          variant="outline"
          className="border-kind text-kind hover:bg-kind-light whitespace-nowrap"
        >
          + Add word
        </Button>
        <Button
          onClick={resetAll}
          variant="outline"
          className="border-hurtful text-hurtful hover:bg-hurtful-light whitespace-nowrap"
        >
          🔄 Reset scale
        </Button>
      </section>
    </div>
  );
}
