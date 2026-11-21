import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : null));

export const adoptionSchema = z.object({
  pet_name: z.string().trim().min(1).max(100),
  full_name: z.string().trim().min(1, "Please tell us your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: optionalText(40),
  message: optionalText(2000),
});

export const strayReportSchema = z.object({
  location: z.string().trim().min(3, "Where did you see the animal?").max(300),
  animal_type: z.enum(["dog", "cat", "other"]),
  urgency: z.enum(["injured", "sick", "healthy", "puppies_kittens"]),
  description: z.string().trim().min(5, "A few words help us find them").max(2000),
  reporter_name: optionalText(100),
  reporter_contact: z.string().trim().min(3, "How can we reach you?").max(255),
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

export async function submitAdoption(data: z.output<typeof adoptionSchema>) {
  const { error } = await supabase.from("adoption_requests").insert(data);
  if (error) throw error;
}

export async function submitStrayReport(data: z.output<typeof strayReportSchema>) {
  const { error } = await supabase.from("stray_reports").insert(data);
  if (error) throw error;
}

export async function submitVolunteer(data: z.output<typeof volunteerSchema>) {
  const { error } = await supabase.from("volunteer_signups").insert(data);
  if (error) throw error;
}
