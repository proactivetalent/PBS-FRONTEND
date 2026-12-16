/**
 * Serves /robots.txt and points crawlers at the dynamic /sitemap.xml.
 */
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://pbs.nyc/sitemap.xml",
    host: "https://pbs.nyc",
  };
}
