import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, HandHeart, Heart, Megaphone, PawPrint, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-dog-kitten.jpg";
import { DonationSection } from "@/components/site/donation-section";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PawMatch — Find your new best friend in Ojochal" },
      {
        name: "description",
        content:
          "PawMatch connects rescued dogs and cats with loving families in Ojochal, Costa Rica. Adopt, report a stray or volunteer.",
      },
      { property: "og:title", content: "PawMatch — Find your new best friend in Ojochal" },
      {
        property: "og:description",
        content: "Connecting rescued animals with loving families in Ojochal, Costa Rica.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const actions = [
  {
    to: "/adopt",
    title: "Adopt a Pet",
    text: "Browse our adorable dogs and cats looking for their forever home.",
    icon: Heart,
  },
  {
    to: "/report",
    title: "Report a Stray",
    text: "Help us find care for animals in need around Ojochal.",
    icon: Megaphone,
  },
  {
    to: "/volunteer",
    title: "Become a Volunteer",
    text: "Your time can make a difference!",
    icon: HandHeart,
  },
] as const;

function Index() {
  return (
    <>
      <section className="relative">
        <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="absolute inset-x-0 -top-px z-10 h-6 w-full text-background" aria-hidden>
          <path fill="currentColor" d="M0 0 H400 V6 C300 26 120 22 0 8 Z" />
        </svg>

        <div className="relative h-[560px] overflow-hidden md:h-[520px]">
          <img
            src={heroImage}
            alt="A happy rescued dog lying in the grass beside a tabby kitten"
            className="absolute inset-0 size-full object-cover object-[20%_center]"
            width={1600}
            height={1067}
          />
          <div className="absolute inset-0 bg-hero-fade" />

          <div className="relative mx-auto flex h-full max-w-6xl items-end px-5 pb-16 md:items-center md:justify-end md:pb-0">
            <div className="max-w-sm text-center text-jungle-foreground md:text-right">
              <h1 className="font-script text-6xl leading-[0.9] font-bold text-shadow-soft md:text-7xl">
                Find your new best friend.
                <Heart className="ml-2 inline size-9 animate-wiggle fill-primary text-primary" aria-hidden />
              </h1>
              <p className="mt-4 text-lg font-semibold text-shadow-soft">
                Connecting rescued animals with loving families in Ojochal, Costa Rica.
              </p>
              <Button asChild variant="cta" size="xl" className="mt-6">
                <Link to="/adopt">
                  <Sparkles aria-hidden />
                  Meet your match
                  <PawPrint aria-hidden className="fill-primary-foreground" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <svg viewBox="0 0 400 30" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-8 w-full text-background" aria-hidden>
          <path fill="currentColor" d="M0 30 V14 C90 30 220 30 400 0 V30 Z" />
        </svg>
      </section>

      <section className="relative mx-auto max-w-3xl px-5 pt-4">
        <PawPrint className="absolute -top-6 right-6 size-14 rotate-12 fill-accent text-accent" aria-hidden />
        <ul className="space-y-4">
          {actions.map(({ to, title, text, icon: Icon }) => (
            <li key={to}>
              <Link to={to} className="action-card p-4 md:p-6">
                <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-secondary md:size-24">
                  <Icon className="size-11 text-foreground md:size-12" strokeWidth={1.6} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 font-brand text-2xl font-bold text-foreground">
                    <PawPrint className="size-5 shrink-0 fill-foreground" aria-hidden />
                    {title}
                  </span>
                  <span className="mt-1 block text-muted-foreground">{text}</span>
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary">
                  <ChevronRight className="size-5 text-foreground" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <DonationSection />
    </>
  );
}
