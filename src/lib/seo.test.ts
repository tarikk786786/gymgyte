import { describe, expect, test } from "bun:test";
import { faqSchema, pageHead } from "./seo";

describe("SEO helpers", () => {
  test("emits canonical, Open Graph, and Twitter metadata", () => {
    const result = pageHead({ title: "Page — GymGyte", description: "Description", path: "/diet" });
    expect(result.links).toContainEqual({ rel: "canonical", href: "/diet" });
    expect(result.meta).toContainEqual({ property: "og:url", content: "/diet" });
    expect(result.meta).toContainEqual({ name: "twitter:card", content: "summary" });
  });
  test("maps FAQ content into JSON-LD", () => {
    const schema = faqSchema([{ q: "Is it free?", a: "Yes." }]);
    expect(schema.mainEntity[0]).toMatchObject({
      name: "Is it free?",
      acceptedAnswer: { text: "Yes." },
    });
  });
});
