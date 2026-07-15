/**
 * Deterministic diet + workout plan generators.
 *
 * Pure functions only — no I/O, no randomness, no backend, no auth. Given
 * the same input they always produce the same output, which is why the
 * planner UI can memoize results with just the input in the dep array.
 *
 * Calorie math is Mifflin-St Jeor for BMR × an activity multiplier for TDEE,
 * then ±500 kcal for cut/bulk goals. Macro splits are per-diet presets.
 * All numeric inputs pass through `num()` so garbage values (NaN, negative)
 * never propagate — the output is always finite.
 */

export type Sex = "male" | "female";
export type Activity = "sedentary" | "light" | "moderate" | "active" | "athlete";
export type Goal = "lose" | "maintain" | "gain";
export type Diet = "balanced" | "highprotein" | "keto" | "vegetarian" | "vegan";

export type DietInput = {
  age: number;
  sex: Sex;
  heightCm: number;
  weightKg: number;
  activity: Activity;
  goal: Goal;
  diet: Diet;
};

const ACTIVITY: Record<Activity, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9,
};

// Guard helper: sanitize a positive numeric input, falling back if NaN/invalid.
function num(v: unknown, fallback: number): number {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export function bmr({ sex, weightKg, heightCm, age }: DietInput) {
  // Mifflin-St Jeor. Guards keep the output finite even if a caller passes junk.
  const w = num(weightKg, 70);
  const h = num(heightCm, 170);
  const a = num(age, 30);
  const base = 10 * w + 6.25 * h - 5 * a;
  return Math.round(sex === "male" ? base + 5 : base - 161);
}

export function tdee(input: DietInput) {
  const factor = ACTIVITY[input.activity] ?? ACTIVITY.moderate;
  return Math.round(bmr(input) * factor);
}

export function targetCalories(input: DietInput) {
  const t = tdee(input);
  if (input.goal === "lose") return t - 500;
  if (input.goal === "gain") return t + 400;
  return t;
}

export function macros(input: DietInput) {
  const cals = targetCalories(input);
  let pPct = 0.3,
    cPct = 0.4,
    fPct = 0.3;
  if (input.diet === "highprotein") {
    pPct = 0.4;
    cPct = 0.35;
    fPct = 0.25;
  }
  if (input.diet === "keto") {
    pPct = 0.25;
    cPct = 0.05;
    fPct = 0.7;
  }
  if (input.diet === "vegan" || input.diet === "vegetarian") {
    pPct = 0.25;
    cPct = 0.5;
    fPct = 0.25;
  }
  return {
    calories: cals,
    protein: Math.round((cals * pPct) / 4),
    carbs: Math.round((cals * cPct) / 4),
    fat: Math.round((cals * fPct) / 9),
  };
}

type Meal = { name: string; items: string[] };
const MEAL_BANK: Record<Diet, { breakfast: Meal[]; lunch: Meal[]; dinner: Meal[]; snack: Meal[] }> =
  {
    balanced: {
      breakfast: [
        {
          name: "Oats & Berries Bowl",
          items: ["80g oats", "200ml milk", "1 banana", "30g almonds", "1 tbsp honey"],
        },
        {
          name: "Egg & Avocado Toast",
          items: ["2 whole-grain toasts", "2 eggs", "1/2 avocado", "1 tomato"],
        },
        {
          name: "Greek Yogurt Parfait",
          items: ["200g Greek yogurt", "40g granola", "100g mixed berries"],
        },
      ],
      lunch: [
        {
          name: "Grilled Chicken Rice Bowl",
          items: ["150g chicken breast", "150g brown rice", "veg mix", "olive oil"],
        },
        { name: "Salmon & Quinoa", items: ["150g salmon", "120g quinoa", "asparagus", "lemon"] },
        {
          name: "Turkey Wrap",
          items: ["whole-wheat wrap", "120g turkey", "hummus", "spinach", "peppers"],
        },
      ],
      dinner: [
        {
          name: "Beef Stir-fry",
          items: ["150g lean beef", "mixed veg", "100g rice noodles", "soy sauce"],
        },
        { name: "Baked Cod & Sweet Potato", items: ["180g cod", "1 sweet potato", "broccoli"] },
        {
          name: "Chicken Pasta Primavera",
          items: ["150g chicken", "100g pasta", "zucchini", "tomato sauce"],
        },
      ],
      snack: [
        { name: "Protein Shake & Fruit", items: ["1 scoop whey", "1 apple"] },
        { name: "Cottage Cheese Bowl", items: ["200g cottage cheese", "walnuts", "honey"] },
      ],
    },
    highprotein: {
      breakfast: [
        {
          name: "3-Egg Scramble",
          items: ["3 eggs", "60g turkey bacon", "spinach", "1 slice sourdough"],
        },
        { name: "Protein Oats", items: ["80g oats", "1 scoop whey", "peanut butter", "berries"] },
        {
          name: "Cottage Cheese Pancakes",
          items: ["200g cottage cheese", "2 eggs", "40g oats", "berries"],
        },
      ],
      lunch: [
        {
          name: "Double Chicken Bowl",
          items: ["200g chicken", "120g jasmine rice", "avocado", "salsa"],
        },
        {
          name: "Tuna Quinoa Salad",
          items: ["1 can tuna", "120g quinoa", "chickpeas", "olive oil"],
        },
        { name: "Steak & Rice", items: ["180g sirloin", "150g rice", "grilled veg"] },
      ],
      dinner: [
        {
          name: "Turkey Meatballs",
          items: ["180g ground turkey", "tomato sauce", "100g pasta", "parmesan"],
        },
        { name: "Salmon Teriyaki", items: ["180g salmon", "150g rice", "edamame"] },
        {
          name: "Chicken Fajitas",
          items: ["200g chicken", "peppers & onions", "2 tortillas", "salsa"],
        },
      ],
      snack: [
        { name: "Whey + Rice Cakes", items: ["2 scoops whey", "3 rice cakes with jam"] },
        { name: "Beef Jerky & Fruit", items: ["50g beef jerky", "1 banana"] },
      ],
    },
    keto: {
      breakfast: [
        { name: "Bacon & Eggs", items: ["3 eggs", "3 strips bacon", "avocado", "spinach"] },
        { name: "Keto Coffee & Omelet", items: ["2 eggs", "cheese", "butter coffee"] },
        { name: "Chia Pudding", items: ["30g chia seeds", "coconut milk", "berries (few)"] },
      ],
      lunch: [
        {
          name: "Cobb Salad",
          items: ["chicken", "eggs", "bacon", "avocado", "blue cheese", "olive oil"],
        },
        { name: "Salmon & Greens", items: ["180g salmon", "leafy greens", "olive oil", "walnuts"] },
        { name: "Zucchini Noodle Bolognese", items: ["150g ground beef", "zoodles", "marinara"] },
      ],
      dinner: [
        { name: "Ribeye & Asparagus", items: ["200g ribeye", "asparagus", "butter"] },
        { name: "Chicken Alfredo Zoodles", items: ["150g chicken", "cream sauce", "zoodles"] },
        { name: "Pork Chops & Slaw", items: ["180g pork chop", "cabbage slaw", "olive oil"] },
      ],
      snack: [
        { name: "Cheese & Nuts", items: ["40g cheese", "30g macadamias"] },
        { name: "Avocado + Egg", items: ["1 avocado", "1 hard-boiled egg"] },
      ],
    },
    vegetarian: {
      breakfast: [
        { name: "Veggie Omelet", items: ["3 eggs", "peppers", "mushrooms", "feta", "toast"] },
        { name: "Overnight Oats", items: ["80g oats", "yogurt", "chia", "berries"] },
      ],
      lunch: [
        { name: "Paneer & Rice", items: ["150g paneer", "150g rice", "spinach curry"] },
        { name: "Halloumi Salad", items: ["120g halloumi", "quinoa", "veg", "olive oil"] },
      ],
      dinner: [
        { name: "Veggie Chili", items: ["kidney beans", "black beans", "rice", "cheese"] },
        { name: "Mushroom Risotto", items: ["100g arborio", "mushrooms", "parmesan"] },
      ],
      snack: [
        { name: "Yogurt + Nuts", items: ["Greek yogurt", "almonds", "honey"] },
        { name: "Hummus Plate", items: ["hummus", "carrots", "pita"] },
      ],
    },
    vegan: {
      breakfast: [
        { name: "Tofu Scramble", items: ["150g tofu", "spinach", "turmeric", "sourdough"] },
        { name: "Peanut Oats", items: ["80g oats", "soy milk", "peanut butter", "banana"] },
      ],
      lunch: [
        { name: "Buddha Bowl", items: ["chickpeas", "quinoa", "roasted veg", "tahini"] },
        { name: "Lentil Rice", items: ["150g lentils", "150g rice", "veg mix"] },
      ],
      dinner: [
        { name: "Tempeh Stir-fry", items: ["150g tempeh", "broccoli", "rice noodles", "soy"] },
        { name: "Chickpea Curry", items: ["chickpeas", "coconut milk", "rice", "spinach"] },
      ],
      snack: [
        { name: "Protein Smoothie", items: ["pea protein", "banana", "soy milk", "peanut butter"] },
        { name: "Trail Mix", items: ["almonds", "cashews", "raisins"] },
      ],
    },
  };

export type DayPlan = { day: string; meals: { slot: string; meal: Meal }[] };

export function weeklyMealPlan(input: DietInput): DayPlan[] {
  const bank = MEAL_BANK[input.diet];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day, i) => ({
    day,
    meals: [
      { slot: "Breakfast", meal: bank.breakfast[i % bank.breakfast.length] },
      { slot: "Lunch", meal: bank.lunch[i % bank.lunch.length] },
      { slot: "Snack", meal: bank.snack[i % bank.snack.length] },
      { slot: "Dinner", meal: bank.dinner[i % bank.dinner.length] },
    ],
  }));
}

