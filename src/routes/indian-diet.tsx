import { createFileRoute } from "@tanstack/react-router";
import { RouteError, RouteNotFound } from "@/components/shared/RouteError";
import { useId } from "react";
import {
  buildIndianWeek,
  indianBmr,
  indianMacros,
  indianTarget,
  weekTotalCost,
  guidanceFor,
  BUDGET_META,
  type IndianDietInput,
  type IndianBudget,
  type IndianDiet,
  type IndianGoal,
  type IndianRegion,
} from "@/lib/indianDiet";
import { Flame, Beef, Wheat, Droplets, Wallet, Sparkles, IndianRupee } from "lucide-react";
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

const INDIAN_FAQ = [
  {
    q: "Is this Indian diet plan maker free?",
    a: "Yes — it's a free tool by tarikislam.in with no signup. Generate unlimited plans and PDFs across all four budget tiers.",
  },
  {
    q: "What do the budget tiers cost?",
    a: "Student ₹500–₹800/week, Low ₹800–₹1,200/week, Middle ₹1,200–₹2,000/week, and Premium ₹2,000+/week. Meal costs are shown per meal and per day.",
  },
  {
    q: "Does it support vegetarian, Jain, and non-veg diets?",
    a: "Yes. Choose Veg, Egg-etarian, Non-Veg, or Jain (no root veg) — meals are filtered accordingly and rotated across the week.",
  },
  {
    q: "Can I pick regional cuisine?",
    a: "Yes — North, South, East, West, or a mix. Regional flavor influences meal picks (idli, chole, khichdi, fish curry, etc.).",
  },
  {
    q: "Can I download the plan?",
    a: "Yes — Download PDF exports a professional 7-day plan with your name, macros, per-meal costs, and guidance.",
  },
];

export const Route = createFileRoute("/indian-diet")({
  component: IndianDietPlanner,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  head: () =>
    pageHead({
      title: "Indian Budget Diet Plan Maker (₹ per day) — GymGyte",
      description:
        "Free 7-day Indian diet plan by budget: Student, Low, Middle, or Premium. Veg / Jain / Non-veg, regional cuisine, macros, per-meal cost & PDF. Made by tarikislam.in.",
      path: "/indian-diet",
      jsonLd: [
        webAppSchema({
          name: "GymGyte Indian Budget Diet Plan Maker",
          description:
            "Free Indian meal plan by budget tier with macros, per-meal cost, and PDF export.",
          path: "/indian-diet",
        }),
        howToSchema({
          name: "How to create your Indian budget diet plan",
          description: "Personalized ₹-tuned 7-day Indian meal plan in three steps.",
          steps: [
            "Enter your name, body stats, budget tier (Student to Premium), diet, goal, and region.",
            "Tap Generate my Indian plan to see calories, macros, guidance, and 7 days of meals with costs.",
            "Tap Download PDF for a print-ready plan with your name on it.",
          ],
        }),
        faqSchema(INDIAN_FAQ),
      ],
    }),
});

const INDIAN_INITIAL: IndianDietInput = {
  name: "",
  age: 25,
  sex: "male",
  heightCm: 172,
  weightKg: 70,
  goal: "maintain",
  diet: "veg",
  budget: "low",
  region: "any",
};

type IndianResult = {
  bmr: number;
  target: number;
  macros: { calories: number; protein: number; carbs: number; fat: number };
  plan: ReturnType<typeof buildIndianWeek>;
  weekCost: number;
  tips: string[];
};

const INDIAN_FALLBACK: IndianResult = {
  bmr: 0,
  target: 0,
  macros: { calories: 0, protein: 0, carbs: 0, fat: 0 },
  plan: [],
  weekCost: 0,
  tips: [],
};

function computeIndian(input: IndianDietInput): IndianResult {
  const plan = buildIndianWeek(input);
  return {
    bmr: indianBmr(input),
    target: indianTarget(input),
    macros: indianMacros(input),
    plan,
    weekCost: weekTotalCost(plan),
    tips: guidanceFor(input.name, input),
  };
}

