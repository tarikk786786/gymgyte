import { PdfDoc, INK, MUTED, ELECTRIC, RULE } from "./core";
import { buildWorkoutPlan, type WorkoutInput } from "@/lib/planners";

export function exportWorkoutPdf(input: WorkoutInput) {
  const doc = new PdfDoc();
  const plan = buildWorkoutPlan(input);

  doc.header(
    "Your Weekly Workout Plan",
    `${input.daysPerWeek}-day split · ${input.experience} · ${input.equipment} · goal: ${input.goal}`,
  );

  const cards: [string, string][] = [
    ["Split", `${input.daysPerWeek}-day`],
    ["Focus", input.goal],
    ["Level", input.experience],
  ];
  const cw = (doc.w - doc.m * 2 - 12 * 2) / 3;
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
    doc.d.setFontSize(14);
    doc.d.setTextColor(INK[0], INK[1], INK[2]);
    doc.d.text(String(value), x + 12, doc.y + 42);
  });
  doc.y += 76;

  plan.forEach((d, idx) => {
    doc.ensure(100);
    doc.text(`Day ${idx + 1} · ${d.day}`, 13, INK, true);
    doc.d.setFillColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
    const w = doc.d.getTextWidth(d.focus) + 16;
    doc.d.roundedRect(doc.w - doc.m - w, doc.y - 12, w, 18, 9, 9, "F");
    doc.d.setFont("helvetica", "bold");
    doc.d.setFontSize(8);
    doc.d.setTextColor(255, 255, 255);
    doc.d.text(d.focus.toUpperCase(), doc.w - doc.m - w + 8, doc.y + 1);
    doc.y += 8;
    doc.line();
    doc.y += 16;

    doc.d.setFont("helvetica", "bold");
    doc.d.setFontSize(9);
    doc.d.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
    doc.d.text("EXERCISE", doc.m, doc.y);
    doc.d.text("SETS × REPS", doc.w - doc.m - 130, doc.y);
    doc.d.text("REST", doc.w - doc.m, doc.y, { align: "right" });
    doc.y += 6;
    doc.line(doc.y, RULE);
    doc.y += 14;

    for (const ex of d.exercises) {
      doc.ensure(20);
      doc.d.setFont("helvetica", "normal");
      doc.d.setFontSize(11);
      doc.d.setTextColor(INK[0], INK[1], INK[2]);
      doc.d.text(ex.name, doc.m, doc.y);
      doc.d.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
      doc.d.text(`${ex.sets} × ${ex.reps}`, doc.w - doc.m - 130, doc.y);
      doc.d.text(ex.rest, doc.w - doc.m, doc.y, { align: "right" });
      doc.y += 18;
    }
    doc.y += 14;
  });

  doc.ensure(60);
  doc.line();
  doc.y += 18;
  doc.wrap(
    "Warm up 5–10 min before every session. Stop any exercise that causes sharp pain and consult a qualified coach or physio.",
    8,
    MUTED,
  );

  doc.save(`gymgyte-workout-plan-${Date.now()}.pdf`);
}
