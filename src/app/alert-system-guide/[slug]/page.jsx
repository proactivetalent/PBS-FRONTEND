"use client"; // Marks this as a client-side component in Next.js
import RelatedPosts from "@/app/blog/[slug]/RelatedPosts";

/**
 * @file Alert System Guide Post Page Component
 * @description Renders a detailed alert system guide post with animated sections using GSAP and ScrollTrigger
 * @requires react - For component functionality and hooks
 * @requires gsap - For animations
 * @requires gsap/ScrollTrigger - For scroll-based animations
 * @requires CustomImage - Custom image component for optimized rendering
 * @requires next/image - Next.js image optimization
 * @requires lucide-react - For icon components
 */

import CustomImage from "@/app/CustomImage";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  ArrowRight,
  CalendarDays,
  Share2,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { getGuideBySlug, getRelatedGuides } from "../data";
import { 
  FirstGuide, 
  SecondGuide, 
  ThirdGuide, 
  FourthGuide, 
  FifthGuide,
  SixthGuide,
  SeventhGuide,
} from "../layouts";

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
        className="flex items-center gap-2 text-[#4B5551] hover:text-[#8AD5B7] transition-colors font-poppins text-sm md:text-base"
      >
        <Share2 className="w-3 h-3 md:w-4 md:h-4" />
        Share
      </button>

      {isOpen && (
        <div 
          className="absolute bottom-full right-0 mb-2 bg-[#2E3734] border border-[#8AD5B7]/30 rounded-lg shadow-xl z-50 min-w-[200px]"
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
              className="w-full flex items-center gap-3 px-3 py-2 text-[#DCE2E2] hover:bg-[#8AD5B7]/10 rounded-md transition-colors"
            >
              <Mail className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-poppins">Email</span>
            </button>
            <button
              type="button"
              onClick={(e) => handleShareClick(e, 'copy')}
              className="w-full flex items-center gap-3 px-3 py-2 text-[#DCE2E2] hover:bg-[#8AD5B7]/10 rounded-md transition-colors"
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

/**
 * Alert System Guide Post Page Component
 * Displays a complete alert system guide article with animated sections that appear as the user scrolls
 * @returns {JSX.Element} The rendered alert system guide post page
 */
const AlertSystemGuidePostPage = () => {
  const params = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tableOfContents, setTableOfContents] = useState([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(false);

  /**
   * Refs for all major page sections that will be animated
   * Each ref is attached to a DOM element to control its animation
   */
  const backButtonRef = useRef(null);
  const articleHeaderRef = useRef(null);
  const featuredImageRef = useRef(null);
  const contentRef = useRef(null);

  /**
   * Generate table of contents from HTML content
   */
  const generateTableOfContents = (htmlContent) => {
    if (!htmlContent) return [];
    
    try {
      // Check if DOMParser is available
      if (typeof DOMParser === 'undefined') {
        console.warn('DOMParser not available, using fallback method');
        // Fallback: create a temporary div and parse HTML
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = htmlContent;
        const headings = tempDiv.querySelectorAll('h1, h2, h3, h4, h5, h6');
        
        const toc = Array.from(headings).map((heading, index) => {
          const level = parseInt(heading.tagName.charAt(1));
          const text = heading.textContent.trim();
          const id = `heading-${index}`;
          
          return {
            id,
            text,
            level,
            tag: heading.tagName.toLowerCase()
          };
        });
        
        return toc;
      }
      
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlContent, 'text/html');
      const headings = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');
      
      const toc = Array.from(headings).map((heading, index) => {
        const level = parseInt(heading.tagName.charAt(1));
        const text = heading.textContent.trim();
        const id = `heading-${index}`;
        
        return {
          id,
          text,
          level,
          tag: heading.tagName.toLowerCase()
        };
      });
      
      return toc;
    } catch (error) {
      console.error('Error generating table of contents:', error);
      return [];
    }
  };

  /**
   * Generate table of contents from the actual rendered DOM
   */
  const generateTableOfContentsFromDOM = () => {
    if (!contentRef.current) return [];
    
    const headings = contentRef.current.querySelectorAll('h1, h2, h3, h4, h5, h6');
    
    const toc = Array.from(headings).map((heading, index) => {
      const level = parseInt(heading.tagName.charAt(1));
      const text = heading.textContent.trim();
      const id = heading.id || `heading-${index}`;
      
      return {
        id,
        text,
        level,
        tag: heading.tagName.toLowerCase()
      };
    });
    
    return toc;
  };

  /**
   * Add IDs to headings in the rendered content
   */
  const addIdsToHeadings = () => {
    if (!contentRef.current) {
      return;
    }
    
    const headings = contentRef.current.querySelectorAll('h1, h2, h3, h4, h5, h6');
    
    headings.forEach((heading, index) => {
      // Only add ID if it doesn't already have one
      if (!heading.id) {
        const id = `heading-${index}`;
        heading.id = id;
        heading.className = `${heading.className} scroll-mt-20`;
      } else {
      }
    });
    
    // Log all headings with their IDs for debugging
    const allHeadings = contentRef.current.querySelectorAll('h1, h2, h3, h4, h5, h6');
  };

  /**
   * Scroll to heading when table of contents item is clicked
   */
  const scrollToHeading = (headingId) => {
    
    // Add a small delay before scrolling for better UX
    setTimeout(() => {
      // First try to find by ID
      let element = document.getElementById(headingId);
      
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        });
        return;
      }
      
      // If not found by ID, try to find by text content
      
      // Get all headings from the content area specifically
      const contentHeadings = contentRef.current?.querySelectorAll('h1, h2, h3, h4, h5, h6') || [];
      
      // Try to find heading by index (fallback method)
      const targetText = headingId.replace('heading-', ''); // Remove the heading- prefix
      const headingIndex = parseInt(targetText);
      
      if (!isNaN(headingIndex) && contentHeadings[headingIndex]) {
        element = contentHeadings[headingIndex];
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        });
        return;
      }
      
      // Final fallback: try to find by text content
      const currentToc = tableOfContents.find(item => item.id === headingId);
      if (currentToc) {
        const matchingHeading = Array.from(contentHeadings).find(h => 
          h.textContent.trim() === currentToc.text
        );
        
        if (matchingHeading) {
          matchingHeading.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start',
            inline: 'nearest'
          });
          return;
        }
      }
      
    }, 150); // 150ms delay for smoother navigation
  };



  /**
   * Handle newsletter subscription
   */
  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    
    setNewsletterSubmitting(true);
    
    try {
      // Simulate API call - replace with actual newsletter subscription logic
      await new Promise(resolve => setTimeout(resolve, 1000));
      setNewsletterSubmitted(true);
      setNewsletterEmail('');
    } catch (error) {
      console.error('Newsletter subscription error:', error);
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  /**
   * Load related posts from custom data (latest 3)
   */
  const loadRelatedPosts = () => {
    try {
      setRelatedLoading(true);
      
      // Get related guides from custom data
      const currentPostId = post?.id;
      const relatedGuides = getRelatedGuides(currentPostId, 3);
      
      // Transform guides to match the expected post format
      const transformedPosts = relatedGuides.map(guide => ({
        id: guide.id,
        title: guide.title,
        excerpt: guide.excerpt,
        content: guide.content,
        slug: guide.slug,
        date: guide.date,
        category: guide.category,
        image: guide.image,
        author: guide.author,
        modified: guide.modified
      }));
      
      setRelatedPosts(transformedPosts);
    } catch (error) {
      console.error('Error loading related posts:', error);
    } finally {
      setRelatedLoading(false);
    }
  };

  /**
   * Load post data from custom data
   */
  useEffect(() => {
    const loadPost = () => {
      try {
        setLoading(true);
        setError(null);
        
        const slug = params.slug;
        const fetchedPost = getGuideBySlug(slug);
        
        if (!fetchedPost) {
          notFound();
        }
        
        // Transform guide to match the expected post format
        const transformedPost = {
          id: fetchedPost.id,
          title: fetchedPost.title,
          excerpt: fetchedPost.excerpt,
          content: fetchedPost.content,
          modules: fetchedPost.modules || null,
          slug: fetchedPost.slug,
          date: fetchedPost.date,
          category: fetchedPost.category,
          image: fetchedPost.image,
          author: fetchedPost.author,
          modified: fetchedPost.modified,
          layout: fetchedPost.layout || 'first' // Include layout property
        };
        
        setPost(transformedPost);
      } catch (err) {
        console.error('Error loading post:', err);
        setError('Failed to load post. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    if (params.slug) {
      loadPost();
    }
  }, [params.slug]);

  /**
   * Load related posts when post is loaded
   */
  useEffect(() => {
    if (post) {
      loadRelatedPosts();
    }
  }, [post]);

  /**
   * Register the GSAP ScrollTrigger plugin when component mounts
   * This is required for scroll-based animations to work
   */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);

  /**
   * Setup GSAP animations for all page sections
   * Each element fades in and slides up when scrolled into view
   */
  useEffect(() => {
    /**
     * Helper function to create consistent animations for multiple elements
     * @param {React.RefObject} ref - Reference to the DOM element to animate
     */
    const animateElement = (ref) => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 50 }, // Initial state: invisible and offset downward
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out", // Easing function for smooth animation
          scrollTrigger: {
            trigger: ref.current, // Element that triggers the animation
            start: "top 80%", // Animation starts when element is 80% into viewport
            toggleActions: "play none none reverse", // Controls animation sequence
          },
        }
      );
    };

    // Apply animation to each section if the ref is available
    if (backButtonRef.current) animateElement(backButtonRef);
    if (articleHeaderRef.current) animateElement(articleHeaderRef);
    if (featuredImageRef.current) animateElement(featuredImageRef);
    if (contentRef.current) animateElement(contentRef);

    // Cleanup function to remove all ScrollTrigger instances when component unmounts
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  /**
   * Add IDs to headings and handle downloadable file links
   */
  useEffect(() => {
    if (contentRef.current && post) {
      // Add a small delay to ensure DOM is fully rendered
      const timer = setTimeout(() => {
        // Add IDs to headings for table of contents
        addIdsToHeadings();
        
        // Generate table of contents from the actual rendered DOM
        const toc = generateTableOfContentsFromDOM();
        setTableOfContents(toc);
      }, 100);
      
      const handleDownloadLinks = (event) => {
        const target = event.target;
        
        // Check if the clicked element is a link
        if (target.tagName === 'A') {
          const href = target.getAttribute('href');
          
          // Check if it's a downloadable file (common file extensions)
          const downloadExtensions = [
            '.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx',
            '.zip', '.rar', '.7z', '.tar', '.gz',
            '.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp',
            '.mp3', '.mp4', '.avi', '.mov', '.wmv',
            '.txt', '.csv', '.json', '.xml'
          ];
          
          const isDownloadable = downloadExtensions.some(ext => 
            href && href.toLowerCase().includes(ext)
          );
          
          // Also check for common download patterns
          const isDownloadLink = href && (
            href.includes('/download/') ||
            href.includes('/wp-content/uploads/') ||
            href.includes('blob:') ||
            target.hasAttribute('download')
          );
          
          if (isDownloadable || isDownloadLink) {
            event.preventDefault();
            window.open(href, '_blank', 'noopener,noreferrer');
          }
        }
      };

      // Add event listener to the content container
      contentRef.current.addEventListener('click', handleDownloadLinks);
      
      // Cleanup function
      return () => {
        clearTimeout(timer);
        if (contentRef.current) {
          contentRef.current.removeEventListener('click', handleDownloadLinks);
        }
      };
    }
  }, [post]);

  // Show loading state
  if (loading) {
    return (
      <section className="bg-[#F4F6F5] text-[#1F2624] py-16 px-6 md:px-12 lg:px-24">
        <div className="container mx-auto max-w-4xl px-6 py-24 sm:w-[90%] md:pr-32 lg:px-6 lg:w-[80%] lg:py-12">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8AD5B7] mx-auto"></div>
            <p className="text-[#4B5551] mt-4">Loading guide...</p>
          </div>
        </div>
      </section>
    );
  }

  // Show error state
  if (error) {
    return (
      <section className="bg-[#F4F6F5] text-[#1F2624] py-16 px-6 md:px-12 lg:px-24">
        <div className="container mx-auto max-w-4xl px-6 py-24 sm:w-[90%] md:pr-32 lg:px-6 lg:w-[80%] lg:py-12">
          <div className="text-center py-12">
            <p className="text-[#B42318] mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-[#8AD5B7] text-[#1E2322] px-4 py-2 rounded-lg hover:bg-[#8AD5B7]/80 transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Show post content
  if (!post) {
    return null;
  }

  // Function to render the appropriate layout based on post.layout
  const renderLayout = () => {
    const layout = post.layout || 'first';
    const commonProps = {
      post,
      tableOfContents,
      scrollToHeading,
      newsletterEmail,
      setNewsletterEmail,
      newsletterSubmitting,
      newsletterSubmitted,
      handleNewsletterSubmit,
      setNewsletterSubmitted,
      relatedPosts,
      relatedLoading
    };

    switch (layout) {
      case 'second':
        return <SecondGuide {...commonProps} />;
      case 'third':
        return <ThirdGuide {...commonProps} />;
      case 'fourth':
        return <FourthGuide {...commonProps} />;
      case 'fifth':
        return <FifthGuide {...commonProps} />;
      case 'sixth':
        return <SixthGuide {...commonProps} />;
      case 'seventh':
        return <SeventhGuide {...commonProps} />;
        // case 'timeline':
      //   return <TimelineLayout {...commonProps} />;
      case 'first':
      default:
        return <FirstGuide {...commonProps} />;
    }
  };

  return (
    <main className="bg-[#F4F6F5] font-poppins text-[#1F2624]"><div className="overflow-x-clip px-6 pb-16 md:px-12 lg:px-24">
      {renderLayout()}</div>
      <RelatedPosts relatedPosts={relatedPosts} base="/alert-system-guide" title="More portal guides" all="All guides" />
      
      
    </main>
    );
  };

export default AlertSystemGuidePostPage;
