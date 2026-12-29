import CustomImage from "@/app/CustomImage";

const CARD_CLASS =
  "w-full h-48 md:h-56 object-cover transition-transform duration-700 group-hover:scale-[1.03]";
const FEATURED_CLASS = "w-full h-96 object-cover";

/**
 * Standardized blog thumbnail: 16:9 masters, CMS alt when available, lazy by default.
 */
export default function BlogThumbnail({
  post,
  priority = false,
  variant = "card",
  className,
}) {
  if (!post?.image) return null;

  const width = post.imageWidth || 1200;
  const height = post.imageHeight || 675;
  const alt =
    post.imageAlt ||
    post.title ||
    "NYC property compliance blog article cover image";

  const style = post.imageFocalPoint
    ? {
        objectPosition: `${post.imageFocalPoint.x}% ${post.imageFocalPoint.y}%`,
      }
    : undefined;

  return (
    <CustomImage
      src={post.image}
      alt={alt}
      width={width}
      height={height}
      sizes={
        variant === "featured"
          ? "(max-width:768px) 100vw, 90vw"
          : "(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
      }
      quality={85}
      priority={priority || undefined}
      loading={priority ? undefined : "lazy"}
      style={style}
      className={
        className || (variant === "featured" ? FEATURED_CLASS : CARD_CLASS)
      }
    />
  );
}
