
import Link from "next/link";
import { getSupabaseServerClient } from "@/lib/supabase";
import { sortCardsForStudy } from "@/lib/leitner";
import StudySession from "./StudySession";

export const instant = false;

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function StudyPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = getSupabaseServerClient();

  const { data: deck } = await supabase
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .single();

  if (!deck) {
    return <main className="p-10">Deck not found.</main>;
  }

  const { data: cards, error } = await supabase
    .from("cards")
    .select("id, front, back, box, created_at")
    .eq("deck_id", id);

  if (error) {
    return <main className="p-10">Could not load flashcards. Please try again.</main>;
  }

  const sortedCards = sortCardsForStudy(cards ?? []);

  return (
    <main className="min-h-screen bg-[#faf9f6] px-5 py-10 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href={`/decks/${id}`}
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          ← Back to deck
        </Link>

        <header className="my-8 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            StudySprint
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {deck.name}
          </h1>
          <p className="mt-2 text-slate-600">
            Focus on one card at a time.
          </p>
        </header>

        <StudySession
          cards={sortedCards.map(({ id: cardId, front, back, box }) => ({
            id: cardId,
            front,
            back,
            box,
          }))}
        />
      </div>
    </main>
  );
}
