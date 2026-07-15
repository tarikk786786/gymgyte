import { describe, expect, test } from "bun:test";
import {
  bmr,
  buildWorkoutPlan,
  macros,
  targetCalories,
  weeklyMealPlan,
  type DietInput,
} from "./planners";

const input: DietInput = {
  age: 30,
  sex: "male",
  heightCm: 180,
  weightKg: 80,
  activity: "moderate",
  goal: "maintain",
  diet: "balanced",
};

describe("diet planner", () => {
  test("calculates Mifflin-St Jeor calories and consistent macros", () => {
    expect(bmr(input)).toBe(1780);
    expect(targetCalories(input)).toBe(2759);
    expect(macros(input)).toEqual({ calories: 2759, protein: 207, carbs: 276, fat: 92 });
  });
  test("sanitizes invalid numeric inputs", () => {
    const invalid = { ...input, age: Number.NaN, heightCm: -1, weightKg: 0 };
    expect(Number.isFinite(targetCalories(invalid))).toBe(true);
  });
  test("builds complete meal and workout plans across supported options", () => {
    for (const diet of ["balanced", "highprotein", "keto", "vegetarian", "vegan"] as const) {
      const plan = weeklyMealPlan({ ...input, diet });
      expect(plan).toHaveLength(7);
      expect(plan.every((day) => day.meals.length === 4)).toBe(true);
    }
    for (const daysPerWeek of [3, 4, 5, 6] as const) {
      const plan = buildWorkoutPlan({
        daysPerWeek,
        equipment: "gym",
        experience: "beginner",
        goal: "strength",
      });
      expect(plan).toHaveLength(daysPerWeek);
      expect(plan.every((day) => day.exercises.length > 0)).toBe(true);
    }
  });
});
