import { createFileRoute } from "@tanstack/react-router";
import { RouteError, RouteNotFound } from "@/components/shared/RouteError";
import { useId } from "react";

import {
  bmr,
  tdee,
  targetCalories,
  macros,
  weeklyMealPlan,
  type Activity,
  type Diet,
  type DietInput,
  type Goal,
  type Sex,
} from "@/lib/planners";
import { Apple, Flame, Beef, Wheat, Droplets } from "lucide-react";
import { toast } from "sonner";
import {
  PlannerShell,
  PageHeader,
  Field,
  TextInput,
  Select,
  PrimaryButton,
} from "@/components/planner/PlannerUI";
import {
  PlannerGrid,
  PlannerForm,
  PlannerResults,
  ResultPanel,
} from "@/components/planner/PlannerLayout";
import { Stat } from "@/components/planner/Stat";
import { MacroBar } from "@/components/planner/MacroBar";
import { MealDayCard } from "@/components/planner/MealDayCard";
import { PlanEmpty } from "@/components/planner/PlanEmpty";
import { DownloadPdfButton } from "@/components/planner/DownloadPdfButton";
import { usePlannerForm } from "@/hooks/usePlannerForm";
import { FaqSection } from "@/components/shared/FaqSection";
import { pageHead, webAppSchema, howToSchema, faqSchema } from "@/lib/seo";
import { parseIntInput, safeAsync } from "@/lib/errors";
import { macroParts } from "@/lib/macroParts";

const DIET_FAQ = [
  {
    q: "Is the diet plan generator free?",
    a: "Yes — GymGyte is 100% free with no signup, login, or hidden paywalls. Generate as many plans as you like and export unlimited PDFs.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. Your details stay in your browser and are never sent to a server or stored. Close the tab and everything is gone.",
  },
  {
    q: "How are calories and macros calculated?",
    a: "We use the Mifflin-St Jeor equation for BMR and standard activity multipliers for TDEE, then adjust for your goal (lose / maintain / gain) and diet style (balanced, keto, vegan, etc.).",
  },
  {
    q: "Can I download the 7-day plan as a PDF?",
    a: "Yes. After you generate your plan, tap Download PDF for a print-ready meal plan with macros, meals, and daily targets.",
  },
];

export const Route = createFileRoute("/diet")({
  component: DietPlanner,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  head: () =>
    pageHead({
      title: "Free AI Diet Plan Generator (7-Day PDF) — GymGyte",
      description:
        "Generate a personalized 7-day diet plan with calories, macros, and meals for any goal. Free, no signup, instant PDF download.",
      path: "/diet",
      jsonLd: [
        webAppSchema({
          name: "GymGyte Diet Plan Generator",
          description: "Free personalized 7-day diet plan generator with macros and PDF export.",
          path: "/diet",
        }),
        howToSchema({
          name: "How to generate your free diet plan",
          description: "Three quick steps to a personalized weekly meal plan.",
          steps: [
            "Enter your age, sex, height, weight, activity level, goal, and diet preference.",
            "Tap Generate my plan to see your calorie target, macros, and 7-day meals.",
            "Tap Download PDF to save a print-ready meal plan.",
          ],
        }),
        faqSchema(DIET_FAQ),
      ],
    }),
});

const DIET_INITIAL: DietInput = {
  age: 28,
  sex: "male",
  heightCm: 178,
  weightKg: 78,
  activity: "moderate",
  goal: "lose",
  diet: "balanced",
};

type DietResult = {
  bmr: number;
  tdee: number;
  target: number;
  macros: { calories: number; protein: number; carbs: number; fat: number };
  plan: ReturnType<typeof weeklyMealPlan>;
};

const DIET_FALLBACK: DietResult = {
  bmr: 0,
  tdee: 0,
  target: 0,
  macros: { calories: 0, protein: 0, carbs: 0, fat: 0 },
  plan: [],
};

function computeDiet(input: DietInput): DietResult {
  return {
    bmr: bmr(input),
    tdee: tdee(input),
    target: targetCalories(input),
    macros: macros(input),
    plan: weeklyMealPlan(input),
  };
}

