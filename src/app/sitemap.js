import { fetchPublishedPostsForSitemap } from "@/lib/wordpress";

/** Canonical production origin (HTTPS, non-WWW). */
const SITE_URL = "https://pbs.nyc";

/**
 * Always resolve against the live CMS so newly published posts appear in
 * /sitemap.xml without a frontend redeploy. Crawlers hit this infrequently.
 */
export const dynamic = "force-dynamic";

/**
 * 25 static indexable routes (no CMS lastmod available → omit lastmod).
 */
const STATIC_ROUTES = [
  "/",
  "/services",
  "/owner-representative",
  "/property-management",
  "/expediting-services",
  "/inspection-services",
  "/inspection-services/boiler-inspection",
  "/inspection-services/sh-inspection",
  "/inspection-services/elevator-inspection",
  "/law/local-law",
  "/law/local-law-parking",
  "/law/local-law-parapet",
  "/law/local-law-152",
  "/local-law-guide",
  "/alert-system-guide",
  "/blog",
  "/about-us",
  "/about-us/our-team",
  "/about-us/our-values",
  "/contacts",
  "/faqs",
  "/alert",
  "/privacy-policy",
  "/terms-of-service",
  "/cookies-policy",
];

/** Seven Alert System Guide articles (static app routes). */
const ALERT_SYSTEM_GUIDE_SLUGS = [
  "understanding-pbs-alert-system",
  "add-manage-properties",
  "manage-your-property-profile",
  "managing-property-profile",
  "understanding-and-managing-your-pbs-alerts",
  "ticket-system-and-support",
  "hpd-mailing-guide",
];

function canonicalUrl(path) {
  if (!path || path === "/") {
    return SITE_URL;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

function entryForPath(path, lastModified) {
  const entry = { url: canonicalUrl(path) };
  if (lastModified) {
    entry.lastModified = lastModified;
  }
  return entry;
}

/**
 * Dynamic /sitemap.xml — static pages + Alert guides + live CMS posts.
 * Omits changefreq and priority. lastmod only when CMS provides a real date.
 */
export default async function sitemap() {
  const { blogPosts, localLawGuides } = await fetchPublishedPostsForSitemap();

  return [
    ...STATIC_ROUTES.map((path) => entryForPath(path)),
    ...ALERT_SYSTEM_GUIDE_SLUGS.map((slug) =>
      entryForPath(`/alert-system-guide/${slug}`)
    ),
    ...blogPosts.map((post) =>
      entryForPath(`/blog/${post.slug}`, post.lastModified)
    ),
    ...localLawGuides.map((post) =>
      entryForPath(`/local-law-guide/${post.slug}`, post.lastModified)
    ),
  ];
}
