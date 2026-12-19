"use client";

import { useState } from "react";
import { recordAnswer } from "@/app/actions";

export type StudyCard = {
  id: string;
  front: string;
  back: string;
  box: number;
};

type StudySessionProps = {
  cards: StudyCard[];
};

export default function StudySession({ cards }: StudySessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  if (cards.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-lg font-medium text-slate-800">
          No cards in this deck yet.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Go back to the deck to add your first flashcard.
        </p>
      </div>
    );
  }

  if (currentIndex >= cards.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
          Session Complete
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          You studied all {cards.length} card{cards.length === 1 ? "" : "s"}.
        </h2>
        <button
          type="button"
          onClick={() => {
            setCurrentIndex(0);
            setRevealed(false);
            setMessage("");
          }}
          className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Study again
        </button>
      </div>
    );
  }

  const card = cards[currentIndex];

  async function answer(correct: boolean) {
    setSaving(true);
    setMessage("");

    const result = await recordAnswer(card.id, correct);

    if (!result.success) {
      setMessage(result.error ?? "Could not save your answer. Please try again.");
      setSaving(false);
      return;
    }

    setCurrentIndex((index) => index + 1);
    setRevealed(false);
    setSaving(false);
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
        <span>
          Card {currentIndex + 1} of {cards.length}
        </span>
        <span className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-700">
          Box {card.box}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Question
        </p>
        <p className="mt-3 text-xl font-semibold text-slate-900">{card.front}</p>

        {revealed && (
          <div className="mt-6 border-t border-slate-200 pt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Answer
            </p>
            <p className="mt-3 text-lg text-slate-800">{card.back}</p>
          </div>
        )}

        {message && (
          <p className="mt-5 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
            {message}
          </p>
        )}

        <div className="mt-8">
          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="w-full rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Show answer
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={saving}
                onClick={() => answer(false)}
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Needs work"}
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => answer(true)}
                className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Got it"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}