function DietPlanner() {
  const uid = useId();
  const { input, set, result, generated, generate } = usePlannerForm<DietInput, DietResult>(
    DIET_INITIAL,
    computeDiet,
    DIET_FALLBACK,
  );

  const onExportPdf = () =>
    safeAsync(
      async () => {
        const { exportDietPdf } = await import("@/lib/pdf/diet");
        exportDietPdf(input);
      },
      (msg) => toast.error("Couldn't export PDF", { description: msg }),
      { action: "export_diet_pdf" },
    );

  const parts = macroParts(result.macros);

  return (
    <PlannerShell>
      <PageHeader
        eyebrow={
          <>
            <Apple className="h-3.5 w-3.5 text-[var(--neon)]" aria-hidden="true" /> Best 7-Day Diet
            Planner · No signup
          </>
        }
        title="AI Diet Plan Generator"
        accent="Diet Plan"
        description="Any goal, any diet — balanced, high-protein, keto, vegetarian or vegan. Get your calories, macros, and a personalized 7-day meal plan in seconds."
      />

      <PlannerGrid>
        <PlannerForm ariaLabel="Diet plan preferences" onGenerate={generate}>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Age" htmlFor={`${uid}-age`}>
              <TextInput
                id={`${uid}-age`}
                type="number"
                inputMode="numeric"
                min={12}
                max={100}
                value={input.age}
                onChange={(e) =>
                  set("age", parseIntInput(e.target.value, 12, 100, DIET_INITIAL.age))
                }
              />
            </Field>
            <Field label="Sex" htmlFor={`${uid}-sex`}>
              <Select
                id={`${uid}-sex`}
                value={input.sex}
                onChange={(e) => set("sex", e.target.value as Sex)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </Select>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Height (cm)" htmlFor={`${uid}-h`}>
              <TextInput
                id={`${uid}-h`}
                type="number"
                inputMode="numeric"
                min={120}
                max={230}
                value={input.heightCm}
                onChange={(e) =>
                  set("heightCm", parseIntInput(e.target.value, 120, 230, DIET_INITIAL.heightCm))
                }
              />
            </Field>
            <Field label="Weight (kg)" htmlFor={`${uid}-w`}>
              <TextInput
                id={`${uid}-w`}
                type="number"
                inputMode="decimal"
                min={30}
                max={250}
                value={input.weightKg}
                onChange={(e) =>
                  set("weightKg", parseIntInput(e.target.value, 30, 250, DIET_INITIAL.weightKg))
                }
              />
            </Field>
          </div>
          <Field label="Activity level" htmlFor={`${uid}-act`}>
            <Select
              id={`${uid}-act`}
              value={input.activity}
              onChange={(e) => set("activity", e.target.value as Activity)}
            >
              <option value="sedentary">Sedentary (desk job)</option>
              <option value="light">Light (1–3 days/wk)</option>
              <option value="moderate">Moderate (3–5 days/wk)</option>
              <option value="active">Active (6–7 days/wk)</option>
              <option value="athlete">Athlete (2×/day)</option>
            </Select>
          </Field>
          <Field label="Goal" htmlFor={`${uid}-goal`}>
            <Select
              id={`${uid}-goal`}
              value={input.goal}
              onChange={(e) => set("goal", e.target.value as Goal)}
            >
              <option value="lose">Lose fat</option>
              <option value="maintain">Maintain</option>
              <option value="gain">Build muscle</option>
            </Select>
          </Field>
          <Field label="Diet preference" htmlFor={`${uid}-diet`}>
            <Select
              id={`${uid}-diet`}
              value={input.diet}
              onChange={(e) => set("diet", e.target.value as Diet)}
            >
              <option value="balanced">Balanced</option>
              <option value="highprotein">High protein</option>
              <option value="keto">Keto</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
            </Select>
          </Field>
          <PrimaryButton type="submit" className="mt-2">
            Generate my plan
          </PrimaryButton>
        </PlannerForm>

        <PlannerResults>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat icon={Flame} label="Target" value={result.target} unit="kcal" accent />
            <Stat icon={Beef} label="Protein" value={result.macros.protein} unit="g" />
            <Stat icon={Wheat} label="Carbs" value={result.macros.carbs} unit="g" />
            <Stat icon={Droplets} label="Fat" value={result.macros.fat} unit="g" />
          </div>

          <div className="rounded-2xl glass p-4 sm:p-5">
            <div className="mb-3 flex items-baseline justify-between text-xs text-muted-foreground">
              <span>Macro split</span>
              <span>
                <span className="text-foreground font-medium">BMR</span> {result.bmr} ·{" "}
                <span className="text-foreground font-medium">TDEE</span> {result.tdee} kcal
              </span>
            </div>
            <MacroBar parts={parts} />
          </div>

          {generated ? (
            <ResultPanel
              title="Your 7-day meal plan"
              action={<DownloadPdfButton onClick={onExportPdf} />}
            >
              <div className="grid gap-4 md:grid-cols-2">
                {result.plan.map((d) => (
                  <MealDayCard
                    key={d.day}
                    day={d.day}
                    meals={d.meals.map((m) => ({
                      slot: m.slot,
                      badge: m.meal.name,
                      items: m.meal.items,
                    }))}
                  />
                ))}
              </div>
            </ResultPanel>
          ) : (
            <PlanEmpty>
              Fill in your details and tap{" "}
              <span className="text-foreground font-medium">Generate my plan</span> to see your full
              week.
            </PlanEmpty>
          )}
        </PlannerResults>
      </PlannerGrid>
      <FaqSection items={DIET_FAQ} />
    </PlannerShell>
  );
}
