"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase";
import { validateCard, validateDeck } from "@/lib/validation";
import { getNextBox } from "@/lib/leitner";

function formatError(err: unknown): string {
  if (err && typeof err === "object") {
    const e = err as { message?: string; code?: string; details?: string };
    return [e.code, e.message, e.details].filter(Boolean).join(" | ") || "Unknown error";
  }
  return String(err ?? "Unknown error");
}

export async function createDeck(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const validation = validateDeck(name);

  if (!validation.valid) {
    redirect("/?error=" + encodeURIComponent(validation.error));
  }

  let supabase;
  try {
    supabase = getSupabaseServerClient();
  } catch (err) {
    console.error("createDeck client error:", err);
    redirect("/?error=" + encodeURIComponent(formatError(err)));
  }

  const { error } = await supabase
    .from("decks")
    .insert({ name: name.trim() });

  if (error) {
    console.error("createDeck supabase error:", error);
    redirect("/?error=" + encodeURIComponent(formatError(error)));
  }

  revalidatePath("/");
  redirect("/");
}

export async function createCard(formData: FormData) {
  const deckId = String(formData.get("deckId") ?? "");
  if (!deckId) {
    redirect("/?error=Invalid%20deck");
  }

  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");

  const validation = validateCard(front, back);
  if (!validation.valid) {
    redirect(
      `/decks/${deckId}?error=${encodeURIComponent(validation.error)}`
    );
  }

  let supabase;
  try {
    supabase = getSupabaseServerClient();
  } catch (err) {
    console.error("createCard client error:", err);
    redirect(
      `/decks/${deckId}?error=${encodeURIComponent(formatError(err))}`
    );
  }

  const { error } = await supabase.from("cards").insert({
    deck_id: deckId,
    front: front.trim(),
    back: back.trim(),
    box: 1,
  });

  if (error) {
    console.error("createCard supabase error:", error);
    redirect(
      `/decks/${deckId}?error=${encodeURIComponent(formatError(error))}`
    );
  }

  revalidatePath(`/decks/${deckId}`);
  redirect(`/decks/${deckId}`);
}

export async function recordAnswer(cardId: string, correct: boolean) {
  if (!cardId || typeof correct !== "boolean") {
    return { success: false, error: "Invalid answer." };
  }

  let supabase;
  try {
    supabase = getSupabaseServerClient();
  } catch (err) {
    console.error("recordAnswer client error:", err);
    return { success: false, error: formatError(err) };
  }

  const { data: card, error: fetchError } = await supabase
    .from("cards")
    .select("id, deck_id, box")
    .eq("id", cardId)
    .single();

  if (fetchError || !card) {
    console.error("recordAnswer fetch error:", fetchError);
    return { success: false, error: "Could not find this flashcard." };
  }

  const nextBox = getNextBox(card.box, correct);

  const { error: updateError } = await supabase
    .from("cards")
    .update({ box: nextBox })
    .eq("id", cardId);

  if (updateError) {
    console.error("recordAnswer update error:", updateError);
    return { success: false, error: "Could not update the flashcard." };
  }

  revalidatePath(`/decks/${card.deck_id}`);
  revalidatePath(`/decks/${card.deck_id}/study`);

  return { success: true, nextBox };
}
