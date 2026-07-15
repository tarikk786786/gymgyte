import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FEATURES, type Feature } from "@/data/landing";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Features() {
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={
            <>
              <Sparkles className="h-3 w-3 text-[var(--neon)]" aria-hidden="true" /> Everything you
              need
            </>
          }
          title="An entire training team, in your pocket."
          accent="in your pocket."
          description="Trainer, nutritionist, physio, and analyst — all powered by AI, all working together."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature: f, index }: { feature: Feature; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-2xl glass p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full opacity-0 blur-3xl transition group-hover:opacity-30"
        style={{ background: "var(--gradient-brand)" }}
      />
      <div className="grid h-11 w-11 place-items-center rounded-xl border border-border/80 bg-card">
        <f.icon className="h-5 w-5 text-[var(--electric)]" strokeWidth={2} aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
    </motion.article>
  );
}
