export const OWNER_NOTIFICATION_EMAIL = "eliseysigma583@gmail.com";
export const ADOPTION_EMAIL_SUBJECT = "🐾 New PawMatch Adoption Request!";
export const STRAY_REPORT_EMAIL_SUBJECT = "🐾 New PawMatch Stray Report!";
export const VOLUNTEER_EMAIL_SUBJECT = "🐾 New PawMatch Volunteer Signup!";

const ANIMAL_LABELS: Record<string, string> = {
  dog: "Dog",
  cat: "Cat",
  other: "Other",
};

const URGENCY_LABELS: Record<string, string> = {
  injured: "Injured",
  sick: "Looks sick or thin",
  puppies_kittens: "Puppies or kittens",
  healthy: "Seems healthy",
};

const VOLUNTEER_WAY_LABELS: Record<string, string> = {
  foster: "Foster a pet at home",
  walks: "Walk & socialize dogs",
  transport: "Drive pets to the vet",
  vet_care: "Help at care days",
  outreach: "Spread the word",
};

const sanitizeHeaderValue = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

const sanitizeFilename = (value: string) =>
  value.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80) || "stray-photo.jpg";

const bytesToBase64 = (bytes: Uint8Array): string => {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
};

const encodeUtf8Base64 = (input: string): string => bytesToBase64(new TextEncoder().encode(input));

const wrapBase64 = (b64: string): string => b64.replace(/.{1,76}/g, "$&\r\n").trimEnd();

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

export function buildStrayReportNotificationBody(params: {
  animalType: string;
  urgency: string;
  location: string;
  description: string;
  reporterName?: string | null;
  reporterEmail: string;
  reporterPhone?: string | null;
  hasPhoto?: boolean;
  submittedAt: Date;
}): string {
  const dateStr = formatRequestDate(params.submittedAt);
  return [
    "A new PawMatch stray report has arrived!",
    "",
    `Animal: ${ANIMAL_LABELS[params.animalType] ?? params.animalType}`,
    `Condition: ${URGENCY_LABELS[params.urgency] ?? params.urgency}`,
    `Location: ${params.location}`,
    `Description: ${params.description}`,
    ...(params.reporterName?.trim() ? [`Reporter: ${params.reporterName.trim()}`] : []),
    `Email: ${params.reporterEmail}`,
    ...(params.reporterPhone?.trim() ? [`Phone / WhatsApp: ${params.reporterPhone.trim()}`] : []),
    ...(params.hasPhoto ? ["Photo: Attached to this email"] : []),
    `Date: ${dateStr}`,
    "",
    "Full details are saved safely in your PawMatch database (stray_reports).",
  ].join("\n");
}

export function buildVolunteerNotificationBody(params: {
  fullName: string;
  email: string;
  phone?: string | null;
  helpWith: string[];
  availability?: string | null;
  message?: string | null;
  submittedAt: Date;
}): string {
  const dateStr = formatRequestDate(params.submittedAt);
  const ways = params.helpWith.map((w) => VOLUNTEER_WAY_LABELS[w] ?? w).join(", ");
  return [
    "A new PawMatch volunteer signup has arrived!",
    "",
    `Volunteer: ${params.fullName}`,
    `Email: ${params.email}`,
    ...(params.phone?.trim() ? [`Phone / WhatsApp: ${params.phone.trim()}`] : []),
    `Wants to help with: ${ways}`,
    ...(params.availability?.trim() ? [`Availability: ${params.availability.trim()}`] : []),
    ...(params.message?.trim() ? [`Message: ${params.message.trim()}`] : []),
    `Date: ${dateStr}`,
    "",
    "Full details are saved safely in your PawMatch database (volunteer_signups).",
  ].join("\n");
}

export type GmailAttachment = {
  filename: string;
  mimeType: string;
  dataBase64: string;
};

export function createRawGmailMessage(params: {
  to: string;
  subject: string;
  body: string;
  attachment?: GmailAttachment;
}): string {
  const headers = [
    `To: ${sanitizeHeaderValue(params.to)}`,
    `Subject: ${encodeMimeHeader(params.subject)}`,
    "MIME-Version: 1.0",
  ];

  let email: string;
  if (!params.attachment) {
    email = [...headers, 'Content-Type: text/plain; charset="UTF-8"', "", params.body].join("\r\n");
  } else {
    const boundary = "pawmatch_mixed_boundary_v1";
    const filename = sanitizeFilename(params.attachment.filename);
    const cleanBase64 = params.attachment.dataBase64.replace(/\s+/g, "");
    email = [
      ...headers,
      `Content-Type: multipart/mixed; boundary="${boundary}"`,
      "",
      `--${boundary}`,
      'Content-Type: text/plain; charset="UTF-8"',
      "Content-Transfer-Encoding: base64",
      "",
      wrapBase64(encodeUtf8Base64(params.body)),
      `--${boundary}`,
      `Content-Type: ${sanitizeHeaderValue(params.attachment.mimeType)}; name="${filename}"`,
      `Content-Disposition: attachment; filename="${filename}"`,
      "Content-Transfer-Encoding: base64",
      "",
      wrapBase64(cleanBase64),
      `--${boundary}--`,
    ].join("\r\n");
  }

  return encodeUtf8Base64(email).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}