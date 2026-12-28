import Link from "next/link";
import PostCard from "@/components/site/PostCard";
import { wrap } from "@/components/site/kit";

export default function RelatedPosts({ relatedPosts = [], base = "/blog", title = "Keep reading", all = "All articles" }) {
  if (!relatedPosts.length) return null;
  return (
    <section className="border-t border-[#E2E7E5] bg-white">
      <div className={`${wrap} py-14 lg:py-20`}>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-[28px] font-semibold tracking-tight sm:text-[34px]">{title}</h2>
          <Link href={base} className="self-start border-b-2 border-[#8AD5B7] pb-1 font-semibold hover:text-[#2F5A29]">{all}</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {relatedPosts.map((p) => <PostCard key={p.id} post={p} base={base} />)}
        </div>
      </div>
    </section>
  );
}
