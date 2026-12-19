import { createCard } from "@/app/actions";
import { getSupabaseServerClient } from "@/lib/supabase";
import Link from "next/link";
export const instant = false;

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function DeckPage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  const { error: formError } = await searchParams;

  const supabase = getSupabaseServerClient();

  const { data: deck } = await supabase
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .single();

  if (!deck) {
    return <main className="p-10">Deck not found.</main>;
  }

  const { data: cards } = await supabase
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", id)
    .order("created_at", { ascending: true });

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-indigo-600 hover:underline">
          ← Back to decks
        </Link>

        <header className="my-8">
          <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            StudySprint
          </p>
          <h1 className="mt-2 text-4xl font-bold">{deck.name}</h1>
          <p className="mt-2 text-slate-600">
            {cards?.length ?? 0} flashcards
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Add a flashcard</h2>

          <form action={createCard} className="mt-5 space-y-4">
            <input type="hidden" name="deckId" value={id} />

            <div>
              <label htmlFor="front" className="mb-2 block font-medium">
                Front — Question
              </label>
              <textarea
                id="front"
                name="front"
                required
                maxLength={200}
                rows={3}
                placeholder="Enter your question"
                className="w-full rounded-lg border border-slate-300 p-3"
              />
            </div>

            <div>
              <label htmlFor="back" className="mb-2 block font-medium">
                Back — Answer
              </label>
              <textarea
                id="back"
                name="back"
                required
                maxLength={200}
                rows={3}
                placeholder="Enter your answer"
                className="w-full rounded-lg border border-slate-300 p-3"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Add flashcard
            </button>
          </form>

          {formError && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {formError}
            </p>
          )}
        </section>

        <section className="mt-10">
          <h2 className="mb-5 text-xl font-semibold">Your flashcards</h2>

          {!cards?.length ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
              No flashcards yet. Add your first one above.
            </p>
          ) : (
            <div className="space-y-4">
              {cards.map((card) => (
                <article
                  key={card.id}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <p className="font-semibold">{card.front}</p>
                  <p className="mt-2 text-slate-600">{card.back}</p>
                  <p className="mt-3 text-xs text-slate-400">
                    Leitner box {card.box}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}