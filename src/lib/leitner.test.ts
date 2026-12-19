import { describe, expect, it } from "vitest";
import { getNextBox, sortCardsForStudy } from "./leitner";

describe("getNextBox", () => {
  it("moves a correct card up one box", () => {
    expect(getNextBox(2, true)).toBe(3);
  });

  it("keeps a correct card in box 5", () => {
    expect(getNextBox(5, true)).toBe(5);
  });

  it("resets an incorrect card to box 1", () => {
    expect(getNextBox(4, false)).toBe(1);
  });
});

describe("sortCardsForStudy", () => {
  it("shows lower-numbered boxes first", () => {
    const cards = [
      { id: "a", box: 3, created_at: "2026-12-19T10:00:00Z" },
      { id: "b", box: 1, created_at: "2026-12-19T11:00:00Z" },
      { id: "c", box: 2, created_at: "2026-12-19T09:00:00Z" },
    ];

    expect(sortCardsForStudy(cards).map((card) => card.id)).toEqual([
      "b", "c", "a",
    ]);
  });

  it("shows older cards first within the same box", () => {
    const cards = [
      { id: "new", box: 1, created_at: "2026-12-19T12:00:00Z" },
      { id: "old", box: 1, created_at: "2026-12-19T09:00:00Z" },
    ];

    expect(sortCardsForStudy(cards).map((card) => card.id)).toEqual([
      "old", "new",
    ]);
  });
});

it("resets a card from box 1 to box 1 when missed", () => {
  expect(getNextBox(1, false)).toBe(1);
});

it("advances a card from box 4 to box 5 when correct", () => {
  expect(getNextBox(4, true)).toBe(5);
});