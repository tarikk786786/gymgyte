const BRANDS = [
  "Balanced",
  "High-protein",
  "Keto",
  "Vegan",
  "Vegetarian",
  "Push/Pull/Legs",
  "Upper/Lower",
  "Bodyweight",
];

export function Marquee() {
  return (
    <section className="border-y border-border/50 py-8" aria-label="Supported plan styles">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Works with every diet & split
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {BRANDS.map((it) => (
            <span
              key={it}
              className="font-display text-sm font-semibold tracking-wider text-muted-foreground/60"
            >
              {it}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
