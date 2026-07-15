import { createFileRoute } from "@tanstack/react-router";
import { RouteError, RouteNotFound } from "@/components/shared/RouteError";
import { useId } from "react";
import {
  buildWorkoutPlan,
  type Equipment,
  type Experience,
  type WorkoutGoal,
  type WorkoutInput,
} from "@/lib/planners";
import { Dumbbell, Timer, Repeat, Layers } from "lucide-react";
import { toast } from "sonner";
import {
  PlannerShell,
  PageHeader,
  Field,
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
import { PlanEmpty } from "@/components/planner/PlanEmpty";
import { DownloadPdfButton } from "@/components/planner/DownloadPdfButton";
import { usePlannerForm } from "@/hooks/usePlannerForm";
import { FaqSection } from "@/components/shared/FaqSection";
import { pageHead, webAppSchema, howToSchema, faqSchema } from "@/lib/seo";
import { safeAsync } from "@/lib/errors";

const WORKOUT_FAQ = [
  {
    q: "Is the workout plan generator free?",
    a: "Yes — completely free, no signup, no login. Generate unlimited splits and export PDFs.",
  },
  {
    q: "Which splits are supported?",
    a: "3-day full-body, 4-day upper/lower, 5-day push/pull/legs, and 6-day PPL variants — automatically balanced by experience and goal.",
  },
  {
    q: "What if I don't have gym equipment?",
    a: "Pick Bodyweight or Dumbbells only — the plan swaps in exercises you can do at home with no gear or with a single pair of dumbbells.",
  },
  {
    q: "Can I train for strength, muscle, fat loss, or endurance?",
    a: "Yes. Sets, reps, and rest periods adjust per goal: heavier and longer rest for strength, moderate reps for hypertrophy, shorter rest for fat loss and endurance.",
  },
];

export const Route = createFileRoute("/workout")({
  component: WorkoutPlanner,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  head: () =>
    pageHead({
      title: "Free Workout Plan Generator (3–6 day split) — GymGyte",
      description:
        "Build a personalized weekly workout split with sets, reps, and rest tuned to your equipment, experience, and goal. Free, no signup, PDF export.",
      path: "/workout",
      jsonLd: [
        webAppSchema({
          name: "GymGyte Workout Plan Generator",
          description:
            "Free personalized weekly workout split with sets, reps, rest, and PDF export.",
          path: "/workout",
        }),
        howToSchema({
          name: "How to build your free workout plan",
          description: "Personalized weekly training split in three steps.",
          steps: [
            "Pick days per week, experience level, equipment, and primary goal.",
            "Tap Generate my plan to see your full weekly split with sets, reps, and rest.",
            "Tap Download PDF to save a print-ready training plan.",
          ],
        }),
        faqSchema(WORKOUT_FAQ),
      ],
    }),
});

const WORKOUT_INITIAL: WorkoutInput = {
  daysPerWeek: 4,
  experience: "intermediate",
  equipment: "gym",
  goal: "hypertrophy",
};

function WorkoutPlanner() {
  const uid = useId();
  const {
    input,
    set,
    result: plan,
    generated,
    generate,
  } = usePlannerForm<WorkoutInput, ReturnType<typeof buildWorkoutPlan>>(
    WORKOUT_INITIAL,
    buildWorkoutPlan,
    [],
  );

  const onExportPdf = () =>
    safeAsync(
      async () => {
        const { exportWorkoutPdf } = await import("@/lib/pdf/workout");
        exportWorkoutPdf(input);
      },
      (msg) => toast.error("Couldn't export PDF", { description: msg }),
      { action: "export_workout_pdf" },
    );

  return (
    <PlannerShell>
      <PageHeader
        eyebrow={
          <>
            <Dumbbell className="h-3.5 w-3.5 text-[var(--electric)]" aria-hidden="true" /> Best
            Workout Split Builder · No signup
          </>
        }
        title="AI Workout Plan Generator"
        accent="Workout Plan"
        description="A weekly training split tuned to your equipment, experience, and goal."
      />

      <PlannerGrid>
        <PlannerForm ariaLabel="Workout plan preferences" onGenerate={generate}>
          <Field label="Days per week" htmlFor={`${uid}-days`}>
            <Select
              id={`${uid}-days`}
              value={input.daysPerWeek}
              onChange={(e) => set("daysPerWeek", Number(e.target.value) as 3 | 4 | 5 | 6)}
            >
              <option value={3}>3 days</option>
              <option value={4}>4 days</option>
              <option value={5}>5 days</option>
              <option value={6}>6 days</option>
            </Select>
          </Field>
          <Field label="Experience" htmlFor={`${uid}-exp`}>
            <Select
              id={`${uid}-exp`}
              value={input.experience}
              onChange={(e) => set("experience", e.target.value as Experience)}
            >
              <option value="beginner">Beginner (0–1 yr)</option>
              <option value="intermediate">Intermediate (1–3 yr)</option>
              <option value="advanced">Advanced (3+ yr)</option>
            </Select>
          </Field>
          <Field label="Equipment" htmlFor={`${uid}-eq`}>
            <Select
              id={`${uid}-eq`}
              value={input.equipment}
              onChange={(e) => set("equipment", e.target.value as Equipment)}
            >
              <option value="gym">Full gym</option>
              <option value="dumbbells">Dumbbells only</option>
              <option value="none">Bodyweight (no equipment)</option>
            </Select>
          </Field>
          <Field label="Primary goal" htmlFor={`${uid}-goal`}>
            <Select
              id={`${uid}-goal`}
              value={input.goal}
              onChange={(e) => set("goal", e.target.value as WorkoutGoal)}
            >
              <option value="strength">Strength</option>
              <option value="hypertrophy">Build muscle</option>
              <option value="fatloss">Fat loss</option>
              <option value="endurance">Endurance</option>
            </Select>
          </Field>
          <PrimaryButton type="submit" className="mt-2">
            Generate my plan
          </PrimaryButton>
        </PlannerForm>

        <PlannerResults>
          <div className="grid grid-cols-3 gap-3">
            <Stat icon={Layers} label="Split" value={`${input.daysPerWeek}-day`} />
            <Stat icon={Repeat} label="Focus" value={input.goal} />
            <Stat icon={Timer} label="Level" value={input.experience} />
          </div>

          {generated ? (
            <ResultPanel
              title="Your weekly plan"
              action={<DownloadPdfButton onClick={onExportPdf} />}
            >
              <div className="grid gap-4 md:grid-cols-2">
                {plan.map((d, idx) => (
                  <article
                    key={idx}
                    className="rounded-2xl border border-border/70 bg-card/60 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold sm:text-lg">
                        Day {idx + 1} · {d.day}
                      </h3>
                      <span className="rounded-full bg-[var(--electric)]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--electric)]">
                        {d.focus}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm">
                      {d.exercises.map((ex, i) => (
                        <li
                          key={i}
                          className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/40 px-3 py-2"
                        >
                          <span className="min-w-0 truncate">{ex.name}</span>
                          <span className="shrink-0 text-xs text-muted-foreground">
                            {ex.sets} × {ex.reps} · {ex.rest}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </ResultPanel>
          ) : (
            <PlanEmpty>
              Set your preferences and tap{" "}
              <span className="text-foreground font-medium">Generate my plan</span>.
            </PlanEmpty>
          )}
        </PlannerResults>
      </PlannerGrid>
      <FaqSection items={WORKOUT_FAQ} />
    </PlannerShell>
  );
}
