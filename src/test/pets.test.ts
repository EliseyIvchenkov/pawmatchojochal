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

  it("marks Nieve as a boy without inventing his age", () => {
    const pet = pets.find((pet) => pet.id === "nieve");
    expect(pet?.name).toBe("Nieve");
    expect(pet?.species).toBe("dog");
    expect(pet?.age).toBeUndefined();
    expect(pet?.sex).toBe("Boy");
  });

  it("adds Gracie as a dog without inventing her age", () => {
    const pet = pets.find((pet) => pet.id === "gracie");
    expect(pet?.name).toBe("Gracie");
    expect(pet?.species).toBe("dog");
    expect(pet?.age).toBeUndefined();
    expect(pet?.sex).toBe("Girl");
    expect(pet?.photo).toContain("dog-gracie.jpg");
  });

  it("gives no dog an age, since the owner does not know them", () => {
    expect(pets.filter((pet) => pet.species === "dog" && pet.age !== undefined)).toEqual([]);
  });

  it("gives no pet an age, including the cat", () => {
    expect(pets.filter((pet) => pet.age !== undefined)).toEqual([]);
  });

  it("marks Naranja as a boy and tells his story that way", () => {
    const pet = pets.find((pet) => pet.id === "naranja");
    expect(pet?.name).toBe("Naranja");
    expect(pet?.species).toBe("cat");
    expect(pet?.sex).toBe("Boy");
    expect(pet?.story).not.toMatch(/\b(she|her|hers)\b/);
  });

  it("does not describe Gracie by her coat or bandana", () => {
    const pet = pets.find((pet) => pet.id === "gracie");
    expect(pet?.traits).toEqual([]);
    expect(pet?.story).not.toMatch(/bandana|coat|grey|gray/i);
  });
});
