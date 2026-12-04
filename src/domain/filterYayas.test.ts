import { describe, expect, it } from "vitest";
import {
  countActiveFilters,
  filtersFromSearchParams,
  filtersToSearchParams,
  filterYayas,
  type YayaFilters,
} from "./filterYayas";
import type { Yaya } from "./types";

function yaya(overrides: Partial<Yaya> & { id: string }): Yaya {
  return {
    name: `Yaya ${overrides.id}`,
    age: 30,
    gender: "Female",
    area: "Lahug",
    avatar: "/avatars/1.svg",
    bio: "",
    yearsExperience: 3,
    rates: { hourly: 150 },
    bookingTypes: ["one-time"],
    languages: ["Cebuano"],
    skills: [],
    badges: [],
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    hours: "8:00 AM – 6:00 PM",
    rating: 4.5,
    reviewCount: 10,
    ...overrides,
  };
}

const ids = (list: Yaya[]) => list.map((y) => y.id);

describe("filterYayas", () => {
  it("returns everyone sorted by rating, then review count, with no filters", () => {
    const list = [
      yaya({ id: "a", rating: 4.2 }),
      yaya({ id: "b", rating: 4.9, reviewCount: 5 }),
      yaya({ id: "c", rating: 4.9, reviewCount: 50 }),
    ];
    expect(ids(filterYayas(list, {}))).toEqual(["c", "b", "a"]);
  });

  it("matches the search query against name, area, skills and bio, ignoring case", () => {
    const list = [
      yaya({ id: "name", name: "Maria Santos" }),
      yaya({ id: "area", area: "Mandaue" }),
      yaya({ id: "skill", skills: ["Tutoring"] }),
      yaya({ id: "bio", bio: "I love tutoring kids in math" }),
      yaya({ id: "none" }),
    ];
    expect(ids(filterYayas(list, { query: "maria" }))).toEqual(["name"]);
    expect(ids(filterYayas(list, { query: "MANDAUE" }))).toEqual(["area"]);
    expect(ids(filterYayas(list, { query: "tutor" })).sort()).toEqual([
      "bio",
      "skill",
    ]);
  });

  it("filters by area", () => {
    const list = [
      yaya({ id: "a", area: "Lahug" }),
      yaya({ id: "b", area: "Talamban" }),
    ];
    expect(ids(filterYayas(list, { area: "Talamban" }))).toEqual(["b"]);
  });

  it("keeps only yayas who offer the chosen rate type", () => {
    const list = [
      yaya({ id: "hourly", rates: { hourly: 150 } }),
      yaya({ id: "monthly", rates: { monthly: 8000 } }),
      yaya({ id: "both", rates: { hourly: 180, monthly: 9000 } }),
    ];
    expect(ids(filterYayas(list, { rateType: "monthly" })).sort()).toEqual([
      "both",
      "monthly",
    ]);
  });

  it("applies the max rate to the chosen rate type only", () => {
    const list = [
      yaya({ id: "cheap", rates: { monthly: 7000 } }),
      yaya({ id: "pricey", rates: { monthly: 12000 } }),
    ];
    expect(
      ids(filterYayas(list, { rateType: "monthly", maxRate: 8000 })),
    ).toEqual(["cheap"]);
  });

  it("ignores max rate when no rate type is chosen", () => {
    const list = [yaya({ id: "a", rates: { monthly: 12000 } })];
    expect(ids(filterYayas(list, { maxRate: 100 }))).toEqual(["a"]);
  });

  it("filters by minimum years of experience", () => {
    const list = [
      yaya({ id: "new", yearsExperience: 1 }),
      yaya({ id: "vet", yearsExperience: 8 }),
    ];
    expect(ids(filterYayas(list, { minExperience: 5 }))).toEqual(["vet"]);
  });

  it("requires availability on every selected day", () => {
    const list = [
      yaya({
        id: "weekdays",
        availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      }),
      yaya({
        id: "everyday",
        availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      }),
    ];
    expect(ids(filterYayas(list, { days: ["Fri", "Sat"] }))).toEqual([
      "everyday",
    ]);
  });

  it("matches yayas who speak any of the selected languages", () => {
    const list = [
      yaya({ id: "ceb", languages: ["Cebuano"] }),
      yaya({ id: "tag", languages: ["Tagalog"] }),
      yaya({ id: "eng", languages: ["English"] }),
    ];
    expect(
      ids(filterYayas(list, { languages: ["Tagalog", "English"] })).sort(),
    ).toEqual(["eng", "tag"]);
  });

  it("requires every selected trust badge and skill", () => {
    const list = [
      yaya({ id: "nbi", badges: ["nbi-clearance"], skills: ["Cooking"] }),
      yaya({
        id: "both",
        badges: ["nbi-clearance", "valid-id"],
        skills: ["Cooking", "Infant Care"],
      }),
    ];
    expect(
      ids(filterYayas(list, { badges: ["nbi-clearance", "valid-id"] })),
    ).toEqual(["both"]);
    expect(ids(filterYayas(list, { skills: ["Infant Care"] }))).toEqual([
      "both",
    ]);
  });

  it("filters by booking type", () => {
    const list = [
      yaya({ id: "sitter", bookingTypes: ["one-time"] }),
      yaya({ id: "stayin", bookingTypes: ["stay-in", "stay-out"] }),
    ];
    expect(ids(filterYayas(list, { bookingType: "stay-in" }))).toEqual([
      "stayin",
    ]);
  });

  it("shows only favorites when asked", () => {
    const list = [yaya({ id: "a" }), yaya({ id: "b" })];
    expect(ids(filterYayas(list, { favoritesOnly: true }, ["b"]))).toEqual([
      "b",
    ]);
  });

  it("sorts by experience", () => {
    const list = [
      yaya({ id: "a", yearsExperience: 2 }),
      yaya({ id: "b", yearsExperience: 9 }),
    ];
    expect(ids(filterYayas(list, { sort: "experience" }))).toEqual(["b", "a"]);
  });

  it("sorts by lowest price for the chosen rate type", () => {
    const list = [
      yaya({ id: "a", rates: { daily: 600 } }),
      yaya({ id: "b", rates: { daily: 450 } }),
    ];
    expect(
      ids(filterYayas(list, { rateType: "daily", sort: "price-low" })),
    ).toEqual(["b", "a"]);
  });
});

