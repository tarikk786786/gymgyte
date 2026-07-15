import { motion } from "framer-motion";
import { Dumbbell, Flame, Zap, type LucideIcon } from "lucide-react";
import { fadeUp } from "@/lib/motion";

const TODAY = [
  ["Bench Press", "4 × 6"],
  ["Incline DB Press", "3 × 10"],
  ["Cable Fly", "3 × 12"],
  ["Skullcrushers", "3 × 10"],
  ["Rope Pushdown", "4 × 12"],
] as const;

const BARS = [30, 42, 38, 55, 48, 62, 58, 72, 68, 80, 76, 92];

export function ShowcaseDashboard() {
  return (
    <section className="relative py-24" aria-label="Sample dashboard">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative overflow-hidden rounded-3xl gradient-border glass p-6 md:p-10"
        >
          <div className="grid gap-8 md:grid-cols-3">
            <ShowcaseStat
              label="Weekly volume"
              value="42,180"
              unit="kg"
              trend="+18%"
              icon={Dumbbell}
            />
            <ShowcaseStat
              label="Calories burned"
              value="8,742"
              unit="kcal"
              trend="+6%"
              icon={Flame}
              accent="neon"
            />
            <ShowcaseStat label="Streak" value="47" unit="days" trend="Personal best" icon={Zap} />
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-[2fr_1fr]">
            <div className="rounded-2xl border border-border/70 bg-card/60 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    Progress
                  </div>
                  <div className="font-display text-lg font-semibold">
                    Volume lifted — last 12 weeks
                  </div>
                </div>
                <div className="rounded-full bg-[var(--neon)]/10 px-3 py-1 text-xs font-medium text-[var(--neon)]">
                  +34%
                </div>
              </div>
              <BarChart bars={BARS} />
            </div>
            <div className="rounded-2xl border border-border/70 bg-card/60 p-6">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                Today's plan
              </div>
              <div className="mt-1 font-display text-lg font-semibold">
                Push · Chest &amp; Triceps
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                {TODAY.map(([n, s]) => (
                  <li
                    key={n}
                    className="flex items-center justify-between rounded-xl border border-border/60 bg-background/40 px-3 py-2"
                  >
                    <span>{n}</span>
                    <span className="text-muted-foreground">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ShowcaseStat({
  label,
  value,
  unit,
  trend,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  unit: string;
  trend: string;
  icon: LucideIcon;
  accent?: "neon";
}) {
  const color = accent === "neon" ? "text-[var(--neon)]" : "text-[var(--electric)]";
  return (
    <div className="rounded-2xl border border-border/70 bg-card/60 p-6">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <div className="font-display text-3xl font-bold">{value}</div>
        <div className="text-sm text-muted-foreground">{unit}</div>
      </div>
      <div className={`mt-1 text-xs ${color}`}>{trend}</div>
    </div>
  );
}

function BarChart({ bars }: { bars: number[] }) {
  return (
    <div className="flex h-40 items-end gap-2" role="img" aria-label="12-week volume trend">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 rounded-md"
          style={{ background: "var(--gradient-brand)", opacity: 0.5 + (i / bars.length) * 0.5 }}
        />
      ))}
    </div>
  );
}
