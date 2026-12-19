"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase";
import { validateCard, validateDeck } from "@/lib/validation";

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