export type ValidationResult =
  | { valid: true }
  | { valid: false; error: string };

export function validateCard(
  front: string,
  back: string
): ValidationResult {
  if (!front.trim()) {
    return { valid: false, error: "Front is required" };
  }

  if (!back.trim()) {
    return { valid: false, error: "Back is required" };
  }

  if (front.length > 200) {
    return {
      valid: false,
      error: "Front must be 200 characters or fewer",
    };
  }

  if (back.length > 200) {
    return {
      valid: false,
      error: "Back must be 200 characters or fewer",
    };
  }

  return { valid: true };
}

export function validateDeck(name: string): ValidationResult {
  if (!name.trim()) {
    return { valid: false, error: "Deck name is required" };
  }

  if (name.trim().length > 80) {
    return {
      valid: false,
      error: "Deck name must be 80 characters or fewer",
    };
  }

  return { valid: true };
}
