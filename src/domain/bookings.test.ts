import { describe, expect, it } from "vitest";
import {
  canCancel,
  createBookingRequest,
  estimateOneTimeCost,
  priceForBookingType,
  validateBookingDraft,
  type BookingDraft,
} from "./bookings";
import type { Yaya } from "./types";

const yaya: Yaya = {
  id: "y1",
  name: "Ana",
  age: 30,
  gender: "Female",
  area: "Lahug",
  avatar: "/avatars/1.svg",
  bio: "",
  yearsExperience: 4,
  rates: { hourly: 150, daily: 600, monthly: 9000 },
  bookingTypes: ["one-time", "stay-out"],
  languages: ["Cebuano"],
  skills: [],
  badges: [],
  availableDays: ["Mon"],
  hours: "",
  rating: 4.8,
  reviewCount: 12,
};

const today = "2026-12-03";

const oneTime: BookingDraft = {
  type: "one-time",
  startDate: "2026-12-05",
  startTime: "09:00",
  endTime: "13:30",
  notes: "",
};

describe("validateBookingDraft", () => {
  it("accepts a complete one-time request", () => {
    expect(validateBookingDraft(oneTime, yaya, today)).toEqual({});
  });

  it("rejects a booking type the yaya does not offer", () => {
    const errors = validateBookingDraft(
      { ...oneTime, type: "stay-in" },
      yaya,
      today,
    );
    expect(errors.type).toMatch(/not offer/i);
  });

  it("requires a date that is today or later", () => {
    expect(
      validateBookingDraft({ ...oneTime, startDate: "" }, yaya, today)
        .startDate,
    ).toBeTruthy();
    expect(
      validateBookingDraft({ ...oneTime, startDate: "2026-12-02" }, yaya, today)
        .startDate,
    ).toMatch(/past/i);
    expect(
      validateBookingDraft({ ...oneTime, startDate: today }, yaya, today),
    ).toEqual({});
  });

  it("requires one-time bookings to end after they start", () => {
    const errors = validateBookingDraft(
      { ...oneTime, startTime: "14:00", endTime: "13:00" },
      yaya,
      today,
    );
    expect(errors.endTime).toMatch(/after/i);
    expect(
      validateBookingDraft({ ...oneTime, startTime: "" }, yaya, today)
        .startTime,
    ).toBeTruthy();
  });

  it("does not need times for stay-out bookings", () => {
    const draft: BookingDraft = {
      type: "stay-out",
      startDate: "2026-12-10",
      notes: "",
    };
    expect(validateBookingDraft(draft, yaya, today)).toEqual({});
  });

  it("limits notes to 500 characters", () => {
    const errors = validateBookingDraft(
      { ...oneTime, notes: "x".repeat(501) },
      yaya,
      today,
    );
    expect(errors.notes).toBeTruthy();
  });
});

describe("pricing", () => {
  it("uses the hourly rate for one-time, daily for stay-out, monthly for stay-in", () => {
    expect(priceForBookingType(yaya, "one-time")).toEqual({
      rateType: "hourly",
      amount: 150,
    });
    expect(priceForBookingType(yaya, "stay-out")).toEqual({
      rateType: "daily",
      amount: 600,
    });
    expect(priceForBookingType(yaya, "stay-in")).toEqual({
      rateType: "monthly",
      amount: 9000,
    });
  });

  it("falls back to monthly for stay-out when there is no daily rate", () => {
    const monthlyOnly = { ...yaya, rates: { monthly: 8500 } };
    expect(priceForBookingType(monthlyOnly, "stay-out")).toEqual({
      rateType: "monthly",
      amount: 8500,
    });
  });

  it("returns undefined when the yaya has no matching rate", () => {
    expect(
      priceForBookingType({ ...yaya, rates: {} }, "one-time"),
    ).toBeUndefined();
  });

  it("estimates a one-time cost from hours times hourly rate", () => {
    expect(estimateOneTimeCost(yaya, "09:00", "13:30")).toBe(675);
    expect(estimateOneTimeCost(yaya, "13:00", "09:00")).toBeUndefined();
  });
});

describe("createBookingRequest", () => {
  it("creates a pending request and drops times for non one-time bookings", () => {
    const request = createBookingRequest(
      {
        type: "stay-out",
        startDate: "2026-12-10",
        startTime: "09:00",
        notes: " Twins ",
      },
      yaya.id,
      { id: "b1", now: "2026-12-03T08:00:00.000Z" },
    );
    expect(request).toEqual({
      id: "b1",
      yayaId: "y1",
      type: "stay-out",
      startDate: "2026-12-10",
      notes: "Twins",
      status: "pending",
      createdAt: "2026-12-03T08:00:00.000Z",
    });
  });

  it("only lets pending requests be cancelled", () => {
    expect(canCancel("pending")).toBe(true);
    expect(canCancel("accepted")).toBe(false);
  });
});