function IndianDietPlanner() {
  const uid = useId();
  const { input, set, result, generated, generate } = usePlannerForm<IndianDietInput, IndianResult>(
    INDIAN_INITIAL,
    computeIndian,
    INDIAN_FALLBACK,
  );

  const onExportPdf = () =>
    safeAsync(
      async () => {
        const { exportIndianDietPdf } = await import("@/lib/pdf/indian-diet");
        exportIndianDietPdf(input);
      },
      (msg) => toast.error("Couldn't export PDF", { description: msg }),
      { action: "export_indian_diet_pdf" },
    );

  const firstName = (input.name || "").split(" ")[0];
  const budget = BUDGET_META[input.budget];
  const parts = macroParts(result.macros, { fat: "#ff9933" });

  return (
    <PlannerShell>
      <PageHeader
        eyebrow={
          <>
            <IndianRupee className="h-3.5 w-3.5 text-[var(--neon)]" aria-hidden="true" /> Best
            Indian Budget Diet Maker
          </>
        }
        title="Indian Budget Diet Plan"
        accent="Diet Plan"
        description="Personalized 7-day Indian meal plan tuned to your budget — from student hostels to premium. Includes guidance, macros, per-meal cost, and PDF download."
      />

      <PlannerGrid>
        <PlannerForm ariaLabel="Indian diet preferences" onGenerate={generate}>
          <Field label="Your name" htmlFor={`${uid}-name`}>
            <TextInput
              id={`${uid}-name`}
              type="text"
              placeholder="e.g. Aarav Sharma"
              autoComplete="name"
              maxLength={40}
              value={input.name}
              onChange={(e) => set("name", e.target.value)}
            />
          </Field>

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
                  set("age", parseIntInput(e.target.value, 12, 100, INDIAN_INITIAL.age))
                }
              />
            </Field>
            <Field label="Sex" htmlFor={`${uid}-sex`}>
              <Select
                id={`${uid}-sex`}
                value={input.sex}
                onChange={(e) => set("sex", e.target.value as "male" | "female")}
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
                  set("heightCm", parseIntInput(e.target.value, 120, 230, INDIAN_INITIAL.heightCm))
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
                  set("weightKg", parseIntInput(e.target.value, 30, 250, INDIAN_INITIAL.weightKg))
                }
              />
            </Field>
          </div>

          <Field label="Budget tier" htmlFor={`${uid}-budget`}>
            <Select
              id={`${uid}-budget`}
              value={input.budget}
              onChange={(e) => set("budget", e.target.value as IndianBudget)}
            >
              <option value="student">Student — ₹500–₹800/week</option>
              <option value="low">Low — ₹800–₹1,200/week</option>
              <option value="mid">Middle — ₹1,200–₹2,000/week</option>
              <option value="premium">Premium — ₹2,000+/week</option>
            </Select>
          </Field>

          <Field label="Diet preference" htmlFor={`${uid}-diet`}>
            <Select
              id={`${uid}-diet`}
              value={input.diet}
              onChange={(e) => set("diet", e.target.value as IndianDiet)}
            >
              <option value="veg">Vegetarian</option>
              <option value="egg">Egg-etarian</option>
              <option value="nonveg">Non-Veg</option>
              <option value="jain">Jain (no root veg)</option>
            </Select>
          </Field>

          <Field label="Goal" htmlFor={`${uid}-goal`}>
            <Select
              id={`${uid}-goal`}
              value={input.goal}
              onChange={(e) => set("goal", e.target.value as IndianGoal)}
            >
              <option value="lose">Lose fat</option>
              <option value="maintain">Maintain</option>
              <option value="gain">Build muscle</option>
            </Select>
          </Field>

          <Field label="Region (flavour)" htmlFor={`${uid}-region`}>
            <Select
              id={`${uid}-region`}
              value={input.region}
              onChange={(e) => set("region", e.target.value as IndianRegion)}
            >
              <option value="any">Any / Mixed</option>
              <option value="north">North Indian</option>
              <option value="south">South Indian</option>
              <option value="east">East Indian</option>
              <option value="west">West Indian</option>
            </Select>
          </Field>

          <PrimaryButton type="submit" className="mt-2">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Generate my Indian plan
          </PrimaryButton>

          <p className="pt-2 text-center text-[10px] uppercase tracking-wider text-muted-foreground">
            Made with ❤️ by{" "}
            <a
              href="https://tarikislam.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--electric)] hover:underline"
            >
              tarikislam.in
            </a>
          </p>
        </PlannerForm>

        <PlannerResults>
          {/* Budget banner */}
          <div
            className="rounded-2xl glass p-4 sm:p-5"
            style={{
              background: "linear-gradient(135deg, rgba(255,153,51,0.10), rgba(19,136,8,0.10))",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Current tier
                </p>
                <h2 className="font-display text-xl font-bold sm:text-2xl">
                  {budget.label}{" "}
                  <span className="text-muted-foreground text-sm font-normal">
                    · {budget.weekly}/week
                  </span>
                </h2>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{budget.note}</p>
              </div>
              <div className="rounded-xl bg-background/40 px-4 py-2 text-right">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Est. week cost
                </p>
                <p className="font-display text-2xl font-bold text-[var(--neon)]">
                  ₹{result.weekCost}
                </p>
              </div>
            </div>
          </div>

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
                <span className="text-foreground font-medium">BMR</span> {result.bmr} kcal
              </span>
            </div>
            <MacroBar parts={parts} />
          </div>

          {/* Guidance */}
          <div
            className="rounded-3xl glass p-5 sm:p-6"
            style={{ borderTop: "3px solid #ff9933", borderBottom: "3px solid #138808" }}
          >
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--neon)]" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold sm:text-xl">
                Guidance {firstName ? `for ${firstName}` : ""}
              </h3>
            </div>
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {result.tips.map((t, i) => (
                <li key={i} className="flex gap-2 rounded-xl bg-background/40 p-3">
                  <span className="text-[var(--electric)]" aria-hidden="true">
                    ›
                  </span>
                  <span className="text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {generated ? (
            <ResultPanel
              title={`${firstName ? `${firstName}'s` : "Your"} 7-day Indian plan`}
              subtitle="Per-meal cost shown · rotate as needed"
              action={<DownloadPdfButton onClick={onExportPdf} hideShortAt="md" />}
            >
              <div className="grid gap-4 md:grid-cols-2">
                {result.plan.map((d) => (
                  <MealDayCard
                    key={d.day}
                    day={d.day}
                    headerRight={
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--neon)]/15 px-2.5 py-1 text-xs font-semibold text-[var(--neon)]">
                        <Wallet className="h-3 w-3" aria-hidden="true" /> {d.dayCost}
                      </span>
                    }
                    meals={d.meals.map((m) => ({
                      slot: m.slot,
                      badge: m.meal.cost,
                      title: m.meal.name,
                      items: m.meal.items,
                    }))}
                  />
                ))}
              </div>
            </ResultPanel>
          ) : (
            <PlanEmpty>
              Enter your details {firstName ? `, ${firstName}` : ""} and tap{" "}
              <span className="text-foreground font-medium">Generate my Indian plan</span> to see
              your week.
            </PlanEmpty>
          )}

          <p className="text-center text-xs text-muted-foreground">
            Crafted by{" "}
            <a
              href="https://tarikislam.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--electric)] hover:underline"
            >
              tarikislam.in
            </a>
          </p>
        </PlannerResults>
      </PlannerGrid>
      <FaqSection items={INDIAN_FAQ} />
    </PlannerShell>
  );
}
