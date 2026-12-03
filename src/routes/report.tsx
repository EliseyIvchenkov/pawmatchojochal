import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Camera, CheckCircle2, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { PageIntro } from "@/components/site/page-intro";
import { Field, inputClass, textareaClass } from "@/components/site/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitStrayReportRequest } from "@/lib/requests.functions";
import { cn } from "@/lib/utils";
import { strayReportSchema, toFieldErrors, type FieldErrors, type StrayPhotoInput } from "@/lib/submissions";

const MAX_INPUT_PHOTO_BYTES = 10 * 1024 * 1024;
const MAX_PHOTO_DIM = 1400;

async function preparePhoto(file: File): Promise<{ photo: StrayPhotoInput; previewUrl: string }> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose an image file (JPG, PNG, or WebP).");
  }
  if (file.size > MAX_INPUT_PHOTO_BYTES) {
    throw new Error("Please choose a photo under 10 MB.");
  }
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read that photo."));
    reader.readAsDataURL(file);
  });
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Could not load that image."));
    el.src = dataUrl;
  });
  const scale = Math.min(1, MAX_PHOTO_DIM / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not process that photo.");
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const outDataUrl = canvas.toDataURL("image/jpeg", 0.82);
  const dataBase64 = outDataUrl.split(",")[1] ?? "";
  const baseName = file.name.replace(/\.[^.]+$/, "") || "stray-photo";
  return {
    photo: { dataBase64, mimeType: "image/jpeg", filename: `${baseName}.jpg` },
    previewUrl: outDataUrl,
  };
}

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
  const [photo, setPhoto] = useState<StrayPhotoInput | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const sendReport = useServerFn(submitStrayReportRequest);

  async function onPickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(undefined);
    try {
      const prepared = await preparePhoto(file);
      setPhoto(prepared.photo);
      setPhotoPreview(prepared.previewUrl);
    } catch (err) {
      setPhoto(null);
      setPhotoPreview(null);
      setPhotoError(err instanceof Error ? err.message : "Could not attach that photo.");
    }
  }

  function clearPhoto() {
    setPhoto(null);
    setPhotoPreview(null);
    setPhotoError(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = strayReportSchema.safeParse({
      location: fd.get("location"),
      animal_type: animal,
      urgency,
      description: fd.get("description"),
      reporter_name: fd.get("reporter_name") || undefined,
      reporter_email: fd.get("reporter_email"),
      reporter_phone: fd.get("reporter_phone") || undefined,
      photo: photo ?? undefined,
    });
    if (!parsed.success) return setErrors(toFieldErrors(parsed.error));
    setErrors({});
    setFailed(false);
    setSending(true);
    try {
      await sendReport({ data: parsed.data });
      toast.success("Thank you! We got your stray report.", {
        description: "Our team has been notified and will look into it.",
      });
      clearPhoto();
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
          <Field id="photo" label="Photo of the animal" hint="(optional)" error={photoError}>
            <div>
              <input
                ref={fileInputRef}
                id="photo"
                name="photo"
                type="file"
                accept="image/*"
                onChange={onPickPhoto}
                className="sr-only"
              />
              {photoPreview ? (
                <div className="relative inline-block overflow-hidden rounded-2xl border border-border bg-popover">
                  <img src={photoPreview} alt="Selected animal preview" className="max-h-52 w-auto object-cover" />
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={clearPhoto}
                    className="absolute top-2 right-2 h-8 gap-1 rounded-full px-3"
                  >
                    <X className="size-4" aria-hidden /> Remove
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="soft"
                  className="h-11 gap-2 px-5"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="size-4" aria-hidden /> Add a photo
                </Button>
              )}
            </div>
          </Field>
          <div className="grid gap-5 md:grid-cols-2">
            <Field id="reporter_name" label="Your name" hint="(optional)" error={errors["reporter_name"]}>
              <Input id="reporter_name" name="reporter_name" autoComplete="name" className={inputClass} />
            </Field>
            <Field id="reporter_email" label="Email" error={errors["reporter_email"]}>
              <Input id="reporter_email" name="reporter_email" type="email" autoComplete="email" className={inputClass} />
            </Field>
          </div>
          <Field id="reporter_phone" label="Phone / WhatsApp" hint="(optional)" error={errors["reporter_phone"]}>
            <Input id="reporter_phone" name="reporter_phone" type="tel" autoComplete="tel" className={inputClass} />
          </Field>
          {failed && <p className="font-semibold text-destructive">Sorry, that didn't send. Please try again.</p>}
          <Button type="submit" variant="cta" size="xl" className="w-full" disabled={sending}>
            {sending ? "Sending…" : "Send report"}
          </Button>
        </form>
      )}
    </div>
  );
}
