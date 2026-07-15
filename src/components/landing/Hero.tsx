import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, FileDown, Check, Heart, Activity, type LucideIcon } from "lucide-react";
import { Hero3D } from "@/components/landing/Hero3D";
import { fadeUp } from "@/lib/motion";
import { Eyebrow } from "@/components/shared/Eyebrow";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 md:pt-48 md:pb-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-radial)" }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:gap-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <Eyebrow>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--neon)] animate-pulse-glow"
              aria-hidden="true"
            />
            The best diet & workout planner · Instant PDF
          </Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
            The best <span className="gradient-text">Diet & Workout</span> plan maker.
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            Answer six questions and download a personalized 7-day meal plan and weekly training
            split as a clean PDF. No account. No email. No paywall.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/diet"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60 glow-blue"
              style={{ background: "var(--gradient-brand)" }}
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Make my Diet Plan</span>
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/workout"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Make my Workout Plan
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
            {["No signup", "No login", "PDF download included"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[var(--neon)]" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <Hero3D />
          <FloatBadge
            icon={Heart}
            accent="neon"
            label="Target macros"
            value="180g"
            unit="protein"
            className="absolute -left-4 top-10 md:-left-10"
            delay={0.4}
          />
          <FloatBadge
            icon={Activity}
            accent="electric"
            label="Weekly volume"
            value="12"
            unit="workouts"
            className="absolute -right-4 bottom-16 md:-right-6"
            delay={0.7}
          />
        </motion.div>
      </div>
    </section>
  );
}

function FloatBadge({
  icon: Icon,
  accent,
  label,
  value,
  unit,
  className,
  delay,
}: {
  icon: LucideIcon;
  accent: "neon" | "electric";
  label: string;
  value: string;
  unit: string;
  className?: string;
  delay: number;
}) {
  const color = accent === "neon" ? "text-[var(--neon)]" : "text-[var(--electric)]";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className={`glass flex items-center gap-3 rounded-2xl px-4 py-3 animate-float ${className ?? ""}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
      <div>
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-display text-lg font-bold">
          {value} <span className="text-xs text-muted-foreground">{unit}</span>
        </div>
      </div>
    </motion.div>
  );
}
