import { describe, expect, it } from "vitest";
import {
  emptyFamilyProfile,
  normalizePhone,
  validateFamilyProfile,
} from "./familyProfile";
import type { FamilyProfile } from "./types";

const valid: FamilyProfile = {
  parentName: "Sarah",
  area: "Lahug",
  children: [{ name: "Mika", age: 3, allergies: "" }],
  emergencyContact: {
    name: "Lola Nena",
    relationship: "Grandmother",
    phone: "0917 123 4567",
  },
  preferredBookingType: "stay-out",
  scheduleNotes: "",
  specialNeeds: "",
};

describe("validateFamilyProfile", () => {
  it("accepts a complete profile", () => {
    expect(validateFamilyProfile(valid)).toEqual({});
  });

  it("starts empty and invalid", () => {
    const errors = validateFamilyProfile(emptyFamilyProfile());
    expect(Object.keys(errors).sort()).toEqual([
      "child-0-name",
      "emergencyName",
      "emergencyPhone",
      "parentName",
    ]);
  });

  it("requires at least one child", () => {
    expect(
      validateFamilyProfile({ ...valid, children: [] }).children,
    ).toBeTruthy();
  });

  it("checks child ages are between 0 and 17", () => {
    const errors = validateFamilyProfile({
      ...valid,
      children: [{ name: "A", age: 18, allergies: "" }],
    });
    expect(errors["child-0-age"]).toBeTruthy();
  });

  it("requires a Philippine mobile number for the emergency contact", () => {
    const bad = {
      ...valid,
      emergencyContact: { ...valid.emergencyContact, phone: "12345" },
    };
    expect(validateFamilyProfile(bad).emergencyPhone).toMatch(/mobile/i);
  });
});

describe("normalizePhone", () => {
  it("accepts 09xx and +639xx forms", () => {
    expect(normalizePhone("0917 123 4567")).toBe("+639171234567");
    expect(normalizePhone("+63 917-123-4567")).toBe("+639171234567");
    expect(normalizePhone("639171234567")).toBe("+639171234567");
    expect(normalizePhone("0817 123 4567")).toBeNull();
  });
});
