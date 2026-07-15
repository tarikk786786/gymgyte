import { describe, expect, test } from "bun:test";
import { buildIndianWeek, indianMacros, weekTotalCost, type IndianDietInput } from "./indianDiet";

const input: IndianDietInput = {
  name: "Test User",
  age: 25,
  sex: "female",
  heightCm: 165,
  weightKg: 60,
  goal: "maintain",
  diet: "veg",
  budget: "student",
  region: "any",
};

describe("Indian diet planner", () => {
  test("builds complete plans for every budget and diet combination", () => {
    for (const budget of ["student", "low", "mid", "premium"] as const) {
      for (const diet of ["veg", "egg", "nonveg", "jain"] as const) {
        const plan = buildIndianWeek({ ...input, budget, diet });
        expect(plan).toHaveLength(7);
        expect(plan.every((day) => day.meals.length === 4)).toBe(true);
        expect(weekTotalCost(plan)).toBeGreaterThan(0);
      }
    }
  });
  test("returns finite positive macro targets", () => {
    expect(
      Object.values(indianMacros(input)).every((value) => Number.isFinite(value) && value > 0),
    ).toBe(true);
  });
});
