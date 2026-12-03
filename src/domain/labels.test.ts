import { describe, expect, it } from "vitest";
import { formatPeso, formatTime } from "./labels";

describe("formatTime", () => {
  it("formats 24h times as 12h with AM/PM", () => {
    expect(formatTime("00:15")).toBe("12:15 AM");
    expect(formatTime("09:00")).toBe("9:00 AM");
    expect(formatTime("12:00")).toBe("12:00 PM");
    expect(formatTime("13:30")).toBe("1:30 PM");
  });
});

describe("formatPeso", () => {
  it("formats whole pesos with the ₱ sign and thousands separator", () => {
    expect(formatPeso(10500)).toBe("₱10,500");
  });
});
