import { PdfDoc, INK, MUTED, ELECTRIC, RULE } from "./core";
import type { DietInput } from "@/lib/planners";
import { bmr, tdee, targetCalories, macros, weeklyMealPlan } from "@/lib/planners";

export function exportDietPdf(input: DietInput) {
  const doc = new PdfDoc();
  const m = macros(input);
  const b = bmr(input);
  const t = tdee(input);
  const target = targetCalories(input);
  const plan = weeklyMealPlan(input);

  doc.header(
    "Your 7-Day Diet Plan",
    `${input.sex} · ${input.age}y · ${input.heightCm}cm · ${input.weightKg}kg · ${input.activity} · goal: ${input.goal} · ${input.diet}`,
  );

  const cards: [string, string][] = [
    ["Target", `${target} kcal`],
    ["Protein", `${m.protein} g`],
    ["Carbs", `${m.carbs} g`],
    ["Fat", `${m.fat} g`],
  ];
  const cw = (doc.w - doc.m * 2 - 12 * 3) / 4;
  cards.forEach(([label, value], i) => {
    const x = doc.m + i * (cw + 12);
    doc.d.setDrawColor(RULE[0], RULE[1], RULE[2]);
    doc.d.setFillColor(250, 251, 253);
    doc.d.roundedRect(x, doc.y, cw, 56, 8, 8, "FD");
    doc.d.setFont("helvetica", "normal");
    doc.d.setFontSize(8);
    doc.d.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
    doc.d.text(label.toUpperCase(), x + 12, doc.y + 20);
    doc.d.setFont("helvetica", "bold");
    doc.d.setFontSize(16);
    doc.d.setTextColor(INK[0], INK[1], INK[2]);
    doc.d.text(value, x + 12, doc.y + 42);
  });
  doc.y += 76;

  doc.text(`BMR ${b} kcal · TDEE ${t} kcal · Diet: ${input.diet}`, 10, MUTED);
  doc.y += 22;

  for (const d of plan) {
    doc.ensure(120);
    doc.text(d.day, 14, INK, true);
    doc.y += 8;
    doc.line();
    doc.y += 14;
    for (const meal of d.meals) {
      doc.ensure(50);
      doc.text(meal.slot.toUpperCase(), 8, ELECTRIC, true);
      doc.y += 12;
      doc.text(meal.meal.name, 11, INK, true);
      doc.y += 14;
      doc.wrap(meal.meal.items.join(" · "), 10, MUTED);
      doc.y += 6;
    }
    doc.y += 12;
  }

  doc.ensure(60);
  doc.line();
  doc.y += 18;
  doc.wrap(
    "Disclaimer: This plan is for general information only and does not replace medical or dietary advice from a qualified professional.",
    8,
    MUTED,
  );

  doc.save(`gymgyte-diet-plan-${Date.now()}.pdf`);
}