// -------- Workout planner --------
export type Experience = "beginner" | "intermediate" | "advanced";
export type Equipment = "none" | "dumbbells" | "gym";
export type WorkoutGoal = "strength" | "hypertrophy" | "fatloss" | "endurance";

export type WorkoutInput = {
  daysPerWeek: 3 | 4 | 5 | 6;
  experience: Experience;
  equipment: Equipment;
  goal: WorkoutGoal;
};

export type Exercise = { name: string; sets: number; reps: string; rest: string };
export type WorkoutDay = { day: string; focus: string; exercises: Exercise[] };

const EX = {
  gym: {
    push: [
      "Barbell Bench Press",
      "Overhead Press",
      "Incline DB Press",
      "Cable Fly",
      "Triceps Pushdown",
    ],
    pull: ["Deadlift", "Pull-Ups", "Barbell Row", "Lat Pulldown", "Face Pulls", "Barbell Curl"],
    legs: [
      "Back Squat",
      "Romanian Deadlift",
      "Leg Press",
      "Walking Lunges",
      "Leg Curl",
      "Standing Calf Raise",
    ],
    upper: [
      "Bench Press",
      "Barbell Row",
      "Overhead Press",
      "Pull-Ups",
      "DB Curl",
      "Triceps Pushdown",
    ],
    lower: ["Back Squat", "Romanian Deadlift", "Leg Press", "Leg Curl", "Calf Raise"],
    full: ["Squat", "Bench Press", "Barbell Row", "Overhead Press", "Plank"],
    core: ["Hanging Leg Raise", "Cable Crunch", "Plank"],
    cardio: ["Incline Treadmill Walk", "Rower Intervals"],
  },
  dumbbells: {
    push: ["DB Bench Press", "DB Shoulder Press", "DB Incline Press", "DB Fly", "DB Skullcrusher"],
    pull: ["DB Row", "DB Deadlift", "DB Pullover", "DB Curl", "DB Hammer Curl"],
    legs: ["DB Goblet Squat", "DB RDL", "DB Lunges", "DB Step-Up", "DB Calf Raise"],
    upper: ["DB Bench Press", "DB Row", "DB Shoulder Press", "DB Curl", "DB Skullcrusher"],
    lower: ["DB Goblet Squat", "DB RDL", "DB Lunges", "DB Calf Raise"],
    full: ["DB Thruster", "DB Row", "DB RDL", "DB Push Press", "Plank"],
    core: ["DB Russian Twist", "DB Side Bend", "Plank"],
    cardio: ["Jump Rope", "Burpees"],
  },
  none: {
    push: ["Push-Ups", "Pike Push-Ups", "Decline Push-Ups", "Diamond Push-Ups", "Bench Dips"],
    pull: ["Pull-Ups (or Doorway Rows)", "Inverted Rows", "Superman Hold", "Reverse Snow Angels"],
    legs: [
      "Bodyweight Squats",
      "Reverse Lunges",
      "Bulgarian Split Squat",
      "Glute Bridge",
      "Calf Raise",
    ],
    upper: ["Push-Ups", "Inverted Rows", "Pike Push-Ups", "Bench Dips"],
    lower: ["Bodyweight Squats", "Lunges", "Glute Bridge", "Calf Raise"],
    full: ["Burpees", "Push-Ups", "Squats", "Mountain Climbers", "Plank"],
    core: ["Plank", "Bicycle Crunches", "Leg Raises"],
    cardio: ["Jumping Jacks", "High Knees"],
  },
} as const;

