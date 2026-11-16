import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isValidPhoneNumber, normalizePhoneNumber } from "../src/lib/validations/phone";
import { appointmentSchema, contactSchema } from "../src/lib/validations/forms";
import { serviceAdminSchema } from "../src/lib/validations/admin";

describe("Phone normalization", () => {
  it("normalizes Nigerian local 0xx numbers to +234", () => {
    assert.equal(normalizePhoneNumber("0803 123 4567"), "+2348031234567");
    assert.equal(normalizePhoneNumber("2348031234567"), "+2348031234567");
    assert.equal(isValidPhoneNumber("08031234567"), true);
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
      phone: "08031234567",
      email: "adaeze@example.com",
      preferredContact: "whatsapp",
      consentGiven: true,
      website: "",
      formLoadedAt: Date.now() - 5000,
    });
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.phone, "+2348031234567");
    }
  });

  it("rejects past dates and notes over 500 chars", () => {
    const result = appointmentSchema.safeParse({
      consultationType: "online",
      preferredDate: "2020-01-01",
      preferredTime: "evening",
      note: "a".repeat(501),
      fullName: "Test User",
      phone: "08031234567",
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
