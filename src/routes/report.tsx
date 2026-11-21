import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { PageIntro } from "@/components/site/page-intro";
import { Field, inputClass, textareaClass } from "@/components/site/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { strayReportSchema, submitStrayReport, toFieldErrors, type FieldErrors } from "@/lib/submissions";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Report a Stray — PawMatch Ojochal" },
      { name: "description", content: "Seen a homeless, hurt or lost animal in Ojochal? Tell us where so our rescue team can help." },
      { property: "og:title", content: "Report a Stray — PawMatch Ojochal" },
      { property: "og:description", content: "Seen a homeless animal in Ojochal? Tell us where so we can help." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportPage,
});

const animalOptions = [
  { value: "dog", label: "🐶 Dog" },
  { value: "cat", label: "🐱 Cat" },
  { value: "other", label: "🐾 Other" },
] as const;

const urgencyOptions = [
  { value: "injured", label: "Injured" },
  { value: "sick", label: "Looks sick or thin" },
  { value: "puppies_kittens", label: "Puppies or kittens" },
  { value: "healthy", label: "Seems healthy" },
] as const;

function ChoiceGroup<T extends string>({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-full border px-4 py-2 font-brand font-semibold transition-colors",
            value === o.value
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-popover text-foreground hover:bg-secondary",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ReportPage() {
  const [animal, setAnimal] = useState<(typeof animalOptions)[number]["value"]>("dog");
  const [urgency, setUrgency] = useState<(typeof urgencyOptions)[number]["value"]>("healthy");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = strayReportSchema.safeParse({
      location: fd.get("location"),
      animal_type: animal,
      urgency,
      description: fd.get("description"),
      reporter_name: fd.get("reporter_name") || undefined,
      reporter_contact: fd.get("reporter_contact"),
    });
    if (!parsed.success) return setErrors(toFieldErrors(parsed.error));
    setErrors({});
    setFailed(false);
    setSending(true);
    try {
      await submitStrayReport(parsed.data);
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-5">
      <PageIntro title="Report a Stray" script="Every animal deserves help">
        Seen a homeless, hurt or lost animal around Ojochal? Tell us where and we'll do our best to help.
      </PageIntro>

      {sent ? (
        <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-card">
          <CheckCircle2 className="mx-auto size-14 text-primary" aria-hidden />
          <h2 className="mt-3 text-3xl font-bold text-foreground">Thank you for caring!</h2>
          <p className="mt-2 text-muted-foreground">We got your report and our team will look into it.</p>
          <Button variant="soft" className="mt-5 h-11 px-6" onClick={() => setSent(false)}>
            Report another animal
          </Button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-card md:p-8">
          <Field id="animal" label="What kind of animal?">
            <ChoiceGroup name="Animal" options={animalOptions} value={animal} onChange={setAnimal} />
          </Field>
          <Field id="urgency" label="How is it doing?">
            <ChoiceGroup name="Condition" options={urgencyOptions} value={urgency} onChange={setUrgency} />
          </Field>
          <Field id="location" label="Where did you see it?" error={errors["location"]}>
            <Input
              id="location"
              name="location"
              placeholder="e.g. Near the Ojochal football field"
              className={inputClass}
            />
          </Field>
          <Field id="description" label="Describe the animal" error={errors["description"]}>
            <Textarea
              id="description"
              name="description"
              placeholder="Color, size, collar, how it's behaving…"
              className={textareaClass}
            />
          </Field>
          <div className="grid gap-5 md:grid-cols-2">
            <Field id="reporter_name" label="Your name" hint="(optional)">
              <Input id="reporter_name" name="reporter_name" autoComplete="name" className={inputClass} />
            </Field>
            <Field id="reporter_contact" label="Phone or email" error={errors["reporter_contact"]}>
              <Input id="reporter_contact" name="reporter_contact" className={inputClass} />
            </Field>
          </div>
          {failed && <p className="font-semibold text-destructive">Sorry, that didn't send. Please try again.</p>}
          <Button type="submit" variant="cta" size="xl" className="w-full" disabled={sending}>
            {sending ? "Sending…" : "Send report"}
          </Button>
        </form>
      )}
    </div>
  );
}
