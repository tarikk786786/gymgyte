import { PdfDoc, INK, MUTED, ELECTRIC, RULE } from "./core";
import {
  buildIndianWeek,
  indianBmr,
  indianMacros,
  indianTarget,
  weekTotalCost,
  guidanceFor,
  BUDGET_META,
  type IndianDietInput,
} from "@/lib/indianDiet";

const SAFFRON = [255, 153, 51] as const;
const INDIA_GREEN = [19, 136, 8] as const;

export function exportIndianDietPdf(input: IndianDietInput) {
  const doc = new PdfDoc();
  const plan = buildIndianWeek(input);
  const m = indianMacros(input);
  const b = indianBmr(input);
  const target = indianTarget(input);
  const total = weekTotalCost(plan);
  const budget = BUDGET_META[input.budget];
  const first = (input.name || "Friend").split(" ")[0];

  // Custom header with tricolor strip
  doc.d.setFillColor(SAFFRON[0], SAFFRON[1], SAFFRON[2]);
  doc.d.rect(0, 0, doc.w, 4, "F");
  doc.d.setFillColor(255, 255, 255);
  doc.d.rect(0, 4, doc.w, 4, "F");
  doc.d.setFillColor(INDIA_GREEN[0], INDIA_GREEN[1], INDIA_GREEN[2]);
  doc.d.rect(0, 8, doc.w, 4, "F");

  doc.y = 62;
  doc.text("INDIAN BUDGET DIET · GYMGYTE", 10, ELECTRIC, true);
  doc.y += 24;
  doc.text(`${first}'s 7-Day Diet Plan`, 22, INK, true);
  doc.y += 20;
  doc.text(
    `${input.age}y · ${input.sex} · ${input.heightCm}cm · ${input.weightKg}kg · goal: ${input.goal} · ${input.diet}`,
    10,
    MUTED,
  );
  doc.y += 14;
  doc.text(
    `Budget tier: ${budget.label} (${budget.weekly}/week · ${budget.monthly})`,
    10,
    INK,
    true,
  );
  doc.y += 16;
  doc.line();
  doc.y += 20;
  doc.motivationBanner();

  const cards: [string, string][] = [
    ["Target", `${target} kcal`],
    ["Protein", `${m.protein} g`],
    ["Carbs", `${m.carbs} g`],
    ["Fat", `${m.fat} g`],
    ["BMR", `${b} kcal`],
    ["Week Cost", `₹${total}`],
  ];
  const cols = 3;
  const cw = (doc.w - doc.m * 2 - 12 * (cols - 1)) / cols;
  cards.forEach(([label, value], i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = doc.m + col * (cw + 12);
    const y = doc.y + row * 62;
    doc.d.setDrawColor(RULE[0], RULE[1], RULE[2]);
    doc.d.setFillColor(250, 251, 253);
    doc.d.roundedRect(x, y, cw, 52, 8, 8, "FD");
    doc.d.setFont("helvetica", "normal");
    doc.d.setFontSize(8);
    doc.d.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
    doc.d.text(label.toUpperCase(), x + 12, y + 20);
    doc.d.setFont("helvetica", "bold");
    doc.d.setFontSize(14);
    doc.d.setTextColor(INK[0], INK[1], INK[2]);
    doc.d.text(value, x + 12, y + 40);
  });
  doc.y += 62 * Math.ceil(cards.length / cols) + 14;

  doc.ensure(80);
  doc.d.setFillColor(SAFFRON[0], SAFFRON[1], SAFFRON[2]);
  doc.d.roundedRect(doc.m, doc.y - 12, 120, 20, 6, 6, "F");
  doc.d.setFont("helvetica", "bold");
  doc.d.setFontSize(9);
  doc.d.setTextColor(255, 255, 255);
  doc.d.text(`GUIDANCE FOR ${first.toUpperCase()}`, doc.m + 8, doc.y + 2);
  doc.y += 20;
  guidanceFor(input.name, input).forEach((tip) => {
    doc.wrap(`•  ${tip}`, 10, INK);
    doc.y += 2;
  });
  doc.y += 12;

  for (const d of plan) {
    doc.ensure(140);
    doc.text(d.day, 14, INK, true);
    doc.d.setFillColor(INDIA_GREEN[0], INDIA_GREEN[1], INDIA_GREEN[2]);
    const badge = `~ ${d.dayCost}`;
    const bw = doc.d.getTextWidth(badge) + 18;
    doc.d.roundedRect(doc.w - doc.m - bw, doc.y - 12, bw, 18, 9, 9, "F");
    doc.d.setFont("helvetica", "bold");
    doc.d.setFontSize(9);
    doc.d.setTextColor(255, 255, 255);
    doc.d.text(badge, doc.w - doc.m - bw + 9, doc.y + 1);
    doc.y += 8;
    doc.line();
    doc.y += 14;
    for (const item of d.meals) {
      doc.ensure(50);
      doc.text(item.slot.toUpperCase(), 8, ELECTRIC, true);
      doc.d.setFont("helvetica", "normal");
      doc.d.setFontSize(9);
      doc.d.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
      doc.d.text(item.meal.cost, doc.w - doc.m, doc.y, { align: "right" });
      doc.y += 12;
      doc.text(item.meal.name, 11, INK, true);
      doc.y += 14;
      doc.wrap(item.meal.items.join(" · "), 10, MUTED);
      doc.y += 6;
    }
    doc.y += 12;
  }

  doc.ensure(80);
  doc.line();
  doc.y += 18;
  doc.wrap(
    `Note ${first}: costs are approximate and vary by city/season. This plan is general guidance and not medical advice — consult a dietician for medical conditions.`,
    8,
    MUTED,
  );

  doc.save(`gymgyte-indian-diet-${first.toLowerCase()}-${Date.now()}.pdf`);
}
