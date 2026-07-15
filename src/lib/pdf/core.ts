// Shared PDF primitives: brand palette, glyph-safe wrapper, PdfDoc class,
// motivational quote pool. Every planner PDF re-uses this module.
import { jsPDF } from "jspdf";

export const INK = [15, 23, 42] as const;
export const MUTED = [110, 122, 140] as const;
export const ELECTRIC = [132, 204, 22] as const; // lime — matches app accent
export const NEON = [56, 189, 248] as const; // cyan secondary
export const RULE = [226, 232, 240] as const;
export const BLACK = [12, 15, 20] as const;

export type RGB = readonly [number, number, number];

// A rotating pool of motivational lines. One is chosen per PDF export.
const MOTIVATION_POOL = [
  "Discipline beats motivation. Every single day.",
  "The pain you feel today is the strength you'll feel tomorrow.",
  "Small steps, every day. Iron rusts, consistency doesn't.",
  "You don't need more time. You need more focus.",
  "Fuel the body. Train the mind. Own the day.",
  "One more rep. One more meal. One more day.",
  "Show up when you don't feel like it — that's where growth lives.",
  "Consistency compounds — like interest on iron.",
];
export function pickQuote() {
  return MOTIVATION_POOL[Math.floor(Math.random() * MOTIVATION_POOL.length)];
}

// Normalize Unicode not present in Helvetica's built-in glyph set.
export function pdfSafe(s: string): string {
  return s
    .replace(/₹/g, "Rs.")
    .replace(/≈/g, "~")
    .replace(/–/g, "-")
    .replace(/—/g, "-")
    .replace(/×/g, "x")
    .replace(/·/g, "-")
    .replace(/["""]/g, '"')
    .replace(/['']/g, "'");
}

export class PdfDoc {
  d: jsPDF;
  y = 56;
  w: number;
  h: number;
  m = 48;

  constructor() {
    this.d = new jsPDF({ unit: "pt", format: "a4" });
    this.w = this.d.internal.pageSize.getWidth();
    this.h = this.d.internal.pageSize.getHeight();
    // Monkey-patch d.text so every write is glyph-safe.
    const originalText = this.d.text.bind(this.d);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (this.d as any).text = (str: string | string[], x: number, yy: number, opts?: any) => {
      const safe = Array.isArray(str) ? str.map(pdfSafe) : pdfSafe(str);
      return originalText(safe, x, yy, opts);
    };
  }

  ensure(space: number) {
    if (this.y + space > this.h - 56) {
      this.d.addPage();
      this.y = 56;
    }
  }
  text(str: string, size = 11, color: RGB = INK, bold = false, x = this.m) {
    this.d.setFont("helvetica", bold ? "bold" : "normal");
    this.d.setFontSize(size);
    this.d.setTextColor(color[0], color[1], color[2]);
    this.d.text(str, x, this.y);
  }
  line(y = this.y, color: RGB = RULE) {
    this.d.setDrawColor(color[0], color[1], color[2]);
    this.d.setLineWidth(0.6);
    this.d.line(this.m, y, this.w - this.m, y);
  }
  wrap(str: string, size = 10, color: RGB = MUTED, x = this.m, maxWidth = this.w - this.m * 2) {
    this.d.setFont("helvetica", "normal");
    this.d.setFontSize(size);
    this.d.setTextColor(color[0], color[1], color[2]);
    const lines = this.d.splitTextToSize(str, maxWidth);
    for (const l of lines) {
      this.ensure(size * 1.3);
      this.d.text(l, x, this.y);
      this.y += size * 1.3;
    }
  }
  footer() {
    const pages = this.d.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      this.d.setPage(i);
      // Footer band
      this.d.setFillColor(BLACK[0], BLACK[1], BLACK[2]);
      this.d.rect(0, this.h - 46, this.w, 46, "F");
      this.d.setFillColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
      this.d.rect(0, this.h - 46, this.w, 2, "F");

      // Left: brand + tarikislam.in
      this.d.setFont("helvetica", "bold");
      this.d.setFontSize(9);
      this.d.setTextColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
      this.d.text("GYMGYTE", this.m, this.h - 26);
      this.d.setFont("helvetica", "normal");
      this.d.setFontSize(8);
      this.d.setTextColor(255, 255, 255);
      this.d.text("Made by tarikislam.in  ·  tarikislam.in", this.m, this.h - 14);

      // Middle: Vaidya health CTA
      this.d.setFont("helvetica", "bold");
      this.d.setFontSize(8);
      this.d.setTextColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
      this.d.text("HEALTH ISSUE?", this.w / 2, this.h - 26, { align: "center" });
      this.d.setFont("helvetica", "normal");
      this.d.setTextColor(255, 255, 255);
      this.d.text("Visit vaidya.tarikislam.in for guidance", this.w / 2, this.h - 14, {
        align: "center",
      });

      // Right: page counter
      this.d.setFont("helvetica", "bold");
      this.d.setFontSize(9);
      this.d.setTextColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
      this.d.text(`${i} / ${pages}`, this.w - this.m, this.h - 20, { align: "right" });
    }
  }
  header(title: string, subtitle: string) {
    // Top brand band — solid black with lime keyline
    this.d.setFillColor(BLACK[0], BLACK[1], BLACK[2]);
    this.d.rect(0, 0, this.w, 84, "F");
    this.d.setFillColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
    this.d.rect(0, 84, this.w, 4, "F");

    // Brand mark
    this.d.setFillColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
    this.d.roundedRect(this.m, 24, 40, 40, 8, 8, "F");
    this.d.setFont("helvetica", "bold");
    this.d.setFontSize(20);
    this.d.setTextColor(BLACK[0], BLACK[1], BLACK[2]);
    this.d.text("G", this.m + 12, 52);

    // Wordmark
    this.d.setFont("helvetica", "bold");
    this.d.setFontSize(18);
    this.d.setTextColor(255, 255, 255);
    this.d.text("GYMGYTE", this.m + 52, 46);
    this.d.setFont("helvetica", "normal");
    this.d.setFontSize(8);
    this.d.setTextColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
    this.d.text("STRENGTH · FUEL · DISCIPLINE", this.m + 52, 60);

    // Right-side stamp
    this.d.setFont("helvetica", "bold");
    this.d.setFontSize(8);
    this.d.setTextColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
    this.d.text("BY TARIKISLAM.IN", this.w - this.m, 40, { align: "right" });
    this.d.setFont("helvetica", "normal");
    this.d.setTextColor(255, 255, 255);
    this.d.text("vaidya.tarikislam.in · health guidance", this.w - this.m, 54, { align: "right" });

    // Title block
    this.y = 118;
    this.text(title, 24, INK, true);
    this.y += 20;
    this.text(subtitle, 10, MUTED);
    this.y += 22;
    this.motivationBanner();
  }
  motivationBanner(quote = pickQuote()) {
    this.d.setFillColor(ELECTRIC[0], ELECTRIC[1], ELECTRIC[2]);
    this.d.roundedRect(this.m, this.y - 4, this.w - this.m * 2, 30, 6, 6, "F");
    this.d.setFont("helvetica", "bold");
    this.d.setFontSize(8);
    this.d.setTextColor(BLACK[0], BLACK[1], BLACK[2]);
    this.d.text("DAILY FUEL", this.m + 12, this.y + 6);
    this.d.setFont("helvetica", "bolditalic");
    this.d.setFontSize(10);
    this.d.text(`"${quote}"`, this.m + 66, this.y + 6);
    this.y += 42;
  }
  save(name: string) {
    this.footer();
    this.d.save(name);
  }
}
