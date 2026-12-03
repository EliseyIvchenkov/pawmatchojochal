import { createClient } from "@supabase/supabase-js";
import { createServerFn } from "@tanstack/react-start";
import type { Database } from "@/integrations/supabase/types";
import {
  OWNER_NOTIFICATION_EMAIL,
  STRAY_REPORT_EMAIL_SUBJECT,
  VOLUNTEER_EMAIL_SUBJECT,
  buildStrayReportNotificationBody,
  buildVolunteerNotificationBody,
  createRawGmailMessage,
  type GmailAttachment,
} from "@/lib/adoption-email";
import { strayReportSchema, volunteerSchema } from "@/lib/submissions";

const GMAIL_GATEWAY_URL = "https://connector-gateway.lovable.dev/google_mail/gmail/v1";
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export type NotificationSubmitResult = {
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

function decodeBase64Bytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function sendOwnerGmail(params: {
  subject: string;
  body: string;
  attachment?: GmailAttachment;
  logTag: string;
}): Promise<boolean> {
  const lovableApiKey = process.env["LOVABLE_API_KEY"];
  const googleMailApiKey = process.env["GOOGLE_MAIL_API_KEY"];
  if (!lovableApiKey || !googleMailApiKey) {
    console.error(`[${params.logTag}] Saved, but Gmail notification credentials are missing.`);
    return false;
  }

  const raw = createRawGmailMessage({
    to: OWNER_NOTIFICATION_EMAIL,
    subject: params.subject,
    body: params.body,
    ...(params.attachment ? { attachment: params.attachment } : {}),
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
      console.error(`[${params.logTag}] Saved, but Gmail notification failed [${response.status}]: ${errorBody}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error(`[${params.logTag}] Saved, but Gmail notification threw:`, error);
    return false;
  }
}

export const submitStrayReportRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => strayReportSchema.parse(input))
  .handler(async ({ data }): Promise<NotificationSubmitResult> => {
    let photoPath: string | null = null;
    let attachment: GmailAttachment | undefined;

    if (data.photo) {
      const bytes = decodeBase64Bytes(data.photo.dataBase64);
      if (bytes.byteLength > MAX_PHOTO_BYTES) {
        throw new Error("Photo is too large (max 5MB)");
      }
      const ext = data.photo.mimeType === "image/png" ? "png" : data.photo.mimeType === "image/webp" ? "webp" : "jpg";
      const storagePath = `${crypto.randomUUID()}.${ext}`;
      try {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error: uploadError } = await supabaseAdmin.storage
          .from("stray-photos")
          .upload(storagePath, bytes, { contentType: data.photo.mimeType, upsert: false });
        if (uploadError) {
          console.error("[stray-report] Photo storage upload failed:", uploadError.message);
        } else {
          photoPath = storagePath;
        }
      } catch (err) {
        console.error("[stray-report] Photo storage upload threw:", err);
      }
      attachment = {
        filename: data.photo.filename,
        mimeType: data.photo.mimeType,
        dataBase64: data.photo.dataBase64,
      };
    }

    const supabasePublic = createServerPublishableClient();
    const { error: insertError } = await supabasePublic.from("stray_reports").insert({
      animal_type: data.animal_type,
      urgency: data.urgency,
      location: data.location,
      description: data.description,
      reporter_name: data.reporter_name,
      reporter_contact: data.reporter_email,
      reporter_email: data.reporter_email,
      reporter_phone: data.reporter_phone,
      photo_path: photoPath,
    });
    if (insertError) {
      console.error("[stray-report] Failed to save stray report:", insertError.message);
      throw new Error("Could not save stray report");
    }

    const emailSent = await sendOwnerGmail({
      subject: STRAY_REPORT_EMAIL_SUBJECT,
      body: buildStrayReportNotificationBody({
        animalType: data.animal_type,
        urgency: data.urgency,
        location: data.location,
        description: data.description,
        reporterName: data.reporter_name,
        reporterEmail: data.reporter_email,
        reporterPhone: data.reporter_phone,
        hasPhoto: Boolean(attachment),
        submittedAt: new Date(),
      }),
      ...(attachment ? { attachment } : {}),
      logTag: "stray-report",
    });

    return { saved: true, emailSent };
  });

export const submitVolunteerRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => volunteerSchema.parse(input))
  .handler(async ({ data }): Promise<NotificationSubmitResult> => {
    const supabasePublic = createServerPublishableClient();
    const { error: insertError } = await supabasePublic.from("volunteer_signups").insert(data);
    if (insertError) {
      console.error("[volunteer] Failed to save volunteer signup:", insertError.message);
      throw new Error("Could not save volunteer signup");
    }

    const emailSent = await sendOwnerGmail({
      subject: VOLUNTEER_EMAIL_SUBJECT,
      body: buildVolunteerNotificationBody({
        fullName: data.full_name,
        email: data.email,
        phone: data.phone,
        helpWith: data.help_with,
        availability: data.availability,
        message: data.message,
        submittedAt: new Date(),
      }),
      logTag: "volunteer",
    });

    return { saved: true, emailSent };
  });