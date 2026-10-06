import Image from "next/image";

/**
 * Thin wrapper around next/image.
 * When `fill` is used, width/height must not be passed (they conflict and can
 * produce invalid crawl URLs like /fill:).
 */
const CustomImage = ({ src, width, height, fill, alt = "", ...props }) => {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        {...props}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      {...props}
    />
  );
};

export default CustomImage;
