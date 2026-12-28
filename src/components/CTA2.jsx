import { ArrowRight } from "lucide-react";
import { primaryBtn, SmartLink } from "@/components/site/kit";

/** Button-style link. A real link, so it can be opened in a new tab and followed by search engines. */
export default function CTA2({ text = "Get started", href, isArrow = true }) {
  return (
    <SmartLink href={href} className={`${primaryBtn} mt-8 gap-2 text-center`}>
      {text}
      {isArrow && <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />}
    </SmartLink>
  );
}
