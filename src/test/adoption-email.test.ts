import { describe, expect, it } from "vitest";
import {
  ADOPTION_EMAIL_SUBJECT,
  OWNER_NOTIFICATION_EMAIL,
  buildAdoptionNotificationBody,
  createRawGmailMessage,
} from "@/lib/adoption-email";

function decodeBase64Url(input: string): string {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

describe("adoption notification email", () => {
  it("includes pet name, applicant name, date, and arrival notice", () => {
    const body = buildAdoptionNotificationBody({
      petName: "Canela",
      applicantName: "Maria Lopez",
      applicantEmail: "maria@example.com",
      submittedAt: new Date("2026-11-29T18:00:00Z"),
    });

    expect(body).toContain("new PawMatch adoption request has arrived");
    expect(body).toContain("Canela");
    expect(body).toContain("Maria Lopez");
    expect(body).toContain("November 29, 2026");
  });

  it("includes the applicant email so the owner can reply", () => {
    const body = buildAdoptionNotificationBody({
      petName: "Canela",
      applicantName: "Maria Lopez",
      applicantEmail: "maria@example.com",
      submittedAt: new Date("2026-12-02T01:00:00Z"),
    });
    expect(body).toContain("Email: maria@example.com");
  });

  it("includes the phone number when provided", () => {
    const body = buildAdoptionNotificationBody({
      petName: "Canela",
      applicantName: "Maria Lopez",
      applicantEmail: "maria@example.com",
      applicantPhone: "+506 8888 1234",
      submittedAt: new Date("2026-12-02T01:00:00Z"),
    });
    expect(body).toContain("Phone / WhatsApp: +506 8888 1234");
  });

  it.each([undefined, null, "", "   "])("omits the phone line when not entered (%s)", (phone) => {
    const body = buildAdoptionNotificationBody({
      petName: "Canela",
      applicantName: "Maria Lopez",
      applicantEmail: "maria@example.com",
      ...(phone !== undefined ? { applicantPhone: phone } : {}),
      submittedAt: new Date("2026-12-02T01:00:00Z"),
    });
    expect(body).not.toContain("Phone / WhatsApp:");
  });

  it("builds a valid base64url RFC 2822 message addressed to the owner with UTF-8 encoded subject", () => {
    const raw = createRawGmailMessage({
      to: OWNER_NOTIFICATION_EMAIL,
      subject: ADOPTION_EMAIL_SUBJECT,
      body: "Test body",
    });

    expect(raw).not.toMatch(/[+/=]/);
    const decoded = decodeBase64Url(raw);
    expect(decoded).toContain("To: eliseysigma583@gmail.com");
    expect(decoded).toContain("Subject: =?UTF-8?B?");
    expect(decoded).toContain('Content-Type: text/plain; charset="UTF-8"');
    expect(decoded).toContain("\r\n\r\nTest body");
  });
});