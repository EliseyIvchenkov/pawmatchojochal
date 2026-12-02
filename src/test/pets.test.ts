import { describe, expect, it } from "vitest";
import { pets } from "@/lib/pets";

describe("available pets", () => {
  it.each(["trio", "canela", "rocky", "miel"])(
    "does not offer removed listing %s for adoption",
    (id) => {
      expect(pets.some((pet) => pet.id === id)).toBe(false);
    },
  );

  it("preserves the remaining pets", () => {
    expect(pets.map((pet) => pet.id)).toEqual([
      "pelota", "chispa", "siesta", "orejas", "naranja",
    ]);
  });
});