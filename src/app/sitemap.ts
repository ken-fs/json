import { MetadataRoute } from 'next';
import { TOOL_IDS } from '@/lib/tools';
import { WIKI_ARTICLES, WIKI_LOCALES } from '@/lib/wikiMeta';

export const dynamic = 'force-static';

/**
 * Two rules this file exists to hold.
 *
 * **Every URL ends in a slash.** `next.config.ts` sets `trailingSlash: true`, so
 * `/tools` 301s to `/tools/`. This file used to omit the slash, which meant 47 of
 * the 48 listed URLs were redirects — the sitemap was asking Google to crawl
 * addresses that all bounce, and contradicting the canonical tags at the same
 * time.
 *
 * **Nothing is listed twice or derived by hand.** Tool routes come from
 * `TOOL_IDS`, wiki routes from `WIKI_ARTICLES` × `WIKI_LOCALES`. A new tool or a
 * seventh article appears here without anyone remembering to add it.
 */

/**
 * `lastmod` for pages whose content is code, not prose.
 *
 * Every URL used to carry `new Date().toISOString()` — the build time. That
 * claimed all 49 pages were revised on every deploy, and directly contradicted
 * the `article:modified_time` on the wiki pages, which is a real date. Google
 * discounts a `lastmod` it catches lying, so an inaccurate one is worse than none.
 *
 * Wiki articles use their own `revised` date instead of this constant. Bump this
 * when a tool's behaviour or copy actually changes.
 */
const TOOLS_REVISED = '2026-10-13';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.json.how';

  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: TOOLS_REVISED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/tools/`,
      lastModified: TOOLS_REVISED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified: TOOLS_REVISED,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    // Policy pages. Low priority — they exist for readers and for AdSense, not
    // to rank — but they are real routes, so they belong in the sitemap.
    {
      url: `${baseUrl}/privacy/`,
      lastModified: '2026-11-29',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms/`,
      lastModified: TOOLS_REVISED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/contact/`,
      lastModified: TOOLS_REVISED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    // The language picker. Not a locale index — see `src/app/wiki/page.tsx`.
    {
      url: `${baseUrl}/wiki/`,
      lastModified: TOOLS_REVISED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  for (const id of TOOL_IDS) {
    routes.push({
      url: `${baseUrl}/${id}/`,
      lastModified: TOOLS_REVISED,
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  }

  // Intent pages — the same formatter workspace aimed at its three big
  // standalone intents. Not in TOOL_IDS (they have no converter).
  for (const slug of ['json-validator', 'json-minifier', 'json-viewer', 'jsonpath', 'json-diff']) {
    routes.push({
      url: `${baseUrl}/${slug}/`,
      lastModified: '2026-11-29',
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  }

  // Per-locale revision overrides when a single language page is updated
  // independently of the other three locales.
  const WIKI_LOCALE_REVISED: Partial<Record<string, string>> = {
    'es/json-api-best-practices': '2026-11-29',
    'pt/json-validation': '2026-11-29',
  };

  // A locale index is only as fresh as the newest article it lists. `string`, not
  // inferred: `WIKI_ARTICLES` is `as const`, so the accumulator would otherwise
  // narrow to the first entry's literal date and fail to compile the moment two
  // articles carry different dates — which is the normal case.
  const newestArticle = WIKI_ARTICLES.reduce<string>(
    (latest, article) => (article.revised > latest ? article.revised : latest),
    WIKI_ARTICLES[0].revised,
  );

  for (const locale of WIKI_LOCALES) {
    const localeNewest = Object.entries(WIKI_LOCALE_REVISED)
      .filter(([key]) => key.startsWith(`${locale}/`))
      .reduce((latest, [, date]) => (date && date > latest ? date : latest), newestArticle);

    routes.push({
      url: `${baseUrl}/wiki/${locale}/`,
      lastModified: localeNewest,
      changeFrequency: 'monthly',
      priority: 0.7,
    });

    for (const { slug, revised } of WIKI_ARTICLES) {
      routes.push({
        url: `${baseUrl}/wiki/${locale}/${slug}/`,
        lastModified: WIKI_LOCALE_REVISED[`${locale}/${slug}`] ?? revised,
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  return routes;
}
