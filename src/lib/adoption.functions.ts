import { createClient } from "@supabase/supabase-js";
import { createServerFn } from "@tanstack/react-start";
import type { Database } from "@/integrations/supabase/types";
import {
  ADOPTION_EMAIL_SUBJECT,
  OWNER_NOTIFICATION_EMAIL,
  buildAdoptionNotificationBody,
  createRawGmailMessage,
} from "@/lib/adoption-email";
import { adoptionSchema } from "@/lib/submissions";

const GMAIL_GATEWAY_URL = "https://connector-gateway.lovable.dev/google_mail/gmail/v1";

export type AdoptionSubmitResult = {
  saved: true;
  emailSent: boolean;
};

function createServerPublishableClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) {
    throw new Error("Missing server database configuration");
  }
  return createClient<Database>(url, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export const submitAdoptionRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => adoptionSchema.parse(input))
  .handler(async ({ data }): Promise<AdoptionSubmitResult> => {
    const supabasePublic = createServerPublishableClient();
    const { error: insertError } = await supabasePublic.from("adoption_requests").insert(data);
    if (insertError) {
      console.error("[adoption] Failed to save adoption request:", insertError.message);
      throw new Error("Could not save adoption request");
    }

    const lovableApiKey = process.env["LOVABLE_API_KEY"];
    const googleMailApiKey = process.env["GOOGLE_MAIL_API_KEY"];
    if (!lovableApiKey || !googleMailApiKey) {
      console.error("[adoption] Adoption request saved, but Gmail notification credentials are missing.");
      return { saved: true, emailSent: false };
    }

    const raw = createRawGmailMessage({
      to: OWNER_NOTIFICATION_EMAIL,
      subject: ADOPTION_EMAIL_SUBJECT,
      body: buildAdoptionNotificationBody({
        petName: data.pet_name,
        applicantName: data.full_name,
        applicantEmail: data.email,
        applicantPhone: data.phone,
        submittedAt: new Date(),
      }),
    });

    try {
      const response = await fetch(`${GMAIL_GATEWAY_URL}/users/me/messages/send`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${lovableApiKey}`,
          "X-Connection-Api-Key": googleMailApiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ raw }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        console.error(
          `[adoption] Adoption request saved, but Gmail notification failed [${response.status}]: ${errorBody}`,
        );
        return { saved: true, emailSent: false };
      }

      return { saved: true, emailSent: true };
    } catch (error) {
      console.error("[adoption] Adoption request saved, but Gmail notification threw:", error);
      return { saved: true, emailSent: false };
    }
  });