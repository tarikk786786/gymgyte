import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, FileDown } from "lucide-react";
import { fadeUp } from "@/lib/motion";

export function CTA() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative overflow-hidden rounded-3xl gradient-border p-8 text-center sm:p-12 md:p-20"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "var(--gradient-radial)" }}
          />
          <div className="relative">
            <FileDown className="mx-auto h-8 w-8 text-[var(--neon)]" aria-hidden="true" />
            <h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl md:text-6xl">
              Get your plan <span className="gradient-text">as a PDF.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground sm:text-base">
              A full week of meals and workouts, ready to print. No signup, no email — just a
              download.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/diet"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60 glow-blue"
                style={{ background: "var(--gradient-brand)" }}
              >
                Get Diet PDF
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/workout"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60"
              >
                Get Workout PDF
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
