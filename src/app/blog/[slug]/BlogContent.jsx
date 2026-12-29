import Link from "next/link";
import BlogThumbnail from "@/app/blog/BlogThumbnail";
import ContentWrapper from "./ContentWrapper";

export default function BlogContent({ post }) {
  return (
    <article>
      <Link href="/blog" className="text-[15px] font-semibold text-[#2F5A29] underline-offset-4 hover:underline">← All articles</Link>
      <h1 className="mt-4 text-[32px] font-semibold leading-[1.15] tracking-tight text-balance sm:text-[42px]">{post.title}</h1>
      {post.category && <p className="mt-4 inline-block rounded-full bg-[#E4F4ED] px-3 py-1 text-sm font-semibold text-[#1E4A39]">{post.category}</p>}
      <div className="my-8 overflow-hidden rounded-2xl">
        <BlogThumbnail post={post} priority variant="featured" className="aspect-video h-auto w-full object-cover" />
      </div>
      <ContentWrapper>
        <div className="wordpress-content w-full" dangerouslySetInnerHTML={{ __html: post.content }} />
      </ContentWrapper>
    </article>
  );
}
