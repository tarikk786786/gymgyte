import {
  FileDown,
  Dumbbell,
  Apple,
  Wallet,
  ShieldCheck,
  Zap,
  Printer,
  Sparkles,
  Layers,
  type LucideIcon,
} from "lucide-react";

export type Feature = { icon: LucideIcon; title: string; desc: string };

export const FEATURES: Feature[] = [
  {
    icon: Apple,
    title: "7-Day Diet Plan",
    desc: "Balanced, keto, high-protein, vegan and more — with macros calculated from your body.",
  },
  {
    icon: Dumbbell,
    title: "Weekly Workout Split",
    desc: "3 to 6 day splits tuned to your goal, experience and equipment.",
  },
  {
    icon: FileDown,
    title: "Instant PDF Download",
    desc: "Every plan exports as a clean, printable PDF you can take to the gym or kitchen.",
  },
  { icon: Wallet, title: "100% Free", desc: "No signup, no login, no credit card. Ever." },
  {
    icon: ShieldCheck,
    title: "Private by design",
    desc: "Everything runs in your browser. Your body metrics never leave your device.",
  },
  {
    icon: Zap,
    title: "Under 30 seconds",
    desc: "Answer 6 questions, get a full plan you can actually follow.",
  },
  {
    icon: Sparkles,
    title: "Science-backed",
    desc: "Mifflin-St Jeor for calories, evidence-based rep ranges per goal.",
  },
  {
    icon: Printer,
    title: "Printer-friendly",
    desc: "Structured PDF with day-by-day layout, sets, reps, rest and meal lists.",
  },
  {
    icon: Layers,
    title: "Any equipment",
    desc: "Full gym, dumbbells only, or bodyweight — you'll get a plan that fits.",
  },
];

export const HOW_STEPS = [
  {
    n: "01",
    title: "Enter your details",
    desc: "Age, weight, goal, equipment. Six questions, no signup.",
  },
  {
    n: "02",
    title: "Generate your plan",
    desc: "See macros and a full 7-day plan or weekly split instantly.",
  },
  {
    n: "03",
    title: "Download the PDF",
    desc: "One click. Print it, save it, share it — it's yours.",
  },
];
