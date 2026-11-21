import canela from "@/assets/puppy-canela.jpg.asset.json";
import luna from "@/assets/pet-dog-luna.jpg";
import mango from "@/assets/pet-kitten-mango.jpg";
import nube from "@/assets/pet-cat-nube.jpg";

export type Pet = {
  id: string;
  name: string;
  species: "dog" | "cat";
  age: string;
  sex: "Girl" | "Boy";
  photo: string;
  traits: string[];
  story: string;
};

export const pets: Pet[] = [
  {
    id: "canela",
    name: "Canela",
    species: "dog",
    age: "10 weeks",
    sex: "Girl",
    photo: canela.url,
    traits: ["Playful", "Cuddly", "Loves blankets"],
    story:
      "Found near the Ojochal river with her siblings. Canela is all smiles, follows you everywhere and naps in the sun.",
  },
  {
    id: "luna",
    name: "Luna",
    species: "dog",
    age: "3 years",
    sex: "Girl",
    photo: luna,
    traits: ["Gentle", "Beach walks", "Good with kids"],
    story:
      "Luna wandered the Uvita beach road for months. Calm, loyal and happiest on a long walk by the ocean.",
  },
  {
    id: "mango",
    name: "Mango",
    species: "cat",
    age: "4 months",
    sex: "Boy",
    photo: mango,
    traits: ["Curious", "Chatty", "Litter trained"],
    story:
      "Rescued from a storm drain as a tiny kitten. Mango is curious about everything and purrs the moment you pick him up.",
  },
  {
    id: "nube",
    name: "Nube",
    species: "cat",
    age: "5 years",
    sex: "Girl",
    photo: nube,
    traits: ["Relaxed", "Indoor cat", "Lap lover"],
    story:
      "Nube was left behind when her family moved away. She's a quiet companion who loves a sunny veranda.",
  },
];