const SPLITS: Record<3 | 4 | 5 | 6, { focus: keyof typeof EX.gym; label: string }[]> = {
  3: [
    { focus: "full", label: "Full Body A" },
    { focus: "full", label: "Full Body B" },
    { focus: "full", label: "Full Body C" },
  ],
  4: [
    { focus: "upper", label: "Upper A" },
    { focus: "lower", label: "Lower A" },
    { focus: "upper", label: "Upper B" },
    { focus: "lower", label: "Lower B" },
  ],
  5: [
    { focus: "push", label: "Push" },
    { focus: "pull", label: "Pull" },
    { focus: "legs", label: "Legs" },
    { focus: "upper", label: "Upper" },
    { focus: "lower", label: "Lower" },
  ],
  6: [
    { focus: "push", label: "Push A" },
    { focus: "pull", label: "Pull A" },
    { focus: "legs", label: "Legs A" },
    { focus: "push", label: "Push B" },
    { focus: "pull", label: "Pull B" },
    { focus: "legs", label: "Legs B" },
  ],
};

function schemeFor(goal: WorkoutGoal, experience: Experience) {
  const setBoost = experience === "beginner" ? -1 : experience === "advanced" ? 1 : 0;
  if (goal === "strength") return { sets: 4 + setBoost, reps: "4-6", rest: "2-3 min" };
  if (goal === "hypertrophy") return { sets: 4 + setBoost, reps: "8-12", rest: "60-90 s" };
  if (goal === "fatloss") return { sets: 3 + setBoost, reps: "12-15", rest: "45-60 s" };
  return { sets: 3 + setBoost, reps: "15-20", rest: "30-45 s" };
}

export function buildWorkoutPlan(input: WorkoutInput): WorkoutDay[] {
  const split = SPLITS[input.daysPerWeek];
  const bank = EX[input.equipment];
  const scheme = schemeFor(input.goal, input.experience);
  return split.map((s) => {
    const list = bank[s.focus].slice(0, input.experience === "beginner" ? 4 : 5);
    const exercises: Exercise[] = list.map((name, i) => ({
      name,
      sets: Math.max(2, scheme.sets - (i >= 3 ? 1 : 0)),
      reps: scheme.reps,
      rest: scheme.rest,
    }));
    if (input.goal === "fatloss") {
      exercises.push({ name: bank.cardio[0], sets: 1, reps: "10-15 min finisher", rest: "-" });
    } else {
      exercises.push({ name: bank.core[0], sets: 3, reps: "12-15", rest: "45 s" });
    }
    return { day: s.label, focus: s.focus, exercises };
  });
}
