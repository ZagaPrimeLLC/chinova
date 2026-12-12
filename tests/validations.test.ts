import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isValidPhoneNumber, normalizePhoneNumber } from "../src/lib/validations/phone";
import { appointmentSchema, contactSchema } from "../src/lib/validations/forms";
import { serviceAdminSchema } from "../src/lib/validations/admin";

describe("Phone normalization", () => {
  it("normalizes US numbers to +1", () => {
    assert.equal(normalizePhoneNumber("(973) 555-0123"), "+19735550123");
    assert.equal(normalizePhoneNumber("1 973 555 0123"), "+19735550123");
    assert.equal(isValidPhoneNumber("9735550123"), true);
  });

  it("allows valid international numbers", () => {
    assert.equal(normalizePhoneNumber("+1 (415) 890-4122"), "+14158904122");
    assert.equal(isValidPhoneNumber("+44 20 7946 0958"), true);
  });
});

describe("appointmentSchema", () => {
  const futureDate = "2099-12-31";

  it("accepts a valid appointment request", () => {
    const result = appointmentSchema.safeParse({
      consultationType: "in_person",
      preferredDate: futureDate,
      preferredTime: "morning",
      note: "Looking for an initial consultation.",
      fullName: "Adaeze Okafor",
      phone: "973-555-0123",
      email: "adaeze@example.com",
      preferredContact: "whatsapp",
      consentGiven: true,
      website: "",
      formLoadedAt: Date.now() - 5000,
    });
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.phone, "+19735550123");
    }
  });

  it("rejects past dates and notes over 500 chars", () => {
    const result = appointmentSchema.safeParse({
      consultationType: "online",
      preferredDate: "2020-01-01",
      preferredTime: "evening",
      note: "a".repeat(501),
      fullName: "Test User",
      phone: "973-555-0123",
      email: "test@example.com",
      preferredContact: "email",
      consentGiven: false,
      website: "",
      formLoadedAt: Date.now() - 5000,
    });
    assert.equal(result.success, false);
  });
});

describe("contactSchema & serviceAdminSchema", () => {
  it("validates contact messages", () => {
    const ok = contactSchema.safeParse({
      name: "Chidi",
      email: "chidi@example.com",
      phone: "",
      subject: "Practice hours",
      message: "Could you confirm weekend availability?",
      website: "",
      formLoadedAt: Date.now() - 5000,
    });
    assert.equal(ok.success, true);
  });

  it("enforces slug format in serviceAdminSchema", () => {
    const bad = serviceAdminSchema.safeParse({
      slug: "Invalid Slug!",
      title: "Test Service",
      shortDescription: "A short description that is valid.",
      body: "Body content in markdown format.",
      sortOrder: 1,
      isPublished: true,
    });
    assert.equal(bad.success, false);
  });
});
