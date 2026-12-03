import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => (v ? v : null));

export const adoptionSchema = z.object({
  pet_name: z.string().trim().min(1).max(100),
  full_name: z.string().trim().min(1, "Please tell us your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: optionalText(40),
  message: optionalText(2000),
});

export const strayPhotoSchema = z.object({
  dataBase64: z.string().min(1).max(6_000_000),
  mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  filename: z.string().trim().min(1).max(120),
});

export type StrayPhotoInput = z.infer<typeof strayPhotoSchema>;

export const strayReportSchema = z.object({
  location: z.string().trim().min(3, "Where did you see the animal?").max(300),
  animal_type: z.enum(["dog", "cat", "other"]),
  urgency: z.enum(["injured", "sick", "healthy", "puppies_kittens"]),
  description: z.string().trim().min(5, "A few words help us find them").max(2000),
  reporter_name: optionalText(100),
  reporter_email: z.string().trim().email("Please enter a valid email").max(255),
  reporter_phone: optionalText(40),
  photo: strayPhotoSchema.nullish().transform((v) => v ?? null),
});

export const volunteerSchema = z.object({
  full_name: z.string().trim().min(1, "Please tell us your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: optionalText(40),
  help_with: z.array(z.string().max(50)).min(1, "Pick at least one way to help").max(10),
  availability: optionalText(300),
  message: optionalText(2000),
});

export type FieldErrors = Record<string, string>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
