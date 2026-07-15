import { createFileRoute } from "@tanstack/react-router";
import { RouteError, RouteNotFound } from "@/components/shared/RouteError";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Marquee } from "@/components/landing/Marquee";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { pageHead, webAppSchema, faqSchema } from "@/lib/seo";
import { FaqSection } from "@/components/shared/FaqSection";

const LANDING_FAQ = [
  {
    q: "Is GymGyte really free?",
    a: "Yes — every tool (diet, Indian budget diet, workout plan, PDF export) is 100% free with no signup, login, or paywall.",
  },
  {
    q: "Do you store my data?",
    a: "No. Everything runs in your browser. Your details are never sent to a server and disappear when you close the tab.",
  },
  {
    q: "What can I generate?",
    a: "A personalized 7-day diet plan, a ₹-tuned 7-day Indian meal plan by budget tier, and a weekly workout split (3–6 days) — each with a print-ready PDF.",
  },
  {
    q: "Who made GymGyte?",
    a: "Built by Tarik Islam (tarikislam.in) — a free set of fitness planning tools with no ads, tracking, or subscriptions.",
  },
];

export const Route = createFileRoute("/")({
  component: Landing,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  head: () =>
    pageHead({
      title: "GymGyte — Free Diet & Workout Plan Maker (PDF, No Signup)",
      description:
        "Generate a personalized 7-day diet plan, Indian budget meal plan, or weekly workout split — instant PDF, no signup. Free tools by tarikislam.in.",
      path: "/",
      jsonLd: [
        webAppSchema({
          name: "GymGyte",
          description:
            "Free diet, Indian budget meal, and workout plan generators with PDF export.",
          path: "/",
        }),
        faqSchema(LANDING_FAQ),
      ],
    }),
});

function Landing() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <Nav />
      <main id="main-content">
        <Hero />
        <Marquee />
        <Features />
        <HowItWorks />
        <CTA />
        <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <FaqSection items={LANDING_FAQ} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
