import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { execFileSync } from 'node:child_process';

import { authorProfiles, categoryMeta, entityMetaBySlug, knowledgeEntities } from '../data/content-taxonomy';
import { localeRoutes } from '../data/locales';
import { alternatesForPath, localeAlternates } from '../data/locales/shared';
import {
  alternatesForSearchPage,
  localizedSearchPageSlugs,
  localizedSearchPageUrl,
  type SearchLocale,
} from '../data/locales/search-pages';
import { localizedArticleUrl, type ArticleLocale } from '../data/locales/article-translations';
import { articleAlternatesFor, publishedLocalesByOriginal } from '../lib/article-alternates';
import { searchPageRoutes } from '../data/search-pages';
import { indexableRoutes, toAbsoluteUrl } from '../data/site-config';
import {
  articleUrl,
  authorUrl,
  categoryUrl,
  entityUrl,
  getPublishedArticles,
} from '../lib/content';

function toDateOnly(value: string | Date) {
  const date = typeof value === 'string' ? new Date(`${value}T12:00:00`) : value;
  return date.toISOString().slice(0, 10);
}

type SitemapAlternate = {
  hreflang: string;
  href: string;
};

type SitemapUrl = {
  route: string;
  // Left out of the sitemap when there is no date we can stand behind.
  lastmod?: string | Date;
  alternates?: readonly SitemapAlternate[];
};

function absoluteAlternates(alternates: readonly SitemapAlternate[]) {
  return alternates.map((alternate) => ({
    ...alternate,
    href: toAbsoluteUrl(alternate.href),
  }));
}

function sitemapEntry({ route, lastmod, alternates = [] }: SitemapUrl) {
  const alternateLinks = absoluteAlternates(alternates)
    .map(
      (alternate) =>
        `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${alternate.href}" />`,
    )
    .join('\n');

  return [
    '  <url>',
    `    <loc>${toAbsoluteUrl(route)}</loc>`,
    alternateLinks,
    lastmod ? `    <lastmod>${toDateOnly(lastmod)}</lastmod>` : '',
    '  </url>',
  ]
    .filter(Boolean)
    .join('\n');
}

// The day a page's own content last changed, checked against git history.
// Pages built from shared data files cannot be dated by those files: one edit
// would re-date every page. Update the entry when you edit one of these pages.
// A page without an entry gets no lastmod, which is better than a wrong one.
const pageDates: Record<string, string> = {
  '/': '2026-12-13',
  '/doctor-report/': '2026-11-22',
  '/zebra-vs-bearable/': '2026-11-22',
  ...Object.fromEntries(
    Object.values(localeRoutes).flatMap((localeRoute) =>
      ['knowledge/', 'knowledge/eds/', 'knowledge/heds/'].map((page) => [`${localeRoute}${page}`, '2026-12-20']),
    ),
  ),
};

function getFileDate(path: string) {
  // Only for a page whose content lives in its own file.
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', path], {
      cwd: process.cwd(),
      encoding: 'utf8',
    }).trim() || undefined;
  } catch {
    return undefined;
  }
}

// A listing page changes when an article is added to it.
function newestPublishedAt(articles: { data: { publishedAt?: string } }[]) {
  return articles.map((article) => article.data.publishedAt).sort().at(-1);
}

export const GET: APIRoute = async () => {
  const articles = getPublishedArticles(await getCollection('articles'));
  const localizedArticles = getPublishedArticles(await getCollection('localizedArticles') as never);
  const indexableArticles = articles.filter((article) => !article.data.noindex);
  const indexableLocalizedArticles = localizedArticles.filter((article) => !article.data.noindex);
  const localesByOriginal = await publishedLocalesByOriginal();
  const alternatesForArticle = (originalSlug: string) => articleAlternatesFor(originalSlug, localesByOriginal);

  const articleLastmodByRoute = new Map(
    indexableArticles.map((article) => [
      articleUrl(article.id),
      article.data.updatedAt || article.data.publishedAt || article.data.scheduledAt,
    ]),
  );

  const categoryRoutes = Object.values(categoryMeta)
    .filter((category) => articles.some((article) => article.data.categories.includes(category.name)))
    .map((category) => {
      const route = categoryUrl(category.slug);
      const lastmod = newestPublishedAt(
        articles.filter((article) => article.data.categories.includes(category.name)),
      );

      return { route, lastmod };
    });

  const knowledgeRoutes = Object.values(entityMetaBySlug)
    .map((entity) => {
      const route = entityUrl(entity.slug);
      return { route, lastmod: pageDates[route], alternates: alternatesForPath(`/knowledge/${entity.slug}/`) };
    });

  const authorRoutes = Object.values(authorProfiles).map((author) => ({ route: authorUrl(author.slug) }));

  const urls: SitemapUrl[] = [
    ...indexableRoutes.map((route) => ({
      route,
      lastmod: route === '/blog/' ? newestPublishedAt(articles) : pageDates[route],
      alternates: route === '/' ? localeAlternates : alternatesForPath(route),
    })),
    { route: '/about/', lastmod: getFileDate('src/pages/about.astro') },
    { route: '/how-we-write-health-content/', lastmod: getFileDate('src/pages/how-we-write-health-content.astro') },
    ...Object.values(localeRoutes)
      .filter((route) => route !== '/')
      .map((route) => ({
        route,
        lastmod: pageDates[route],
        alternates: localeAlternates,
      })),
    ...Object.values(localeRoutes)
      .filter((route) => route !== '/')
      .flatMap((localeRoute) =>
        ['/blog/', '/knowledge/', '/privacy/', '/terms/', '/support/'].map((page) => {
          const route = `${localeRoute}${page.replace(/^\//, '')}`;
          const lastmod = page === '/blog/'
            ? newestPublishedAt(localizedArticles.filter((article) => `/${article.data.locale}/` === localeRoute))
            : pageDates[route];

          return { route, lastmod, alternates: alternatesForPath(page) };
        }),
      ),
    ...Object.values(localeRoutes)
      .filter((route) => route !== '/')
      .flatMap((localeRoute) =>
        knowledgeEntities.map((entity) => {
          const route = `${localeRoute}knowledge/${entity.slug}/`;

          return {
            route,
            lastmod: pageDates[route],
            alternates: alternatesForPath(`/knowledge/${entity.slug}/`),
          };
        }),
      ),
    ...searchPageRoutes.map((route) => {
      const slug = route.replace(/^\/|\/$/g, '');

      return {
        route,
        lastmod: pageDates[route],
        alternates: alternatesForSearchPage(slug),
      };
    }),
    ...(['de-de', 'es-es', 'fr-fr'] as const satisfies readonly SearchLocale[]).flatMap((locale) =>
      localizedSearchPageSlugs.map((slug) => ({
        route: localizedSearchPageUrl(locale, slug),
        alternates: alternatesForSearchPage(slug),
      })),
    ),
    { route: '/authors/' },
    ...authorRoutes,
    ...categoryRoutes,
    ...knowledgeRoutes,
    ...indexableArticles.map((article) => ({
      route: articleUrl(article.id),
      lastmod: articleLastmodByRoute.get(articleUrl(article.id)),
      alternates: alternatesForArticle(article.id),
    })),
    ...indexableLocalizedArticles.map((article) => ({
      route: localizedArticleUrl(article.data.locale as ArticleLocale, article.data.originalSlug),
      lastmod: article.data.updatedAt || article.data.publishedAt,
      alternates: alternatesForArticle(article.data.originalSlug),
    })),
  ]
    .map((url) => sitemapEntry(url))
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
