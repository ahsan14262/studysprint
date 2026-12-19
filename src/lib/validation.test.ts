import { describe, expect, it } from "vitest";
import { validateCard } from "./validation";

describe("validateCard", () => {
  it("accepts a valid question and answer", () => {
    expect(validateCard("What is HTML?", "A markup language")).toEqual({
      valid: true,
    });
  });

  it("rejects an empty front", () => {
    expect(validateCard("", "An answer")).toEqual({
      valid: false,
      error: "Front is required",
    });
  });

  it("rejects an empty back", () => {
    expect(validateCard("A question", "")).toEqual({
      valid: false,
      error: "Back is required",
    });
  });

  it("rejects a front longer than 200 characters", () => {
    expect(validateCard("a".repeat(201), "An answer")).toEqual({
      valid: false,
      error: "Front must be 200 characters or fewer",
    });
  });

  it("rejects a back longer than 200 characters", () => {
    expect(validateCard("A question", "a".repeat(201))).toEqual({
      valid: false,
      error: "Back must be 200 characters or fewer",
    });
  });
});
