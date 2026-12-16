import { WORDPRESS_CONFIG } from './config';

const WORDPRESS_API_URL = WORDPRESS_CONFIG.API_URL;

/**
 * Fetch all posts from WordPress API with optional category filtering
 * @param {number} page - Page number for pagination
 * @param {number} perPage - Number of posts per page
 * @param {number|string} categoryId - Category ID to filter by (optional)
 * @returns {Promise<Array>} Array of posts
 */
export async function fetchPosts(page = 1, perPage = 6, categoryId = null) {
  try {
    // Use _embed to get category names, but handle media separately
    let url = `${WORDPRESS_API_URL}/posts?_embed&page=${page}&per_page=${perPage}`;
    
    // Add category filter if provided
    if (categoryId) {
      url += `&categories=${categoryId}`;
    }
    
    const response = await fetch(
      url,
      typeof window === 'undefined'
        ? { next: { revalidate: 300 } }
        : { cache: 'no-store' }
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const posts = await response.json();
    
    // Transform WordPress posts to match your app's format
    const transformedPosts = posts.map(transformPost);
    
    return transformedPosts;
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

/**
 * Fetch posts by specific category ID
 * @param {number|string} categoryId - Category ID
 * @param {number} page - Page number for pagination
 * @param {number} perPage - Number of posts per page
 * @returns {Promise<Array>} Array of posts in the category
 */
export async function fetchPostsByCategory(categoryId, page = 1, perPage = 6) {
  return fetchPosts(page, perPage, categoryId);
}

/**
 * Fetch all available categories
 * @returns {Promise<Array>} Array of category objects
 */
export async function fetchCategories() {
  try {
    // Try with simpler parameters first - WordPress.com API might not support hide_empty=false
    const url = `${WORDPRESS_API_URL}/categories?per_page=50`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      console.error(`Categories API returned ${response.status}: ${response.statusText}`);
      // Try without per_page parameter as fallback
      const fallbackUrl = `${WORDPRESS_API_URL}/categories`;
      
      const fallbackResponse = await fetch(fallbackUrl);
      if (!fallbackResponse.ok) {
        throw new Error(`HTTP error! status: ${fallbackResponse.status}`);
      }
      
      const categories = await fallbackResponse.json();
      
      if (!Array.isArray(categories)) {
        console.error('Fallback categories response is not an array:', categories);
        return [];
      }
      
      return processCategories(categories);
    }
    
    const categories = await response.json();
    
    // Ensure categories is an array
    if (!Array.isArray(categories)) {
      console.error('Categories response is not an array:', categories);
      return [];
    }
    
    return processCategories(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

// Helper function to process categories
function processCategories(categories) {
  // Filter out 'Uncategorized' but include Inspection Services and other top-level categories
  const filteredCategories = categories.filter(category => {
    // Include Inspection Services even if it has subcategories
    if (category.slug === 'inspection-services' || category.name === 'Inspection Services') {
      return true;
    }
    
    // For other categories, only include top-level ones (no parent)
    return category.name !== 'Uncategorized' && 
           category.slug !== 'uncategorized' &&
           !category.parent;
  });
  
  const mappedCategories = filteredCategories.map(category => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
    count: category.count,
    description: category.description
  }));
  
  return mappedCategories;
}

/**
 * Fetch inspection subcategories (categories that have inspection-services as parent)
 * @returns {Promise<Array>} Array of inspection subcategory objects
 */
export async function fetchInspectionSubcategories() {
  try {
    // First, find the inspection-services category ID
    const allCategories = await fetch(`${WORDPRESS_API_URL}/categories?per_page=50`);
    
    if (!allCategories.ok) {
      console.error(`Inspection subcategories API returned ${allCategories.status}: ${allCategories.statusText}`);
      return [];
    }
    
    const categories = await allCategories.json();
    
    if (!Array.isArray(categories)) {
      console.error('Categories response is not an array:', categories);
      return [];
    }
    
    // Find the inspection-services category specifically
    const inspectionCategory = categories.find(cat => 
      cat.slug === 'inspection-services' || cat.name === 'Inspection Services'
    );
    
    if (!inspectionCategory) {
      return [];
    }
    
    // Find all subcategories of inspection-services
    const inspectionSubcategories = categories.filter(category => 
      category.parent === inspectionCategory.id
    );
    
    return inspectionSubcategories.map(category => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      count: category.count,
      description: category.description,
      parent: category.parent
    }));
  } catch (error) {
    console.error('Error fetching inspection subcategories:', error);
    return [];
  }
}

/**
 * Fetch posts by inspection subcategory
 * @param {number|string} subcategoryId - Subcategory ID to filter by
 * @param {number} page - Page number for pagination
 * @param {number} perPage - Number of posts per page
 * @returns {Promise<Array>} Array of posts in the inspection subcategory
 */
export async function fetchInspectionPosts(subcategoryId = null, page = 1, perPage = 6) {
  try {
    // Use _embed to get category names, but handle media separately
    let url = `${WORDPRESS_API_URL}/posts?_embed&page=${page}&per_page=${perPage}`;
    
    if (subcategoryId) {
      // If specific subcategory is selected, filter by that subcategory
      url += `&categories=${subcategoryId}`;
    } else {
      // If no subcategory specified, get all posts from inspection-services category and its subcategories
      const allCategories = await fetch(`${WORDPRESS_API_URL}/categories?per_page=50`);
      
      if (!allCategories.ok) {
        console.error(`Inspection posts categories API returned ${allCategories.status}: ${allCategories.statusText}`);
        return [];
      }
      
      const categories = await allCategories.json();
      
      if (!Array.isArray(categories)) {
        console.error('Categories response is not an array:', categories);
        return [];
      }
      
      // Find the inspection-services category
      const inspectionCategory = categories.find(cat => 
        cat.slug === 'inspection-services' || cat.name === 'Inspection Services'
      );
      
      if (inspectionCategory) {
        // Get all subcategories of inspection-services
        const inspectionSubcategories = categories.filter(category => 
          category.parent === inspectionCategory.id
        );
        
        // Create array of category IDs: inspection-services + all its subcategories
        const categoryIds = [inspectionCategory.id, ...inspectionSubcategories.map(cat => cat.id)];
        url += `&categories=${categoryIds.join(',')}`;
      }
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const posts = await response.json();
    
    // Transform WordPress posts to match your app's format
    const transformedPosts = posts.map(transformPost);
    
    return transformedPosts;
  } catch (error) {
    console.error('Error fetching inspection posts:', error);
    return [];
  }
}

/**
 * Get total count of inspection posts for pagination
 * @param {number|string} subcategoryId - Subcategory ID to filter by
 * @returns {Promise<number>} Total number of inspection posts
 */
export async function fetchInspectionTotalPosts(subcategoryId = null) {
  try {
    let url = `${WORDPRESS_API_URL}/posts?per_page=1`;
    
    if (subcategoryId) {
      // If specific subcategory is selected, filter by that subcategory
      url += `&categories=${subcategoryId}`;
    } else {
      // If no subcategory specified, get all posts from inspection-services category and its subcategories
      const allCategories = await fetch(`${WORDPRESS_API_URL}/categories?per_page=50`);
      
      if (!allCategories.ok) {
        console.error(`Inspection total posts categories API returned ${allCategories.status}: ${allCategories.statusText}`);
        return 0;
      }
      
      const categories = await allCategories.json();
      
      if (!Array.isArray(categories)) {
        console.error('Categories response is not an array:', categories);
        return 0;
      }
      
      // Find the inspection-services category
      const inspectionCategory = categories.find(cat => 
        cat.slug === 'inspection-services' || cat.name === 'Inspection Services'
      );
      
      if (inspectionCategory) {
        // Get all subcategories of inspection-services
        const inspectionSubcategories = categories.filter(category => 
          category.parent === inspectionCategory.id
        );
        
        // Create array of category IDs: inspection-services + all its subcategories
        const categoryIds = [inspectionCategory.id, ...inspectionSubcategories.map(cat => cat.id)];
        url += `&categories=${categoryIds.join(',')}`;
      }
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    // Get total posts count from response headers
    const totalPosts = response.headers.get('X-WP-Total');
    const totalPages = response.headers.get('X-WP-TotalPages');
    
    return totalPosts ? parseInt(totalPosts) : 0;
  } catch (error) {
    console.error('Error fetching inspection total posts:', error);
    return 0;
  }
}

/**
 * Fetch total number of posts for pagination (with optional category filter)
 * @param {number|string} categoryId - Category ID to filter by (optional)
 * @returns {Promise<number>} Total number of posts
 */
export async function fetchTotalPosts(categoryId = null) {
  try {
    let url = `${WORDPRESS_API_URL}/posts?per_page=1`;
    
    // Add category filter if provided
    if (categoryId) {
      url += `&categories=${categoryId}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    // Get total posts from headers
    const totalPosts = response.headers.get('X-WP-Total');
    return parseInt(totalPosts) || 0;
  } catch (error) {
    console.error('Error fetching total posts:', error);
    return 0;
  }
}

/**
 * Categories that must not appear under /blog/[slug] in the sitemap.
 * Local Law Guides use /local-law-guide/[slug]; Alert guides are static routes.
 */
const SITEMAP_EXCLUDED_BLOG_CATEGORY_SLUGS = new Set([
  'local-law-guide',
  'alert-system-guide',
]);

/**
 * Fetch every published, indexable WordPress post for sitemap generation.
 * Paginates the public REST API (publish-only). Drafts/private/scheduled are
 * not returned to unauthenticated clients.
 *
 * @returns {Promise<{blogPosts: Array<{slug: string, lastModified?: string}>, localLawGuides: Array<{slug: string, lastModified?: string}>}>}
 */
export async function fetchPublishedPostsForSitemap() {
  const empty = { blogPosts: [], localLawGuides: [] };

  try {
    const categoriesRes = await fetch(
      `${WORDPRESS_API_URL}/categories?per_page=100`,
      { next: { revalidate: 300 } }
    );

    if (!categoriesRes.ok) {
      console.error(
        `Sitemap categories API returned ${categoriesRes.status}: ${categoriesRes.statusText}`
      );
      return empty;
    }

    const categories = await categoriesRes.json();
    if (!Array.isArray(categories)) {
      return empty;
    }

    const slugById = new Map(
      categories.map((category) => [category.id, category.slug])
    );
    const localLawGuideCategoryIds = new Set(
      categories
        .filter((category) => category.slug === 'local-law-guide')
        .map((category) => category.id)
    );

    const perPage = 100;
    let page = 1;
    let totalPages = 1;
    const rawPosts = [];

    while (page <= totalPages) {
      const url =
        `${WORDPRESS_API_URL}/posts?status=publish&per_page=${perPage}` +
        `&page=${page}` +
        `&_fields=id,slug,status,type,date,date_gmt,modified,modified_gmt,link,categories,meta`;

      const response = await fetch(url, { next: { revalidate: 300 } });

      if (!response.ok) {
        console.error(
          `Sitemap posts API returned ${response.status}: ${response.statusText}`
        );
        break;
      }

      const posts = await response.json();
      if (!Array.isArray(posts) || posts.length === 0) {
        break;
      }

      rawPosts.push(...posts);

      const headerTotalPages = response.headers.get('X-WP-TotalPages');
      totalPages = headerTotalPages
        ? parseInt(headerTotalPages, 10) || page
        : posts.length < perPage
          ? page
          : page + 1;
      page += 1;

      // Safety cap in case headers are missing and the API keeps returning data
      if (page > 50) {
        break;
      }
    }

    const now = Date.now();
    const blogPosts = [];
    const localLawGuides = [];
    const seenSlugs = new Set();

    for (const post of rawPosts) {
      if (!isSitemapIndexablePost(post, now)) {
        continue;
      }

      if (seenSlugs.has(post.slug)) {
        continue;
      }
      seenSlugs.add(post.slug);

      const entry = {
        slug: post.slug,
        lastModified: getPostLastModified(post),
      };

      const categoryIds = Array.isArray(post.categories) ? post.categories : [];
      const isLocalLawGuide = categoryIds.some((id) =>
        localLawGuideCategoryIds.has(id)
      );
      const categorySlugs = categoryIds
        .map((id) => slugById.get(id))
        .filter(Boolean);
      const isExcludedBlogCategory = categorySlugs.some((slug) =>
        SITEMAP_EXCLUDED_BLOG_CATEGORY_SLUGS.has(slug)
      );

      if (isLocalLawGuide) {
        localLawGuides.push(entry);
      } else if (!isExcludedBlogCategory) {
        blogPosts.push(entry);
      }
    }

    return { blogPosts, localLawGuides };
  } catch (error) {
    console.error('Error fetching sitemap posts:', error);
    return empty;
  }
}

/**
 * Whether a WP post should appear in the public sitemap.
 */
function isSitemapIndexablePost(post, nowMs = Date.now()) {
  if (!post?.slug || typeof post.slug !== 'string') {
    return false;
  }

  // Public listing should already be publish-only; keep an explicit guard.
  if (post.status && post.status !== 'publish') {
    return false;
  }

  if (post.type && post.type !== 'post') {
    return false;
  }

  // Scheduled / not-yet-live posts (date in the future)
  const publishDate = post.date_gmt || post.date;
  if (publishDate) {
    const publishedAt = Date.parse(publishDate);
    if (!Number.isNaN(publishedAt) && publishedAt > nowMs) {
      return false;
    }
  }

  // Jetpack / WP.com SEO noindex
  if (post.meta?.jetpack_seo_noindex === true) {
    return false;
  }

  // Redirect-like posts: no usable slug path, or WP link is an off-site redirect target
  if (looksLikeRedirectPost(post)) {
    return false;
  }

  return true;
}

function looksLikeRedirectPost(post) {
  const link = typeof post.link === 'string' ? post.link : '';
  if (!link) {
    return false;
  }

  try {
    const url = new URL(link);
    // Canonical CMS host is fine; anything else is treated as a redirect target.
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host && host !== 'cms.pbs.nyc' && host !== 'pbs.nyc') {
      return true;
    }
  } catch {
    return true;
  }

  return false;
}

function getPostLastModified(post) {
  const raw = post.modified_gmt || post.modified || post.date_gmt || post.date;
  if (!raw) {
    return undefined;
  }
  const parsed = Date.parse(raw);
  if (Number.isNaN(parsed)) {
    return undefined;
  }
  return new Date(parsed).toISOString();
}

/**
 * Fetch a single post by slug
 * @param {string} slug - Post slug
 * @returns {Promise<Object|null>} Post object or null if not found
 */
export async function fetchPostBySlug(slug) {
  try {
    const response = await fetch(
      `${WORDPRESS_API_URL}/posts?slug=${slug}&_embed`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const posts = await response.json();
    return posts.length > 0 ? transformPost(posts[0]) : null;
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

/**
 * Strip HTML tags and collapse whitespace for plain-text fields.
 */
function stripHtml(html = '') {
  return String(html)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordCount(text = '') {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Build a 6–15 word alt when CMS alt_text is missing.
 * Prefer CMS-provided alt_text whenever it is present.
 */
export function buildBlogImageAlt({ title, category, imageAlt } = {}) {
  const fromCms = stripHtml(imageAlt || '');
  if (fromCms && wordCount(fromCms) >= 4) {
    return fromCms;
  }

  const cleanTitle = stripHtml(title || 'property compliance');
  const topic = cleanTitle.split(/\s+/).slice(0, 8).join(' ');
  const cat =
    category && !/^uncategorized$/i.test(category)
      ? category
      : 'NYC property';

  let alt = `${cat} article covering ${topic}`;
  let words = alt.split(/\s+/).filter(Boolean);
  if (words.length > 15) {
    alt = words.slice(0, 15).join(' ');
    words = alt.split(/\s+/);
  }
  if (words.length < 6) {
    alt = `${alt} for New York City buildings`;
  }
  return alt;
}

/**
 * Extract featured image URL, dimensions, alt, and optional focal point from WP post.
 * Target display master: 1200×675 (16:9).
 */
function extractFeaturedImage(wpPost) {
  const fallback = WORDPRESS_CONFIG.DEFAULTS.FEATURED_IMAGE_FALLBACK;
  const media = wpPost._embedded?.['wp:featuredmedia']?.[0];
  const details = media?.media_details || {};

  let url = fallback;
  let width = 1200;
  let height = 675;
  let alt = media?.alt_text || '';
  let focalPoint = null;

  if (wpPost.jetpack_featured_media_url) {
    url = wpPost.jetpack_featured_media_url;
  } else if (media?.source_url) {
    url = media.source_url;
  } else if (wpPost.content?.rendered) {
    const imgMatch = wpPost.content.rendered.match(/<img[^>]+src="([^"]+)"/);
    if (imgMatch) {
      url = imgMatch[1];
    }
  }

  if (details.width && details.height) {
    width = details.width;
    height = details.height;
  }

  // Prefer a large derivative when Jetpack CDN URL is not already sized
  if (!wpPost.jetpack_featured_media_url && details.sizes) {
    const preferred =
      details.sizes.large ||
      details.sizes.medium_large ||
      details.sizes.full;
    if (preferred?.source_url) {
      url = preferred.source_url;
      if (preferred.width && preferred.height) {
        width = preferred.width;
        height = preferred.height;
      }
    }
  }

  // Focal point: support 0–1 or 0–100 plugin shapes when present
  const rawFocal =
    media?.meta?.focal_point ||
    details.focal_point ||
    wpPost.meta?.featured_media_focal_point;
  if (
    rawFocal &&
    typeof rawFocal.x === 'number' &&
    typeof rawFocal.y === 'number'
  ) {
    const x = rawFocal.x <= 1 ? rawFocal.x * 100 : rawFocal.x;
    const y = rawFocal.y <= 1 ? rawFocal.y * 100 : rawFocal.y;
    focalPoint = { x, y };
  }

  return { url, width, height, alt, focalPoint };
}

/**
 * Dev-time validation for CMS image SEO fields before relying on published posts.
 */
export function validateBlogImageMeta(post) {
  const issues = [];
  if (!post?.image || post.image === WORDPRESS_CONFIG.DEFAULTS.FEATURED_IMAGE_FALLBACK) {
    issues.push('missing featured image');
  }
  if (!post?.imageAlt || wordCount(post.imageAlt) < 6) {
    issues.push('alt text should be 6–15 descriptive words (set in WP Media Library)');
  }
  if (!post?.imageWidth || !post?.imageHeight) {
    issues.push('missing width/height');
  }
  return issues;
}

/**
 * Transform WordPress post data to match your app's format
 * @param {Object} wpPost - WordPress post object
 * @returns {Object} Transformed post object
 */
export function transformPost(wpPost) {
  const excerpt = wpPost.excerpt?.rendered
    ? stripHtml(wpPost.excerpt.rendered)
    : wpPost.excerpt || 'No excerpt available';

  const content = wpPost.content?.rendered || '';

  let category = 'Uncategorized';
  if (wpPost._embedded?.['wp:term']?.[0]?.length > 0) {
    const categories = wpPost._embedded['wp:term'][0].filter(
      (term) => term.taxonomy === 'category'
    );
    if (categories.length > 0) {
      category = categories[0].name;
    }
  }

  const title = wpPost.title?.rendered || wpPost.title || 'Untitled';
  const featured = extractFeaturedImage(wpPost);
  const imageAlt = buildBlogImageAlt({
    title,
    category,
    imageAlt: featured.alt,
  });

  const transformedPost = {
    id: wpPost.id,
    title,
    excerpt,
    content,
    slug: wpPost.slug,
    date: new Date(wpPost.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    category,
    image: featured.url,
    imageAlt,
    imageWidth: featured.width || 1200,
    imageHeight: featured.height || 675,
    imageFocalPoint: featured.focalPoint,
    author: wpPost._embedded?.author?.[0]?.name || 'Unknown Author',
    modified: wpPost.modified,
    link: wpPost.link,
  };

  if (process.env.NODE_ENV === 'development') {
    const issues = validateBlogImageMeta(transformedPost);
    if (issues.length && !featured.alt) {
      console.warn(
        `[blog image SEO] “${stripHtml(title)}”: ${issues.join('; ')}. ` +
          `Set Media Library alt text and name files like <keyword>-nyc-<topic>.avif (1200×675).`
      );
    }
  }

  return transformedPost;
}