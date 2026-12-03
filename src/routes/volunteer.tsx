import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Car, CheckCircle2, Footprints, Home, Megaphone, Stethoscope } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PageIntro } from "@/components/site/page-intro";
import { Field, inputClass, textareaClass } from "@/components/site/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitVolunteerRequest } from "@/lib/requests.functions";
import { cn } from "@/lib/utils";
import { toFieldErrors, volunteerSchema, type FieldErrors } from "@/lib/submissions";

export const Route = createFileRoute("/volunteer")({
  head: () => ({
    meta: [
      { title: "Become a Volunteer — PawMatch Ojochal" },
      { name: "description", content: "Foster, walk dogs, drive to the vet or spread the word. Volunteer with PawMatch in Ojochal, Costa Rica." },
      { property: "og:title", content: "Become a Volunteer — PawMatch Ojochal" },
      { property: "og:description", content: "Your time can make a difference for homeless animals in Ojochal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VolunteerPage,
});

const ways = [
  { value: "foster", label: "Foster a pet at home", icon: Home },
  { value: "walks", label: "Walk & socialize dogs", icon: Footprints },
  { value: "transport", label: "Drive pets to the vet", icon: Car },
  { value: "vet_care", label: "Help at care days", icon: Stethoscope },
  { value: "outreach", label: "Spread the word", icon: Megaphone },
] as const;

function VolunteerPage() {
  const [picked, setPicked] = useState<string[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const sendVolunteer = useServerFn(submitVolunteerRequest);

  function toggle(v: string) {
    setPicked((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = volunteerSchema.safeParse({
      full_name: fd.get("full_name"),
      email: fd.get("email"),
      phone: fd.get("phone") || undefined,
      help_with: picked,
      availability: fd.get("availability") || undefined,
      message: fd.get("message") || undefined,
    });
    if (!parsed.success) return setErrors(toFieldErrors(parsed.error));
    setErrors({});
    setFailed(false);
    setSending(true);
    try {
      await sendVolunteer({ data: parsed.data });
      toast.success("Welcome to the pack!", {
        description: "Thanks for signing up — we'll be in touch soon.",
      });
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-5">
      <PageIntro title="Become a Volunteer" script="Your time can make a difference!">
        Whether you live in Ojochal or are just visiting, there's a way for you to help animals in need.
      </PageIntro>

      {sent ? (
        <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-card">
          <CheckCircle2 className="mx-auto size-14 text-primary" aria-hidden />
          <h2 className="mt-3 text-3xl font-bold text-foreground">Welcome to the pack!</h2>
          <p className="mt-2 text-muted-foreground">Thanks for signing up. We'll be in touch soon.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-card md:p-8">
          <Field id="help_with" label="How would you like to help?" error={errors["help_with"]}>
            <div className="grid gap-2 sm:grid-cols-2">
              {ways.map(({ value, label, icon: Icon }) => {
                const on = picked.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(value)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-4 py-3 text-left font-semibold transition-colors",
                      on
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-popover text-foreground hover:bg-secondary",
                    )}
                  >
                    <Icon className="size-5 shrink-0" aria-hidden />
                    {label}
                  </button>
                );
              })}
            </div>
          </Field>
          <div className="grid gap-5 md:grid-cols-2">
            <Field id="full_name" label="Your name" error={errors["full_name"]}>
              <Input id="full_name" name="full_name" autoComplete="name" className={inputClass} />
            </Field>
            <Field id="email" label="Email" error={errors["email"]}>
              <Input id="email" name="email" type="email" autoComplete="email" className={inputClass} />
            </Field>
          </div>
          <Field id="phone" label="Phone / WhatsApp" hint="(optional)">
            <Input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
          </Field>
          <Field id="availability" label="When are you available?" hint="(optional)">
            <Input id="availability" name="availability" placeholder="e.g. Weekend mornings" className={inputClass} />
          </Field>
          <Field id="message" label="Anything else?" hint="(optional)">
            <Textarea id="message" name="message" className={textareaClass} />
          </Field>
          {failed && <p className="font-semibold text-destructive">Sorry, that didn't send. Please try again.</p>}
          <Button type="submit" variant="cta" size="xl" className="w-full" disabled={sending}>
            {sending ? "Sending…" : "Sign me up"}
          </Button>
        </form>
      )}
    </div>
  );
}
