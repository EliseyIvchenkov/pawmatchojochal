import { describe, expect, it } from "vitest";
import {
  ADOPTION_EMAIL_SUBJECT,
  OWNER_NOTIFICATION_EMAIL,
  STRAY_REPORT_EMAIL_SUBJECT,
  VOLUNTEER_EMAIL_SUBJECT,
  buildAdoptionNotificationBody,
  buildStrayReportNotificationBody,
  buildVolunteerNotificationBody,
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

  it("builds a stray report notification with email, optional phone, and photo notice", () => {
    const body = buildStrayReportNotificationBody({
      animalType: "dog",
      urgency: "injured",
      location: "Near the Ojochal football field",
      description: "Small brown dog limping",
      reporterName: "Carlos",
      reporterEmail: "carlos@example.com",
      reporterPhone: "+506 8888 5678",
      hasPhoto: true,
      submittedAt: new Date("2026-12-03T00:00:00Z"),
    });

    expect(body).toContain("new PawMatch stray report has arrived");
    expect(body).toContain("Animal: Dog");
    expect(body).toContain("Condition: Injured");
    expect(body).toContain("Email: carlos@example.com");
    expect(body).toContain("Phone / WhatsApp: +506 8888 5678");
    expect(body).toContain("Photo: Attached to this email");
  });

  it("omits phone and photo lines from stray report when not entered", () => {
    const body = buildStrayReportNotificationBody({
      animalType: "cat",
      urgency: "healthy",
      location: "Main road",
      description: "Orange tabby",
      reporterEmail: "ana@example.com",
      reporterPhone: null,
      hasPhoto: false,
      submittedAt: new Date("2026-12-03T00:00:00Z"),
    });

    expect(body).toContain("Email: ana@example.com");
    expect(body).not.toContain("Phone / WhatsApp:");
    expect(body).not.toContain("Photo:");
  });

  it("builds a volunteer notification with email, optional phone, and selected help ways", () => {
    const body = buildVolunteerNotificationBody({
      fullName: "Sofia Mendez",
      email: "sofia@example.com",
      phone: "+506 8777 1111",
      helpWith: ["foster", "walks"],
      availability: "Weekends",
      message: "Happy to help!",
      submittedAt: new Date("2026-12-03T00:00:00Z"),
    });

    expect(body).toContain("new PawMatch volunteer signup has arrived");
    expect(body).toContain("Volunteer: Sofia Mendez");
    expect(body).toContain("Email: sofia@example.com");
    expect(body).toContain("Phone / WhatsApp: +506 8777 1111");
    expect(body).toContain("Foster a pet at home, Walk & socialize dogs");
  });

  it("builds a multipart Gmail message when a stray photo attachment is included", () => {
    const raw = createRawGmailMessage({
      to: OWNER_NOTIFICATION_EMAIL,
      subject: STRAY_REPORT_EMAIL_SUBJECT,
      body: "Stray report body",
      attachment: {
        filename: "stray-dog.jpg",
        mimeType: "image/jpeg",
        dataBase64: "AQIDBA==",
      },
    });

    const decoded = decodeBase64Url(raw);
    expect(decoded).toContain("To: eliseysigma583@gmail.com");
    expect(decoded).toContain('Content-Type: multipart/mixed; boundary="pawmatch_mixed_boundary_v1"');
    expect(decoded).toContain('Content-Type: image/jpeg; name="stray-dog.jpg"');
    expect(decoded).toContain('Content-Disposition: attachment; filename="stray-dog.jpg"');
    expect(decoded).toContain("AQIDBA==");
    expect(VOLUNTEER_EMAIL_SUBJECT).toContain("Volunteer");
  });
});