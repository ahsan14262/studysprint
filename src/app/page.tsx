import { Suspense } from "react";
import Link from "next/link";
import { createDeck } from "@/app/actions";
import { getSupabaseServerClient } from "@/lib/supabase";

type Deck = {
  id: string;
  name: string;
  created_at: string;
};

type HomePageProps = {
  searchParams: Promise<{ error?: string }>;
};

async function HomeContent({ searchParams }: HomePageProps) {
  const { error: queryError } = await searchParams;

  let decks: Deck[] = [];
  let loadError: string | null = null;

  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("decks")
      .select("id, name, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("HomePage decks query error:", error);
      loadError = [error.code, error.message, error.details]
        .filter(Boolean)
        .join(" | ");
    } else {
      decks = data ?? [];
    }
  } catch (err) {
    console.error("HomePage supabase client error:", err);
    loadError = err instanceof Error ? err.message : String(err);
  }

  const alertMessage = queryError || loadError;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <header className="mb-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
            StudySprint
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Learn something new, every day.
          </h1>
          <p className="mt-3 text-slate-600">
            Create flashcard decks and build knowledge one card at a time.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Create a new deck</h2>
          <p className="mt-1 text-sm text-slate-500">
            Give your deck a name to get started.
          </p>

          <form
            action={createDeck}
            className="mt-5 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              name="name"
              required
              maxLength={80}
              placeholder="e.g. JavaScript Basics"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Create deck
            </button>
          </form>

          {alertMessage && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {alertMessage}
            </p>
          )}
        </section>

        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Your decks</h2>
            <span className="text-sm text-slate-500">
              {decks.length} {decks.length === 1 ? "deck" : "decks"}
            </span>
          </div>

          {decks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <p className="font-medium">No decks yet</p>
              <p className="mt-2 text-sm text-slate-500">
                Create your first deck above to begin learning.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {decks.map((deck) => (
                <li key={deck.id}>
                  <Link
                    href={`/decks/${deck.id}`}
                    className="block rounded-xl border border-slate-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:border-indigo-300"
                  >
                    {deck.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 px-5 py-12 text-slate-900">
          <div className="mx-auto max-w-3xl text-slate-500">Loading decks...</div>
        </main>
      }
    >
      <HomeContent searchParams={searchParams} />
    </Suspense>
  );
}
