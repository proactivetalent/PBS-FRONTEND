import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { API_URL } from "@/config";

/**
 * Shared building blocks for the public pages. Plain server-rendered markup:
 * no sliders, counters or scroll effects, so text is there on first paint.
 */

export const SIGN_UP = `${API_URL}/portal/register`;
export const LOGIN = `${API_URL}/portal/login`;
export const PHONE = "212-271-6837";
export const PHONE_HREF = "tel:+12122716837";
export const IMG = "/images/pages";

export const wrap =
  "mx-auto w-full px-5 lg:px-0 lg:w-[980px] xl:w-[1140px] 2xl:w-[1236px] 3xl:w-[1440px]";
export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F6F38]";
const btn =
  "inline-flex min-h-[52px] items-center justify-center rounded-xl px-7 py-3 text-base transition-colors";
export const primaryBtn = `${btn} bg-[#8AD5B7] font-semibold text-[#1E2322] hover:bg-[#a3e0c8] ${focusRing}`;
export const ghostBtn = `${btn} border border-white/40 font-medium text-white hover:border-white hover:bg-white/10 ${focusRing}`;
const eyebrowCls = "text-[13px] font-semibold uppercase tracking-[0.08em]";
const h2Cls =
  "text-[28px] font-semibold leading-[1.18] tracking-tight text-balance sm:text-[34px] xl:text-[40px]";

/** Internal links use the router; phone, portal and outside links stay plain. */
export function SmartLink({ href, children, ...rest }) {
  return href.startsWith("/") ? (
    <Link href={href} {...rest}>{children}</Link>
  ) : (
    <a href={href} {...rest}>{children}</a>
  );
}

export function Page({ children }) {
  return <main className="bg-[#F4F6F5] font-poppins text-[#1F2624]">{children}</main>;
}

