// Central SEO helper: every route calls pageHead(...) so metadata shape stays
// consistent (title, description, canonical, og:*, twitter:*, optional image).
//
// Design notes:
// - No project domain is set yet → we use RELATIVE URLs for canonical & og:url.
//   Crawlers resolve them against the request host, so the same code works on
//   the preview URL, the eventual custom domain, and any future rename.
// - canonical is emitted as a <link> and lives on LEAF routes only. TanStack
//   Router dedupes <meta> by name/property but concatenates <link>, so a
//   canonical in __root.tsx would double up.
// - og:image is optional and should only be set on leaf routes. Skipped by
//   default — hosting injects a screenshot fallback.

export type MetaTag =
  | { title: string }
  | { charSet: string }
  | { name: string; content: string }
  | { property: string; content: string };

export type LinkTag = { rel: string; href: string; [key: string]: string };

export type ScriptTag = {
  type: "application/ld+json";
  children: string;
};

export interface PageHeadOptions {
  /** Page <title> and og:title. Include brand suffix (e.g. "— GymGyte"). */
  title: string;
  /** Meta description + og:description. Keep under 160 characters. */
  description: string;
  /** Path-only URL for canonical + og:url, e.g. "/diet". Required for leaves. */
  path: string;
  /** og:type — "website" (default), "article", "product", etc. */
  ogType?: string;
  /** Optional share image (absolute URL preferred). Omit for hosting default. */
  image?: string;
  /** Extra JSON-LD blocks to append (WebApplication, FAQPage, HowTo, …). */
  jsonLd?: object[];
}

export interface HeadResult {
  meta: MetaTag[];
  links: LinkTag[];
  scripts: ScriptTag[];
}

export function pageHead(opts: PageHeadOptions): HeadResult {
  const { title, description, path, ogType = "website", image, jsonLd } = opts;

  const meta: MetaTag[] = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: ogType },
    { property: "og:url", content: path },
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];

  if (image) {
    meta.push({ property: "og:image", content: image }, { name: "twitter:image", content: image });
  }

  const links: LinkTag[] = [{ rel: "canonical", href: path }];

  const scripts: ScriptTag[] =
    jsonLd?.map((obj) => ({
      type: "application/ld+json" as const,
      children: JSON.stringify(obj),
    })) ?? [];

  return { meta, links, scripts };
}

/** Standard WebApplication JSON-LD for a free browser tool page. */
export function webAppSchema(opts: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: opts.name,
    description: opts.description,
    url: opts.path,
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "GymGyte", url: "https://tarikislam.in" },
  };
}

/** Standard HowTo JSON-LD for a "fill form → generate → download" planner. */
export function howToSchema(opts: { name: string; description: string; steps: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    step: opts.steps.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: `Step ${i + 1}`,
      text,
    })),
  };
}

/** FAQPage JSON-LD. Answers must also render visibly on the page. */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
