import { describe, expect, it } from "vitest";
import { pets } from "@/lib/pets";

describe("available pets", () => {
  it.each(["trio", "canela", "rocky", "miel", "chispa"])(
    "does not offer removed listing %s for adoption",
    (id) => {
      expect(pets.some((pet) => pet.id === id)).toBe(false);
    },
  );

  it("preserves the remaining pets", () => {
    expect(pets.map((pet) => pet.id)).toEqual([
      "nieve", "pelota", "gracie", "siesta", "orejas", "naranja",
    ]);
  });

  it("adds Nieve as a dog without inventing age or sex", () => {
    const pet = pets.find((pet) => pet.id === "nieve");
    expect(pet?.name).toBe("Nieve");
    expect(pet?.species).toBe("dog");
    expect(pet?.age).toBeUndefined();
    expect(pet?.sex).toBeUndefined();
  });

  it("adds Gracie as a dog without inventing age or sex", () => {
    const pet = pets.find((pet) => pet.id === "gracie");
    expect(pet?.name).toBe("Gracie");
    expect(pet?.species).toBe("dog");
    expect(pet?.age).toBeUndefined();
    expect(pet?.sex).toBeUndefined();
    expect(pet?.photo).toContain("dog-gracie.jpg");
  });
});