export function PageHero({ eyebrow, title, text, img, back, actions = true, compact = false, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#1B2120] text-white">
      {img && (
        <img
          src={img}
          alt=""
          width={1248}
          height={832}
          fetchPriority="high"
          className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[70%_40%] lg:w-[62%]"
        />
      )}
      {img && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#1B2120]/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,#1B2120_38%,rgba(27,33,32,.72)_56%,rgba(27,33,32,.05)_100%)]"
        />
      )}
      <div className={`${wrap} ${compact ? "py-12 lg:py-16" : "py-14 lg:py-24"}`}>
        <div className="flex max-w-[42rem] flex-col items-start gap-5">
          {back && (
            <Link href={back.href} className={`text-[15px] font-medium text-[#8AD5B7] underline-offset-4 hover:underline ${focusRing}`}>
              ← {back.label}
            </Link>
          )}
          {eyebrow && (
            <p className={`${eyebrowCls} rounded-full border border-[#8AD5B7]/40 px-3 py-1.5 text-[#8AD5B7]`}>{eyebrow}</p>
          )}
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-tight text-balance sm:text-[44px] xl:text-[54px]">{title}</h1>
          {text && <p className="max-w-[36rem] text-base leading-relaxed text-[#D3DCD9] sm:text-lg">{text}</p>}
          {actions && (
            <div className="mt-1 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/contacts" className={primaryBtn}>Talk to our team</Link>
              <a href={PHONE_HREF} className={ghostBtn}>Call {PHONE}</a>
            </div>
          )}
          {children && <div className="mt-1 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function Section({ id, eyebrow, title, intro, white = false, children }) {
  return (
    <section id={id} className={`scroll-mt-20 ${white ? "border-y border-[#E2E7E5] bg-white" : ""}`}>
      <div className={`${wrap} py-14 lg:py-20`}>
        {(title || eyebrow) && (
          <div className="mb-8 max-w-[48rem] lg:mb-10">
            {eyebrow && <p className={`${eyebrowCls} mb-3 text-[#3F6F38]`}>{eyebrow}</p>}
            {title && <h2 className={h2Cls}>{title}</h2>}
            {intro && <p className="mt-4 text-base leading-relaxed text-[#4B5551] sm:text-lg">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

const COLS = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

export function Points({ items, className = "" }) {
  return (
    <ul className={`flex flex-col gap-2.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-[#33403B]">
          <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#3F6F38]" strokeWidth={3} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Cards({ items, cols = 3 }) {
  return (
    <ul className={`grid gap-5 ${COLS[cols]}`}>
      {items.map((c) => (
        <li key={c.title} className="flex flex-col gap-3 rounded-2xl border border-[#E2E7E5] bg-white p-6 xl:p-7">
          {c.tag && <p className="self-start rounded-full bg-[#E4F4ED] px-2.5 py-1 text-xs font-semibold text-[#1E4A39]">{c.tag}</p>}
          <h3 className="text-xl font-semibold leading-snug">{c.title}</h3>
          {c.text && <p className="text-[15px] leading-relaxed text-[#4B5551]">{c.text}</p>}
          {c.points && <Points items={c.points} className="mt-1" />}
          {c.href && (
            <SmartLink href={c.href} className={`mt-auto inline-flex items-center gap-1.5 pt-2 text-[15px] font-semibold text-[#2F5A29] underline-offset-4 hover:underline ${focusRing}`}>
              {c.cta || "Learn more"}
              <span className="sr-only">: {c.title}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </SmartLink>
          )}
        </li>
      ))}
    </ul>
  );
}

export function PhotoCards({ items, cols = 3 }) {
  return (
    <ul className={`grid gap-5 ${COLS[cols]}`}>
      {items.map((c) => (
        <li key={c.title}>
          <Link href={c.href} className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E7E5] bg-white transition-shadow hover:shadow-lg hover:shadow-black/5 ${focusRing}`}>
            <span className="block aspect-[3/2] overflow-hidden bg-[#DDE3E0]">
              <img src={c.img} alt="" width={1248} height={832} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
            </span>
            <span className="flex flex-1 flex-col gap-2.5 p-6">
              {c.tag && <span className="self-start rounded-full bg-[#E4F4ED] px-2.5 py-1 text-xs font-semibold text-[#1E4A39]">{c.tag}</span>}
              <span className="text-xl font-semibold leading-snug">{c.title}</span>
              <span className="text-[15px] leading-relaxed text-[#4B5551]">{c.text}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[15px] font-semibold text-[#2F5A29]">
                Learn more <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items, cols = 3 }) {
  return (
    <ol className={`grid gap-5 ${COLS[cols]}`}>
      {items.map(([title, text], i) => (
        <li key={title} className="flex flex-col gap-3 rounded-2xl border border-[#E2E7E5] bg-white p-6">
          <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C3430] font-semibold text-[#8AD5B7]">{i + 1}</span>
          <h3 className="text-lg font-semibold leading-snug">{title}</h3>
          <p className="text-[15px] leading-relaxed text-[#4B5551]">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Split({ title, text, points, img, alt = "", reverse = false, children }) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <img src={img} alt={alt} width={1248} height={832} loading="lazy" className={`aspect-[3/2] w-full rounded-2xl object-cover ${reverse ? "lg:order-2" : ""}`} />
      <div>
        <h2 className={h2Cls}>{title}</h2>
        {[].concat(text || []).map((p) => (
          <p key={p} className="mt-4 text-base leading-relaxed text-[#4B5551]">{p}</p>
        ))}
        {points && <Points items={points} className="mt-5" />}
        {children}
      </div>
    </div>
  );
}

export function Table({ caption, head, rows, note }) {
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E7E5] bg-white" tabIndex={0} role="region" aria-label={caption}>
        <table className={`w-full text-left text-[15px] ${head.length > 3 ? "min-w-[44rem]" : ""}`}>
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-[#2C3430] text-white">
            <tr>{head.map((h) => <th key={h} scope="col" className="px-3.5 py-3.5 sm:px-5 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t border-[#E2E7E5] align-top">
                {r.map((c, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-3.5 py-3.5 sm:px-5 font-semibold">{c}</th>
                  ) : (
                    <td key={i} className="px-3.5 py-3.5 sm:px-5 text-[#33403B]">{c}</td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {head.length > 3 && <p className="mt-2 text-sm text-[#56605B] md:hidden">Swipe the table to see every column.</p>}
      {note && <p className="mt-3 text-sm leading-relaxed text-[#56605B]">{note}</p>}
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="divide-y divide-[#E2E7E5] overflow-hidden rounded-2xl border border-[#E2E7E5] bg-white">
      {items.map(([q, a, list]) => (
        <details key={q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-semibold hover:bg-[#F7FAF8] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3F6F38] sm:px-6 [&::-webkit-details-marker]:hidden">
            {q}
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#3F6F38] transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <div className="px-5 pb-5 text-[15px] leading-relaxed text-[#4B5551] sm:px-6">
            <p>{a}</p>
            {list && <Points items={list} className="mt-3" />}
          </div>
        </details>
      ))}
    </div>
  );
}

/** Official city page the facts on a page were checked against. */
export function Source({ href, children }) {
  return (
    <p className="mt-4 text-sm text-[#56605B]">
      Source:{" "}
      <a href={href} target="_blank" rel="noopener noreferrer" className={`font-medium text-[#2F5A29] underline underline-offset-4 ${focusRing}`}>{children}</a>.
      Rules change, so confirm your building&apos;s dates with us or the city.
    </p>
  );
}

export function Boroughs() {
  return (
    <Section eyebrow="Service areas" title="All five boroughs.">
      <ul className="flex flex-wrap gap-3">
        {["Manhattan", "Brooklyn", "Queens", "The Bronx", "Staten Island"].map((b) => (
          <li key={b} className="rounded-xl border border-[#E2E7E5] bg-white px-5 py-3 text-lg font-semibold">{b}</li>
        ))}
      </ul>
    </Section>
  );
}

export function Closing({
  title = "Let us handle the hassle. Start your project right.",
  text = "Tell us about your building and we'll come back with the next step.",
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#1B2120] text-white">
      <img src="/images/homepage/midtown-skyline.avif" alt="" width={1600} height={640} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(23,28,27,.95)_0%,rgba(23,28,27,.8)_55%,rgba(23,28,27,.55)_100%)]" />
      <div className={`${wrap} flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-24`}>
        <div className="max-w-[40rem]">
          <h2 className="text-[30px] font-semibold leading-[1.12] tracking-tight text-balance sm:text-[44px]">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-[#D3DCD9] sm:text-lg">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 lg:w-[320px]">
          <Link href="/contacts" className={primaryBtn}>Talk to our team</Link>
          <a href={PHONE_HREF} className={ghostBtn}>Call {PHONE}</a>
        </div>
      </div>
    </section>
  );
}

const TEAM = ["Licensed General Contractor", "Licensed Master Plumber", "Licensed Master Electrician", "Registered Architect", "Structural and MEP Engineers"];

export function Credentials() {
  return (
    <section aria-label="Who is on the team" className="border-t border-[#E2E7E5] bg-white">
      <div className={`${wrap} flex flex-col gap-4 py-8 lg:flex-row lg:items-center lg:justify-between`}>
        <p className="shrink-0 text-base font-semibold">On our team:</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-[15px] text-[#33403B]">
          {TEAM.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <Link href="/about-us/our-team" className={`shrink-0 text-[15px] font-semibold text-[#2F5A29] underline-offset-4 hover:underline ${focusRing}`}>Meet the team</Link>
      </div>
    </section>
  );
}
