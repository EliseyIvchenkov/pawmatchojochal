import canela from "@/assets/puppy-canela.jpg.asset.json";
import tanBall from "@/assets/puppy-tan-ball.jpg.asset.json";
import goldenSmile from "@/assets/puppy-golden-smile.jpg.asset.json";
import scruffy from "@/assets/puppy-scruffy.jpg.asset.json";
import sleepy from "@/assets/puppy-sleepy.jpg.asset.json";
import litter from "@/assets/puppies-litter.jpg.asset.json";
import creamEars from "@/assets/dog-cream-ears.jpg.asset.json";
import redCollar from "@/assets/dog-red-collar.jpg.asset.json";
import orangeKitten from "@/assets/kitten-orange-basket.jpg.asset.json";
import mango from "@/assets/pet-kitten-mango.jpg";
import nube from "@/assets/pet-cat-nube.jpg";

export type Pet = {
  id: string;
  name: string;
  species: "dog" | "cat";
  age: string;
  sex: "Girl" | "Boy" | "Siblings";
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
    id: "miel",
    name: "Miel",
    species: "dog",
    age: "8 weeks",
    sex: "Girl",
    photo: goldenSmile.url,
    traits: ["Happy", "Fluffy", "Good with puppies"],
    story:
      "Miel and her brother were rescued from the side of the Costanera highway. She smiles with her tongue out all day long.",
  },
  {
    id: "chispa",
    name: "Chispa",
    species: "dog",
    age: "7 weeks",
    sex: "Boy",
    photo: scruffy.url,
    traits: ["Scruffy", "Belly rubs", "Big personality"],
    story:
      "This little scruffball was found alone on a beach path near Playa Ventanas. Chispa loves lying on his back for belly rubs.",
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
    id: "trio",
    name: "Coco, Oreo & Luz",
    species: "dog",
    age: "9 weeks",
    sex: "Siblings",
    photo: litter.url,
    traits: ["Brothers & sister", "Playful", "Can go apart"],
    story:
      "Three siblings found together under a house in Ojochal. They'd love to go home as a pair, but each can be adopted on its own.",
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
    id: "rocky",
    name: "Rocky",
    species: "dog",
    age: "4 years",
    sex: "Boy",
    photo: redCollar.url,
    traits: ["Loyal", "House trained", "Sofa lover"],
    story:
      "Rocky was left behind by tourists. He's a calm, loyal friend who'd be happiest curled up on your sofa with his toy.",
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
