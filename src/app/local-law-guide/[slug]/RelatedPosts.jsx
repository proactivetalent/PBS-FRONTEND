import RelatedPosts from "@/app/blog/[slug]/RelatedPosts";

export default function RelatedGuides(props) {
  return <RelatedPosts {...props} base="/local-law-guide" title="More local law guides" all="All guides" />;
}
