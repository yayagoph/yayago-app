import type { FamilyProfile } from "./types";

export function emptyFamilyProfile(): FamilyProfile {
  return {
    parentName: "",
    area: "Lahug",
    children: [{ name: "", age: 1, allergies: "" }],
    emergencyContact: { name: "", relationship: "", phone: "" },
    preferredBookingType: "one-time",
    scheduleNotes: "",
    specialNeeds: "",
  };
}

/** Returns "+639XXXXXXXXX" for a valid Philippine mobile number, otherwise null. */
export function normalizePhone(input: string): string | null {
  const digits = input.replace(/[^\d]/g, "");
  const match = digits.match(/^(?:0|63)(9\d{9})$/);
  return match ? `+63${match[1]}` : null;
}

/** Error messages keyed by field. Child fields use `child-<index>-<field>`. */
export function validateFamilyProfile(
  p: FamilyProfile,
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!p.parentName.trim()) errors.parentName = "Tell us your name.";

  if (p.children.length === 0) errors.children = "Add at least one child.";
  p.children.forEach((c, i) => {
    if (!c.name.trim())
      errors[`child-${i}-name`] = "Add your child's name or nickname.";
    if (!Number.isInteger(c.age) || c.age < 0 || c.age > 17) {
      errors[`child-${i}-age`] = "Age should be 0 to 17.";
    }
  });

  if (!p.emergencyContact.name.trim())
    errors.emergencyName = "Add an emergency contact.";
  if (!normalizePhone(p.emergencyContact.phone)) {
    errors.emergencyPhone = "Use a PH mobile number, e.g. 0917 123 4567.";
  }
  return errors;
}
