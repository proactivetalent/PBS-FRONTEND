import AlertSystemGuideClient from "./AlertSystemGuideClient";
import { getAllGuides } from "./data";

export const metadata = {
  title: "PBS Alert System Guide | NYC Compliance Tutorials",
  description:
    "Step-by-step PBS Alert System guides for account setup, property portfolios, custom inspections, alerts, tickets, and HPD mailing.",
  alternates: {
    canonical: "https://pbs.nyc/alert-system-guide",
  },
};

/**
 * Server-render guide cards so crawlers see thumbnails instead of a loading state.
 */
export default function AlertSystemGuidePage() {
  const initialPosts = getAllGuides().map((guide) => ({
    id: guide.id,
    title: guide.title,
    excerpt: guide.excerpt,
    content: guide.content,
    modules: guide.modules,
    slug: guide.slug,
    date: guide.date,
    category: guide.category,
    image: guide.image,
    imageAlt: guide.imageAlt,
    imageWidth: guide.imageWidth || 1200,
    imageHeight: guide.imageHeight || 675,
    author: guide.author,
    modified: guide.modified,
  }));

  return <AlertSystemGuideClient initialPosts={initialPosts} />;
}
