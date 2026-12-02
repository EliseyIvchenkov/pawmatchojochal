import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Heart, PawPrint } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PageIntro } from "@/components/site/page-intro";
import { Field, inputClass, textareaClass } from "@/components/site/field";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitAdoptionRequest } from "@/lib/adoption.functions";
import { pets, type Pet } from "@/lib/pets";
import { adoptionSchema, toFieldErrors, type FieldErrors } from "@/lib/submissions";

export const Route = createFileRoute("/adopt")({
  head: () => ({
    meta: [
      { title: "Adopt a Pet — PawMatch Ojochal" },
      { name: "description", content: "Meet rescued dogs and cats in Ojochal, Costa Rica who are looking for their forever home." },
      { property: "og:title", content: "Adopt a Pet — PawMatch Ojochal" },
      { property: "og:description", content: "Meet rescued dogs and cats in Ojochal looking for a forever home." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdoptPage,
});

type Filter = "all" | "dog" | "cat";

function AdoptPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [chosen, setChosen] = useState<Pet | null>(null);
  const shown = pets.filter((p) => filter === "all" || p.species === filter);

  return (
    <div className="mx-auto max-w-6xl px-5">
      <PageIntro title="Adopt a Pet" script="Waiting for a forever home">
        Every one of these friends was rescued from the streets of Ojochal. Tap a pet to ask about adopting.
      </PageIntro>

      <div className="mb-6 flex justify-center gap-2" role="group" aria-label="Filter pets">
        {(["all", "dog", "cat"] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "cta" : "soft"}
            size="sm"
            className="h-9 px-5 text-base"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
          >
            {f === "all" ? "Everyone" : f === "dog" ? "Dogs" : "Cats"}
          </Button>
        ))}
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((pet) => (
          <li key={pet.id} className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <div className="aspect-square overflow-hidden">
              <img
                src={pet.photo}
                alt={`${pet.name}, a ${pet.age ? `${pet.age} old ` : ""}${pet.species}`}
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-2xl font-bold text-foreground">{pet.name}</h2>
                <span className="text-sm font-semibold text-muted-foreground">
                  {[pet.sex, pet.age].filter(Boolean).join(" · ")}
                </span>
              </div>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {pet.traits.map((t) => (
                  <li key={t} className="rounded-full bg-secondary px-3 py-0.5 text-xs font-bold text-secondary-foreground">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted-foreground">{pet.story}</p>
              <Button variant="cta" className="mt-4 h-11 w-full" onClick={() => setChosen(pet)}>
                <Heart aria-hidden /> Adopt {pet.name}
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <Dialog open={chosen !== null} onOpenChange={(o) => !o && setChosen(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border-border bg-background">
          {chosen && <AdoptionForm pet={chosen} onDone={() => setChosen(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function AdoptionForm({ pet, onDone }: { pet: Pet; onDone: () => void }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const sendAdoption = useServerFn(submitAdoptionRequest);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = adoptionSchema.safeParse({
      pet_name: pet.name,
      full_name: fd.get("full_name"),
      email: fd.get("email"),
      phone: fd.get("phone") || undefined,
      message: fd.get("message") || undefined,
    });
    if (!parsed.success) return setErrors(toFieldErrors(parsed.error));
    setErrors({});
    setSending(true);
    try {
      await sendAdoption({ data: parsed.data });
      toast.success(`Thank you! We got your request for ${pet.name}.`, {
        description: "Our team will get back to you soon.",
      });
      onDone();
    } catch {
      toast.error("Sorry, that didn't send. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2 font-brand text-2xl text-foreground">
          <PawPrint className="size-6 fill-primary" aria-hidden /> Adopt {pet.name}
        </DialogTitle>
        <DialogDescription>Tell us a little about you and your home.</DialogDescription>
      </DialogHeader>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <Field id="full_name" label="Your name" error={errors["full_name"]}>
          <Input id="full_name" name="full_name" autoComplete="name" className={inputClass} />
        </Field>
        <Field id="email" label="Email" error={errors["email"]}>
          <Input id="email" name="email" type="email" autoComplete="email" className={inputClass} />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" hint="(optional)" error={errors["phone"]}>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </Field>
        <Field id="message" label={`Why ${pet.name}?`} hint="(optional)" error={errors["message"]}>
          <Textarea
            id="message"
            name="message"
            placeholder="Tell us about your home, garden, other pets…"
            className={textareaClass}
          />
        </Field>
        <Button type="submit" variant="cta" size="xl" className="w-full" disabled={sending}>
          {sending ? "Sending…" : "Send my request"}
        </Button>
      </form>
    </>
  );
}
