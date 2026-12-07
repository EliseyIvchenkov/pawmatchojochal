import tanBall from "@/assets/puppy-tan-ball.jpg.asset.json";
import gracie from "@/assets/dog-gracie.jpg.asset.json";
import sleepy from "@/assets/puppy-sleepy.jpg.asset.json";
import creamEars from "@/assets/dog-cream-ears.jpg.asset.json";
import orangeKitten from "@/assets/kitten-orange-basket.jpg.asset.json";
import nieve from "@/assets/puppy-nieve.jpg.asset.json";

export type Pet = {
  id: string;
  name: string;
  species: "dog" | "cat";
  age?: string;
  sex?: "Girl" | "Boy" | "Siblings";
  photo: string;
  traits: string[];
  story: string;
};

export const pets: Pet[] = [
  {
    id: "nieve",
    name: "Nieve",
    species: "dog",
    sex: "Boy",
    photo: nieve.url,
    traits: [],
    story: "Nieve is looking for a home in Ojochal.",
  },
  {
    id: "pelota",
    name: "Pelota",
    species: "dog",
    age: "9 weeks",
    sex: "Boy",
    photo: tanBall.url,
    traits: ["Ball crazy", "Gentle", "Brave"],
    story:
      "Pelota was found in a coffee field outside Ojochal. He never lets go of his tennis ball and greets everyone with soft puppy eyes.",
  },
  {
    id: "gracie",
    name: "Gracie",
    species: "dog",
    sex: "Girl",
    photo: gracie.url,
    traits: ["Blue coat", "Plaid bandana"],
    story:
      "Gracie is a smooth grey dog with amber eyes, photographed in a plaid bandana, looking for a home in Ojochal.",
  },
  {
    id: "siesta",
    name: "Siesta",
    species: "dog",
    age: "6 weeks",
    sex: "Girl",
    photo: sleepy.url,
    traits: ["Sleepy", "Calm", "Lap puppy"],
    story:
      "Siesta lives up to her name — she falls asleep the moment you hold her. Rescued from a rainy roadside in Ojochal.",
  },
  {
    id: "orejas",
    name: "Orejas",
    species: "dog",
    age: "1 year",
    sex: "Girl",
    photo: creamEars.url,
    traits: ["Big ears", "Sweet", "Walks on a leash"],
    story:
      "Orejas wandered the streets of Ojochal until a neighbor took her in. She tilts her head when you talk and loves her walks.",
  },
  {
    id: "naranja",
    name: "Naranja",
    species: "cat",
    age: "3 months",
    sex: "Boy",
    photo: orangeKitten.url,
    traits: ["Curious", "Basket napper", "Litter trained"],
    story:
      "Naranja was found crying under a market stall. Now he spends his days curled in his basket, watching the world with big eyes.",
  },
];
