// Indian budget-friendly diet plan generator.
// Deterministic, no backend. Meals sourced from typical Indian household staples.

export type IndianBudget = "student" | "low" | "mid" | "premium";
export type IndianDiet = "veg" | "egg" | "nonveg" | "jain";
export type IndianGoal = "lose" | "maintain" | "gain";
export type IndianRegion = "north" | "south" | "east" | "west" | "any";

export type IndianDietInput = {
  name: string;
  age: number;
  sex: "male" | "female";
  heightCm: number;
  weightKg: number;
  goal: IndianGoal;
  diet: IndianDiet;
  budget: IndianBudget;
  region: IndianRegion;
};

// Weekly budget tiers in INR (approx grocery spend per person)
export const BUDGET_META: Record<
  IndianBudget,
  { label: string; weekly: string; monthly: string; note: string }
> = {
  student: {
    label: "Student",
    weekly: "₹500–₹800",
    monthly: "≈ ₹2,500/mo",
    note: "Hostel & PG friendly. Dal, rice, egg, seasonal veg.",
  },
  low: {
    label: "Low",
    weekly: "₹800–₹1,200",
    monthly: "≈ ₹4,000/mo",
    note: "Family-style basics. Roti, sabzi, curd, dal, paneer once/wk.",
  },
  mid: {
    label: "Middle",
    weekly: "₹1,200–₹2,000",
    monthly: "≈ ₹7,000/mo",
    note: "Paneer, chicken, fruits, dry-fruits, mixed grains.",
  },
  premium: {
    label: "Premium",
    weekly: "₹2,000+",
    monthly: "≈ ₹10,000+/mo",
    note: "Salmon, almonds, whey, quinoa, olive oil, berries.",
  },
};

function num(v: unknown, fallback: number): number {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export function indianBmr({ sex, weightKg, heightCm, age }: IndianDietInput) {
  const w = num(weightKg, 70);
  const h = num(heightCm, 170);
  const a = num(age, 30);
  const base = 10 * w + 6.25 * h - 5 * a;
  return Math.round(sex === "male" ? base + 5 : base - 161);
}
export function indianTarget(input: IndianDietInput) {
  const t = Math.round(indianBmr(input) * 1.45); // moderate activity default
  if (input.goal === "lose") return t - 500;
  if (input.goal === "gain") return t + 400;
  return t;
}
export function indianMacros(input: IndianDietInput) {
  const cals = indianTarget(input);
  // Indian diet tends higher carb; adjust
  const pPct = input.goal === "gain" ? 0.28 : 0.25;
  const fPct = 0.25;
  const cPct = 1 - pPct - fPct;
  return {
    calories: cals,
    protein: Math.round((cals * pPct) / 4),
    carbs: Math.round((cals * cPct) / 4),
    fat: Math.round((cals * fPct) / 9),
  };
}

// Meal bank data lives in src/data/indianMeals.ts so this module stays
// compute-only and can be tree-shaken independently of the (large) tables.
import { INDIAN_MEAL_BANK, type Meal, type MealBank } from "@/data/indianMeals";
type DayMeals = { breakfast: Meal; lunch: Meal; snack: Meal; dinner: Meal };
const BANK: Record<IndianBudget, Record<IndianDiet, MealBank>> = INDIAN_MEAL_BANK;

// Guidance tips per goal — personalized with user name
export function guidanceFor(name: string, input: IndianDietInput): string[] {
  const first = (name || "friend").split(" ")[0];
  const g = input.goal;
  const base = [
    `${first}, drink at least 3 litres of water daily — carry a bottle everywhere.`,
    `Prioritise home-cooked meals; avoid deep-fried street food more than once a week.`,
    `Include one seasonal fruit and one raw salad per day for micronutrients.`,
    `Sleep 7–8 hours — recovery is 50% of your result.`,
  ];
  if (g === "lose")
    base.push(
      `Keep rice/roti portions to a fist-size at each meal.`,
      `Walk 8,000+ steps daily; add 3 strength sessions/week.`,
      `Cut sugary tea/coffee to 1 cup/day and skip cold drinks entirely.`,
    );
  if (g === "gain")
    base.push(
      `Add a mid-morning glass of milk + 5 almonds for extra calories.`,
      `Never skip breakfast — it sets your day's protein target.`,
      `Lift heavy 4×/week; progressive overload beats supplements.`,
    );
  if (g === "maintain")
    base.push(
      `Weigh yourself weekly (same morning) — adjust portions if trend shifts >1kg.`,
      `Rotate protein sources across dal, paneer, eggs, chicken, fish.`,
    );
  return base;
}

export type IndianDayPlan = {
  day: string;
  meals: { slot: "Breakfast" | "Lunch" | "Snack" | "Dinner"; meal: Meal }[];
  dayCost: string;
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function parseCost(s: string) {
  const n = Number(s.replace(/[^0-9]/g, ""));
  return isNaN(n) ? 0 : n;
}

export function buildIndianWeek(input: IndianDietInput): IndianDayPlan[] {
  const bank = BANK[input.budget][input.diet];
  return DAYS.map((day, i) => {
    const m: DayMeals = {
      breakfast: bank.breakfast[i % bank.breakfast.length],
      lunch: bank.lunch[i % bank.lunch.length],
      snack: bank.snack[i % bank.snack.length],
      dinner: bank.dinner[i % bank.dinner.length],
    };
    const total =
      parseCost(m.breakfast.cost) +
      parseCost(m.lunch.cost) +
      parseCost(m.snack.cost) +
      parseCost(m.dinner.cost);
    return {
      day,
      meals: [
        { slot: "Breakfast", meal: m.breakfast },
        { slot: "Lunch", meal: m.lunch },
        { slot: "Snack", meal: m.snack },
        { slot: "Dinner", meal: m.dinner },
      ],
      dayCost: `₹${total}`,
    };
  });
}

export function weekTotalCost(plan: IndianDayPlan[]): number {
  return plan.reduce((s, d) => s + parseCost(d.dayCost), 0);
}
