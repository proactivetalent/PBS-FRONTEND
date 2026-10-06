import BlogClient from "./BlogClient";
import { fetchPosts } from "@/lib/wordpress";

export const revalidate = 300;

const postsPerPage = 6;

const EXCLUDED = [
  "local law guide",
  "local-law-guide",
  "alert system guide",
  "alert-system-guide",
];

function filterListingPosts(posts) {
  return posts.filter((post) => {
    const category = post.category ? post.category.toLowerCase().trim() : "";
    return !EXCLUDED.some((excluded) => category.includes(excluded));
  });
}

/**
 * Server-render the first page of post cards (with thumbnail alt/dims)
 * so crawlers see real images instead of client loading placeholders.
 */
export default async function BlogPage() {
  const allPosts = await fetchPosts(1, 100, null);
  const filteredPosts = filterListingPosts(allPosts);
  const initialPosts = filteredPosts.slice(0, postsPerPage);
  const initialTotalPages = Math.ceil(filteredPosts.length / postsPerPage) || 0;

  return (
    <BlogClient
      initialPosts={initialPosts}
      initialTotalPages={initialTotalPages}
      initialAllFilteredPosts={filteredPosts}
    />
  );
}
