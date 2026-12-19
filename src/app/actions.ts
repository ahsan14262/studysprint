"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase";
import { validateDeck } from "@/lib/validation";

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
