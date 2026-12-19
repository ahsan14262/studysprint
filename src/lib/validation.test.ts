import { describe, expect, it } from "vitest";
import { validateCard, validateDeck } from "./validation";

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

describe("validateDeck", () => {
  it("accepts a valid deck name", () => {
    expect(validateDeck("JavaScript Basics")).toEqual({
      valid: true,
    });
  });

  it("rejects an empty deck name", () => {
    expect(validateDeck("")).toEqual({
      valid: false,
      error: "Deck name is required",
    });
  });

  it("rejects a deck name longer than 80 characters", () => {
    expect(validateDeck("a".repeat(81))).toEqual({
      valid: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });
});

describe("Ticket 2 card validation requirements", () => {
  it("rejects an empty front", () => {
    expect(validateCard("", "Answer")).toEqual({
      valid: false,
      error: "Front is required",
    });
  });

  it("rejects an empty back", () => {
    expect(validateCard("Question", "")).toEqual({
      valid: false,
      error: "Back is required",
    });
  });

  it("rejects a back with 201 characters", () => {
    expect(validateCard("Question", "a".repeat(201))).toEqual({
      valid: false,
      error: "Back must be 200 characters or fewer",
    });
  });
});