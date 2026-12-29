const TAG_DEFINITIONS: Record<string, string> = {
  "日記": "diary",
  "ブログ": "blog",
  "Next.js": "nextjs",
  "React": "react",
  "Web開発": "web-dev",
  "デザイン": "design",
  "CSS": "css",
  "開発ツール": "dev-tools",
  "AI": "ai",
  "アルゴリズム": "algorithm",
  "動的計画法": "dynamic-programming",
  "サッカー": "soccer",
};

const SLUG_TO_NAME = Object.fromEntries(
  Object.entries(TAG_DEFINITIONS).map(([name, slug]) => [slug, name])
);

export function getTagSlug(tagName: string): string {
  return TAG_DEFINITIONS[tagName] ?? tagName.toLowerCase().replace(/\s+/g, "-");
}

export function getTagName(slug: string): string | undefined {
  return SLUG_TO_NAME[slug];
}