describe("countActiveFilters", () => {
  it("counts the sheet filters but not query or sort", () => {
    const filters: YayaFilters = {
      query: "maria",
      sort: "experience",
      area: "Lahug",
      languages: ["Tagalog"],
      days: [],
    };
    expect(countActiveFilters(filters)).toBe(2);
  });
});

describe("search param round-trip", () => {
  it("parses known values and drops unknown ones", () => {
    const params = new URLSearchParams(
      "area=Lahug&rate=monthly&max=9000&exp=3&days=Sat,Sun&lang=Tagalog,Klingon&badges=nbi-clearance&type=stay-in&fav=1&sort=price-low&q=ana",
    );
    expect(filtersFromSearchParams(params)).toEqual({
      query: "ana",
      area: "Lahug",
      rateType: "monthly",
      maxRate: 9000,
      minExperience: 3,
      days: ["Sat", "Sun"],
      languages: ["Tagalog"],
      badges: ["nbi-clearance"],
      skills: [],
      bookingType: "stay-in",
      favoritesOnly: true,
      sort: "price-low",
    });
  });

  it("ignores an invalid area and non-numeric numbers", () => {
    const parsed = filtersFromSearchParams(
      new URLSearchParams("area=Manila&max=abc"),
    );
    expect(parsed.area).toBeUndefined();
    expect(parsed.maxRate).toBeUndefined();
  });

  it("serializes back to the same filters", () => {
    const filters: YayaFilters = {
      area: "Mandaue",
      rateType: "hourly",
      maxRate: 200,
      languages: ["English", "Cebuano"],
      favoritesOnly: true,
    };
    const round = filtersFromSearchParams(filtersToSearchParams(filters));
    expect(round).toMatchObject(filters);
  });
});
