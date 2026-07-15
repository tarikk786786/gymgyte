import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { Eyebrow } from "./Eyebrow";
import type { ReactNode } from "react";

/**
 * Section H2 with optional eyebrow chip and description.
 * Splits `title` around `accent` to render the gradient span.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  className = "",
  align = "left",
}: {
  eyebrow?: ReactNode;
  title: string;
  accent?: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) {
  const [before, after] = accent ? title.split(accent) : [title, ""];
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={fadeUp}
      className={`${align === "center" ? "text-center mx-auto" : ""} max-w-2xl ${className}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        className={`${eyebrow ? "mt-4" : ""} font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl`}
      >
        {before}
        {accent && <span className="gradient-text">{accent}</span>}
        {after}
      </h2>
      {description && <p className="mt-4 text-muted-foreground">{description}</p>}
    </motion.div>
  );
}
