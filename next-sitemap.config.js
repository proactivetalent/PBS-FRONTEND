/**
 * Legacy next-sitemap config (disabled).
 *
 * Sitemap generation now lives in `src/app/sitemap.js` so published blog
 * articles and Local Law Guides are pulled from the WordPress CMS at request
 * time (revalidate: 300) without a frontend redeploy.
 *
 * Robots.txt is served by `src/app/robots.js`.
 * The `postbuild` next-sitemap step has been removed from package.json so a
 * static `public/sitemap.xml` cannot override the dynamic App Router endpoint.
 */

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://pbs.nyc",
  generateRobotsTxt: false,
  generateIndexSitemap: false,
  exclude: ["*"],
};
