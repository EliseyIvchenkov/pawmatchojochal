import { useState } from "react";
import { ArrowUpRight, HandHeart, Heart, PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";

const donationOptions = [
  { amount: 10, impact: "helps fill hungry tummies" },
  { amount: 25, impact: "helps with essential vet care" },
  { amount: 50, impact: "helps a rescue on the road to a home" },
] as const;

// Replace this with the owner's PayPal, GoFundMe or other secure donation page.
const donationUrl = "";

export function DonationSection() {
  const [selectedAmount, setSelectedAmount] = useState<number>(25);

  return (
    <section id="donate" aria-labelledby="donation-title" className="mx-auto mt-12 max-w-3xl scroll-mt-6 px-5">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-secondary/60 px-5 py-8 shadow-card md:px-10 md:py-10">
        <PawPrint className="absolute -right-5 -top-5 size-32 rotate-12 fill-accent/70 text-accent/70" aria-hidden />
        <Heart className="absolute bottom-6 left-5 size-8 -rotate-12 fill-accent text-accent" aria-hidden />

        <div className="relative">
          <div className="mx-auto grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-cta">
            <HandHeart className="size-9" strokeWidth={1.7} aria-hidden />
          </div>

          <div className="mt-4 text-center">
            <p className="font-script text-3xl leading-none text-primary-deep">A little kindness goes a long way</p>
            <h2 id="donation-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
              Help a paw in need
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              Your gift can help provide food, veterinary care and safe shelter for animals waiting for a family in Ojochal.
            </p>
          </div>

          <fieldset className="mt-7">
            <legend className="sr-only">Choose a donation amount</legend>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {donationOptions.map(({ amount }) => {
                const selected = selectedAmount === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedAmount(amount)}
                    className={`rounded-2xl border-2 px-2 py-3 font-brand text-2xl font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      selected
                        ? "border-primary bg-primary text-primary-foreground shadow-cta"
                        : "border-border bg-background text-foreground hover:-translate-y-0.5 hover:border-primary"
                    }`}
                  >
                    ${amount}
                  </button>
                );
              })}
            </div>
            <p aria-live="polite" className="mt-4 min-h-6 text-center font-semibold text-foreground">
              ${selectedAmount} {donationOptions.find(({ amount }) => amount === selectedAmount)?.impact}.
            </p>
          </fieldset>

          <div className="mt-5 text-center">
            {donationUrl ? (
              <Button asChild variant="cta" size="xl">
                <a href={donationUrl} target="_blank" rel="noreferrer">
                  Donate ${selectedAmount}
                  <ArrowUpRight aria-hidden />
                </a>
              </Button>
            ) : (
              <Button type="button" variant="cta" size="xl" disabled>
                Donate ${selectedAmount}
                <Heart className="fill-primary-foreground" aria-hidden />
              </Button>
            )}
            {!donationUrl && <p className="mt-3 text-sm text-muted-foreground">Online donations are coming soon.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
