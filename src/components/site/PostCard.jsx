"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Share2 } from "lucide-react";
import CustomImage from "@/app/CustomImage";

const decode = (html = "") =>
  String(html)
    .replace(/<[^>]*>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&hellip;/g, "…")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

/** Article card used by the blog and both guide lists. The title is a real link. */
export default function PostCard({ post, base, heading: H = "h3" }) {
  const [copied, setCopied] = useState(false);
  if (!post?.slug) return null;
  const href = `${base}/${post.slug}`;
  const title = decode(post.title);

  const share = async () => {
    const url = window.location.origin + href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* the visitor closed the share sheet */
    }
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E7E5] bg-white transition-shadow hover:shadow-lg hover:shadow-black/5">
      {post.image && (
        <div className="aspect-video overflow-hidden bg-[#DDE3E0]">
          <CustomImage src={post.image} alt="" width={post.imageWidth || 1200} height={post.imageHeight || 675} loading="lazy" className="h-full w-full object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        {post.category && post.category !== "Uncategorized" && (
          <p className="self-start rounded-full bg-[#E4F4ED] px-2.5 py-1 text-xs font-semibold text-[#1E4A39]">{decode(post.category)}</p>
        )}
        <H className="text-lg font-semibold leading-snug">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:underline group-hover:text-[#2F5A29]">{title}</Link>
        </H>
        <p className="line-clamp-3 text-[15px] leading-relaxed text-[#4B5551]">{decode(post.excerpt)}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-[15px]">
          <span aria-hidden="true" className="inline-flex items-center gap-1.5 font-semibold text-[#2F5A29]">Read article <ArrowRight className="h-4 w-4" /></span>
          <button type="button" onClick={share} aria-label={`Share: ${title}`} className="relative z-10 -m-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg p-2 text-[#4B5551] hover:text-[#1F2624] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3F6F38]">
            {copied ? <><Check className="h-4 w-4" /> Link copied</> : <><Share2 className="h-4 w-4" /> Share</>}
          </button>
        </div>
      </div>
    </article>
  );
}
