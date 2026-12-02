export const OWNER_NOTIFICATION_EMAIL = "eliseysigma583@gmail.com";
export const ADOPTION_EMAIL_SUBJECT = "🐾 New PawMatch Adoption Request!";

const sanitizeHeaderValue = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

const encodeUtf8Base64 = (input: string): string =>
  btoa(Array.from(new TextEncoder().encode(input), (byte) => String.fromCharCode(byte)).join(""));

const encodeMimeHeader = (value: string): string => {
  const clean = sanitizeHeaderValue(value);
  return /^[\x20-\x7E]*$/.test(clean) ? clean : `=?UTF-8?B?${encodeUtf8Base64(clean)}?=`;
};

export function formatRequestDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Costa_Rica",
  });
}

export function buildAdoptionNotificationBody(params: {
  petName: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone?: string | null;
  submittedAt: Date;
}): string {
  const dateStr = formatRequestDate(params.submittedAt);
  return [
    "A new PawMatch adoption request has arrived!",
    "",
    `Pet: ${params.petName}`,
    `Applicant: ${params.applicantName}`,
    `Email: ${params.applicantEmail}`,
    ...(params.applicantPhone?.trim() ? [`Phone / WhatsApp: ${params.applicantPhone.trim()}`] : []),
    `Date: ${dateStr}`,
    "",
    "Full details are saved safely in your PawMatch database (adoption_requests).",
  ].join("\n");
}

export function createRawGmailMessage(params: {
  to: string;
  subject: string;
  body: string;
}): string {
  const email = [
    `To: ${sanitizeHeaderValue(params.to)}`,
    `Subject: ${encodeMimeHeader(params.subject)}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "",
    params.body,
  ].join("\r\n");

  return encodeUtf8Base64(email).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}