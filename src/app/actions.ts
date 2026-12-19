"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase";
import { validateCard, validateDeck } from "@/lib/validation";
import { getNextBox } from "@/lib/leitner";

export async function createDeck(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const validation = validateDeck(name);

  if (!validation.valid) {
    redirect("/?error=" + encodeURIComponent(validation.error));
  }

  const supabase = getSupabaseServerClient();

  const { error } = await supabase
    .from("decks")
    .insert({ name: name.trim() });

  if (error) {
    redirect("/?error=" + encodeURIComponent("Could not create deck. Please try again."));
  }

  revalidatePath("/");
  redirect("/");
}

export async function createCard(formData: FormData) {
  const deckId = String(formData.get("deckId") ?? "");
  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");

  const validation = validateCard(front, back);

  if (!validation.valid) {
    redirect(
      `/decks/${deckId}?error=${encodeURIComponent(validation.error)}`
    );
  }

  if (!deckId) {
    redirect("/?error=Invalid%20deck");
  }

  const supabase = getSupabaseServerClient();

  const { error } = await supabase.from("cards").insert({
    deck_id: deckId,
    front: front.trim(),
    back: back.trim(),
    box: 1,
  });

  if (error) {
    redirect(
      `/decks/${deckId}?error=${encodeURIComponent("Could not create card. Please try again.")}`
    );
  }

  revalidatePath(`/decks/${deckId}`);
  redirect(`/decks/${deckId}`);
}

export async function recordAnswer(cardId: string, correct: boolean) {
  if (!cardId || typeof correct !== "boolean") {
    return { success: false, error: "Invalid answer." };
  }

  const supabase = getSupabaseServerClient();

  const { data: card, error: fetchError } = await supabase
    .from("cards")
    .select("id, deck_id, box")
    .eq("id", cardId)
    .single();

  if (fetchError || !card) {
    return { success: false, error: "Could not find this flashcard." };
  }

  const nextBox = getNextBox(card.box, correct);

  const { error: updateError } = await supabase
    .from("cards")
    .update({ box: nextBox })
    .eq("id", cardId);

  if (updateError) {
    return { success: false, error: "Could not update the flashcard." };
  }

  revalidatePath(`/decks/${card.deck_id}`);
  revalidatePath(`/decks/${card.deck_id}/study`);

  return { success: true, nextBox };
}