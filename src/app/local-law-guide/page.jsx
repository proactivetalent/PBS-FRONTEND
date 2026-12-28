"use client";
import { PageHero } from "@/components/site/kit";
import PostCard from "@/components/site/PostCard";


import { ArrowRight, CalendarDays, Search, X, Share2, Mail, Copy, Check } from "lucide-react";
import { useEffect, useState, useCallback, useRef } from "react";
import CustomImage from "../CustomImage";
import { fetchPosts, fetchTotalPosts, fetchCategories, transformPost } from "@/lib/wordpress";
import { WORDPRESS_CONFIG } from "@/lib/config";
import { createStaggeredTextAnimation } from "@/utils/animationUtils";

// Helper function to decode HTML entities
const decodeHtmlEntities = (text) => {
  if (!text) return '';
  if (typeof window === 'undefined') {
    // Server-side: Use a simple replacement for common entities
    return text
      .replace(/&amp;/g, '&')
      .replace(/&#8217;/g, "'")
      .replace(/&#8211;/g, '–')
      .replace(/&#8212;/g, '—')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  }
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;
  return textarea.value;
};

// Share Button Component
const ShareButton = ({ post }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = (action) => {
    if (action === 'copy') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      setIsOpen(false);
    } else if (action === 'email') {
      const emailUrl = `mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this guide: ${post.title}\n\n${window.location.href}`)}`;
      window.location.href = emailUrl;
      setIsOpen(false);
    }
  };

  const handleButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  const handleShareClick = (e, action) => {
    e.preventDefault();
    e.stopPropagation();
    handleShare(action);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div 
      className="relative share-button-container" 
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      onMouseDown={handleMouseDown}
    >
      <button
        type="button"
        onClick={handleButtonClick}
        onMouseDown={handleMouseDown}
        className="flex items-center gap-2 text-[#4B5551] hover:text-[#2F5A29] transition-colors font-poppins text-sm md:text-base"
      >
        <Share2 className="w-3 h-3 md:w-4 md:h-4" />
        Share
      </button>

      {isOpen && (
        <div 
          className="absolute bottom-full right-0 mb-2 bg-white border border-[#D5DDD9] rounded-lg shadow-xl z-50 min-w-[200px]"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onMouseDown={handleMouseDown}
        >
          <div className="p-2">
            <button
              type="button"
              onClick={(e) => handleShareClick(e, 'email')}
              className="w-full flex items-center gap-3 px-3 py-2 text-[#1F2624] hover:bg-[#8AD5B7]/10 rounded-md transition-colors"
            >
              <Mail className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-poppins">Email</span>
            </button>
            <button
              type="button"
              onClick={(e) => handleShareClick(e, 'copy')}
              className="w-full flex items-center gap-3 px-3 py-2 text-[#1F2624] hover:bg-[#8AD5B7]/10 rounded-md transition-colors"
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4 text-gray-400" />
              )}
              <span className="text-sm font-poppins">
                {copied ? 'Copied!' : 'Copy Link'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const LocalLawGuidePage = () => {
  // Ref for the main heading animation
  const headingRef = useRef(null);
  // Ref for the "More Blogs Related To This" heading animation
  const moreBlogsHeadingRef = useRef(null);

  /**
   * State for managing posts and categories
   */
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Search state management
   */
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchTimeout, setSearchTimeout] = useState(null);

  // Animate the main heading with staggering text effect
  useEffect(() => {
  }, []);

  // Animate the "More Blogs Related To This" heading with staggering text effect
  useEffect(() => {
  }, []);

  /**
   * Debounced search function
   */
  const debouncedSearch = useCallback((query) => {
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    const timeout = setTimeout(() => {
      performSearch(query);
    }, 300); // 300ms delay

    setSearchTimeout(timeout);
  }, [searchTimeout]);

  /**
   * Perform search through posts
   */
  const performSearch = (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    
    // Search through current posts (client-side search)
    const filtered = posts.filter(post => {
      const searchTerm = query.toLowerCase();
      return (
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm) ||
        post.category.toLowerCase().includes(searchTerm)
      );
    });

    setSearchResults(filtered);
    setIsSearching(false);
  };

  /**
   * Handle search input change
   */
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    debouncedSearch(query);
  };

  /**
   * Clear search
   */
  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setIsSearching(false);
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
  };

  /**
   * Get posts to display (search results or regular posts)
   */
  const getDisplayPosts = () => {
    if (searchQuery.trim()) {
      return searchResults;
    }
    return posts;
  };



  /**
   * Fetch all posts from WordPress API, filtered by local-law-guide category
   */
  const fetchLocalLawPosts = async () => {
    try {
      setLoading(true);
      setError(null);

      // First, find the local-law-guide category ID
      const allCategories = await fetch(`${WORDPRESS_CONFIG.API_URL}/categories?per_page=50`);
      
      if (!allCategories.ok) {
        console.error(`Local law categories API returned ${allCategories.status}: ${allCategories.statusText}`);
        setError('Failed to load categories. Please try again later.');
        setLoading(false);
        return;
      }
      
      const categories = await allCategories.json();
      
      if (!Array.isArray(categories)) {
        console.error('Categories response is not an array:', categories);
        setError('Invalid categories response. Please try again later.');
        setLoading(false);
        return;
      }
      
      // Find the local-law-guide category by slug or name
      const localLawCategory = categories.find(cat => 
        cat.slug === 'local-law-guide' || 
        cat.name.toLowerCase() === 'local law guide' ||
        cat.name.toLowerCase().includes('local law guide')
      );

      if (!localLawCategory) {
        setPosts([]);
        setLoading(false);
        return;
      }


      // Use the main fetchPosts function to get properly transformed posts
      const transformedPosts = await fetchPosts(1, 100, localLawCategory.id);
      
      setPosts(transformedPosts);
      
    } catch (err) {
      console.error('Error fetching local law posts:', err);
      setError('Failed to load local law guides. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Using the imported transformPost function from wordpress.js

  // Load initial data
  useEffect(() => {
    fetchLocalLawPosts();
  }, []);

  // Get posts to display
  const displayPosts = getDisplayPosts();
  const hasSearchResults = searchQuery.trim() && searchResults.length > 0;
  const hasNoSearchResults = searchQuery.trim() && searchResults.length === 0 && !isSearching;

  return (
    <main className="bg-[#F4F6F5] font-poppins text-[#1F2624]">
      <PageHero compact actions={false} title="Local law guides" text="Plain-English guides to NYC local laws, deadlines and building code requirements." img="/images/pages/facade-inspection.avif" />
      {/* Main Local Law Guide Section */}
      <section data-section="local-law-guide" className="bg-[#F4F6F5] text-[#1F2624] px-5 py-10 lg:py-14">
        <div className="mx-auto w-full lg:w-[980px] xl:w-[1140px] 2xl:w-[1236px] 3xl:w-[1440px]">
          
          {/* Header Section with Title and Search */}
          <div className="mb-8">
            {/* Main Heading */}
            

            {/* Search Bar - Full Width Below Heading */}
            <div className="w-full">
              <div className="relative w-full">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4B5551] w-5 h-5" />
                  <input
                    type="text"
                    aria-label="Search" placeholder="Search local law guides..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full pl-10 pr-10 py-3 bg-white border border-[#8B9691] rounded-xl text-[#1F2624] placeholder-[#6B7671] focus:border-[#3F6F38] focus:outline focus:outline-2 focus:outline-[#8AD5B7] transition-all font-poppins"
                  />
                  {searchQuery && (
                    <button
                      aria-label="Clear search" onClick={clearSearch}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4B5551] hover:text-[#2F5A29] transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
                {isSearching && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#3F6F38]"></div>
                  </div>
                )}
              </div>
              
              {/* Search Results Info */}
              {searchQuery && (
                <div className="mt-3 text-sm text-[#4B5551] font-poppins">
                  {isSearching ? (
                    <span>Searching...</span>
                  ) : hasSearchResults ? (
                    <span>Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}</span>
                  ) : hasNoSearchResults ? (
                    <span>No results found for "{searchQuery}"</span>
                  ) : null}
                </div>
              )}
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Loading state */}
            {loading && (
              <div className="col-span-full text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3F6F38] mx-auto"></div>
                <p className="text-[#4B5551] mt-4">Loading local law guides...</p>
              </div>
            )}

            {/* Error state */}
            {error && (
              <div className="col-span-full text-center py-12">
                <p className="text-[#B42318] mb-4">{error}</p>
                <button 
                  onClick={() => window.location.reload()} 
                  className="bg-[#8AD5B7] text-[#1E2322] px-4 py-2 rounded-lg hover:bg-[#8AD5B7]/80 transition"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* No search results */}
            {hasNoSearchResults && (
              <div className="col-span-full text-center py-12">
                <div className="text-[#4B5551] text-lg mb-4">
                  <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No guides found matching "{searchQuery}"</p>
                  <p className="text-sm mt-2">Try different keywords or browse all categories</p>
                </div>
                <button 
                  onClick={clearSearch}
                  className="bg-[#8AD5B7] text-[#1E2322] px-4 py-2 rounded-lg hover:bg-[#8AD5B7]/80 transition"
                >
                  Clear Search
                </button>
              </div>
            )}

            {/* No posts found (non-search) */}
            {!searchQuery && !loading && !error && displayPosts.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-[#4B5551] text-lg">No local law guides found in this category.</p>
              </div>
            )}

            {/* Posts Grid */}
            {!loading && !error && displayPosts.map((post) => (<PostCard key={post.id} post={post} base="/local-law-guide" heading="h2" />))}
          </div>


        </div>
      </section>

      
    </main>
  );
};

export default LocalLawGuidePage;
