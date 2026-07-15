import { motion } from "framer-motion";
import { HOW_STEPS } from "@/data/landing";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function HowItWorks() {
  return (
    <section id="how" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="From zero to personalized in one minute." accent="personalized" />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {HOW_STEPS.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl glass p-8"
            >
              <div className="font-display text-5xl font-bold gradient-text">{s.n}</div>
              <div className="mt-4 font-display text-xl font-semibold">{s.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
