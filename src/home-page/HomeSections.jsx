import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { API_URL } from "@/config";
import HeroVideo from "./HeroVideo";

/**
 * Homepage body (hero to closing call to action).
 * Plain server-rendered markup: no sliders or counters, so the headline and
 * figures are in the page before any script runs.
 */

const SIGN_UP = `${API_URL}/portal/register`;
const PHONE = "212-271-6837";
const PHONE_HREF = "tel:+12122716837";
const IMG = "/images/homepage";

const wrap =
  "mx-auto w-full px-5 lg:px-0 lg:w-[980px] xl:w-[1140px] 2xl:w-[1236px] 3xl:w-[1440px]";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8AD5B7]";
const primaryBtn = `inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#8AD5B7] px-7 py-3 text-base font-semibold text-[#1E2322] transition-colors hover:bg-[#a3e0c8] ${focus}`;
const ghostBtn = `inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/40 px-7 py-3 text-base font-medium text-white transition-colors hover:border-white hover:bg-white/10 ${focus}`;
const eyebrow =
  "text-[13px] font-semibold uppercase tracking-[0.08em]";
const h2 =
  "text-[30px] font-semibold leading-[1.15] tracking-tight text-balance sm:text-4xl xl:text-[44px]";

const SAMPLE = [
  {
    tag: "Action",
    title: "HPD Class C violation",
    detail: "Building A · no heat reported, issued yesterday",
    row: "bg-[#fdecea]",
    chip: "text-[#b42318]",
  },
  {
    tag: "Hearing",
    title: "ECB hearing in 5 days",
    detail: "Building B · facade maintenance",
    row: "bg-[#fdf3dc]",
    chip: "text-[#8a5c00]",
  },
  {
    tag: "Cleared",
    title: "DOB violation resolved",
    detail: "Building C · certificate of correction accepted",
    row: "bg-[#e8f2e6]",
    chip: "text-[#3f6f38]",
  },
];

const AGENCIES = ["DOB", "HPD", "ECB / OATH", "FDNY", "DEP", "DOT", "LPC", "311"];

const STATS = [
  ["1,453+", "properties monitored"],
  ["9,852+", "violations corrected"],
  ["4.8M+", "square feet developed"],
  ["30+", "years of combined expertise"],
];

const STEPS = [
  [
    "Add your buildings",
    "Search by address or BIN. We pull the open violations, complaints, permits and hearings on file, so you start with the full picture.",
  ],
  [
    "We watch every day",
    "New violations, complaints and hearings for your buildings are gathered in one portal, so you can see what needs attention first.",
  ],
  [
    "We help you fix it",
    "When something needs action, our inspectors, expediters and owner reps take it from notice to sign-off.",
  ],
];

const FEATURED = [
  {
    href: "/law/local-law",
    img: "facade-inspection.avif",
    alt: "Inspector on a scaffold examining a brick and limestone facade",
    tag: "LL11 · LL126",
    title: "Facade & structure",
    text: "Facade, parking structure and parapet inspections.",
  },
  {
    href: "/inspection-services",
    img: "boiler-gas-inspection.avif",
    alt: "Technician checking a boiler and gas piping in a mechanical room",
    tag: "LL152 · Boiler · Sprinkler",
    title: "Building systems",
    text: "Gas piping, boiler, elevator and sprinkler hydrostatic inspections.",
  },
  {
    href: "/expediting-services",
    img: "permit-plan-review.avif",
    alt: "Owner and expediter reviewing drawings and a permit binder",
    tag: "Permits · Filings",
    title: "Expediting & permits",
    text: "Filings, permits and sign-offs with DOB and the other agencies.",
  },
];

const MORE = [
  [
    "/owner-representative",
    "Owner representation",
    "Your advocate on site and at the table, from planning and budget to contractors and closeout.",
  ],
  [
    "/property-management",
    "Property management",
    "Maintenance, tenant relations and compliance handled together, day to day.",
  ],
  [
    "/services",
    "Project planning",
    "Soft-cost estimates and code checks before you build, plus annual mailings and portfolio tracking.",
  ],
];

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1B2120] text-white">
      <picture>
        <source media="(max-width: 767px)" srcSet={`${IMG}/hero-manhattan-facade-sm.avif`} />
        <img
          src={`${IMG}/hero-manhattan-facade.avif`}
          alt=""
          width={1400}
          height={1300}
          fetchPriority="high"
          className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[60%_40%] lg:w-[62%]"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#1B2120]/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,#1B2120_38%,rgba(27,33,32,.62)_60%,rgba(27,33,32,.12)_100%)]"
      />
      <div className={`${wrap} grid gap-x-12 gap-y-7 py-12 lg:grid-cols-[1fr_1.2fr] lg:py-24`}>
        <div className="flex flex-col items-start gap-6 lg:self-end">
          <p className={`${eyebrow} rounded-full border border-[#8AD5B7]/40 px-3 py-1.5 text-[#8AD5B7]`}>
            NYC property compliance
          </p>
          <h1 className="text-[38px] font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-[44px] xl:text-[52px]">
            Know about every violation before it costs you.
          </h1>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <HeroVideo />
        </div>

        <div className="flex flex-col items-start gap-6">
          <p className="max-w-[36rem] text-base leading-relaxed text-[#D3DCD9] sm:text-lg">
            PBS watches 45+ NYC agency datasets, from DOB and HPD to ECB and FDNY, for
            your buildings, then our team inspects, expedites and represents you until
            it&apos;s fixed. Turn compliance from a liability into an asset.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={SIGN_UP} className={primaryBtn}>Sign up for free</a>
            <a href={PHONE_HREF} className={ghostBtn}>Call {PHONE}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Agencies() {
  return (
    <section aria-label="Agencies we monitor" className="border-b border-[#E2E7E5] bg-white">
      <div className={`${wrap} flex flex-col items-center gap-3 py-5 lg:flex-row lg:justify-center lg:gap-9`}>
        <p className="text-sm font-medium text-[#5B6560]">Watching for you:</p>
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-base font-semibold text-[#38403E]">
          {AGENCIES.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section aria-label="PBS in numbers" className={`${wrap} pt-14 lg:pt-20`}>
      <dl className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
        {STATS.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end border-t-[3px] border-[#8AD5B7] pt-4">
            <dt className="text-sm text-[#4B5551] sm:text-base">{label}</dt>
            <dd className="text-[32px] font-semibold leading-tight tracking-tight tabular-nums sm:text-[44px]">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function SampleCard() {
  return (
      <figure className="rounded-2xl bg-white p-5 text-[#1F2624] border border-[#E2E7E5] sm:p-6">
        <figcaption className="mb-4 flex items-start justify-between gap-4">
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#3F6F38]">
              PBS Member Portal
            </span>
            <span className="mt-1 block text-lg font-semibold sm:text-xl">Your buildings at a glance</span>
          </span>
          <span className="rounded-full bg-[#EEF1F0] px-2.5 py-1 text-xs text-[#56605B]">Sample</span>
        </figcaption>
        <ul className="flex flex-col gap-2.5">
          {SAMPLE.map((s) => (
            <li key={s.title} className={`flex flex-col gap-1.5 rounded-xl p-3 sm:flex-row sm:items-start sm:gap-3 ${s.row}`}>
              <span className={`self-start rounded-md bg-white px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide sm:w-[76px] sm:shrink-0 sm:text-center ${s.chip}`}>
                {s.tag}
              </span>
              <span>
                <span className="block text-[15px] font-semibold">{s.title}</span>
                <span className="block text-[13px] text-[#4B5551]">{s.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </figure>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className={`${wrap} py-14 lg:py-20`}>
      <div className="mb-10 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <p className={`${eyebrow} mb-3 text-[#3F6F38]`}>How PBS works</p>
          <h2 className={h2}>Three steps from first look to fixed.</h2>
        </div>
        <SampleCard />
      </div>
      <ol className="grid gap-5 md:grid-cols-3">
        {STEPS.map(([title, text], i) => (
          <li key={title} className="flex flex-col gap-3 rounded-2xl border border-[#E2E7E5] bg-white p-6 xl:p-7">
            <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C3430] font-semibold text-[#8AD5B7]">
              {i + 1}
            </span>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="text-[15px] leading-relaxed text-[#4B5551]">{text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold">
        <Link href="/alert" className={`inline-flex items-center gap-2 py-1 text-[#2F5A29] underline-offset-4 hover:underline ${focus}`}>
          See the Alert System <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
        <a
          href="https://youtu.be/64vrJHaB4no"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 py-1 text-[#2F5A29] underline-offset-4 hover:underline ${focus}`}
        >
          <PlayCircle aria-hidden="true" className="h-5 w-5" /> Watch the setup tutorial
        </a>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="border-y border-[#E2E7E5] bg-white">
      <div className={`${wrap} py-14 lg:py-20`}>
        <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[46rem]">
            <p className={`${eyebrow} mb-3 text-[#3F6F38]`}>Services</p>
            <h2 className={h2}>One team for inspections, filings and the people who sign off.</h2>
          </div>
          <Link href="/services" className={`self-start border-b-2 border-[#8AD5B7] pb-1 font-semibold hover:text-[#2F5A29] lg:self-auto ${focus}`}>
            See all services
          </Link>
        </div>

        <ul className="grid gap-5 md:grid-cols-3">
          {FEATURED.map((f) => (
            <li key={f.href}>
              <Link href={f.href} className={`group relative block aspect-[4/5] overflow-hidden rounded-2xl text-white ${focus}`}>
                <img
                  src={`${IMG}/${f.img}`}
                  alt={f.alt}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(20,25,24,.95)_0%,rgba(20,25,24,.72)_34%,rgba(20,25,24,0)_68%)]" />
                <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 p-6">
                  <span className="rounded-full bg-[#8AD5B7] px-2.5 py-1 text-xs font-semibold text-[#1E2322]">{f.tag}</span>
                  <span className="text-2xl font-semibold leading-tight">{f.title}</span>
                  <span className="text-[15px] leading-relaxed text-[#DCE4E1]">{f.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <ul className="mt-5 grid overflow-hidden rounded-2xl border border-[#E2E7E5] md:grid-cols-3">
          {MORE.map(([href, title, text]) => (
            <li key={title} className="border-b border-[#E2E7E5] last:border-0 md:border-b-0 md:border-r">
              <Link href={href} className="group flex h-full flex-col gap-2 p-6 transition-colors hover:bg-[#F4F8F6] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#3F6F38]">
                <span className="text-lg font-semibold">{title}</span>
                <span className="text-[15px] leading-relaxed text-[#4B5551]">{text}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[15px] font-semibold text-[#2F5A29]">
                  Learn more
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1B2120] text-white">
      <img src={`${IMG}/midtown-skyline.avif`} alt="" width={1600} height={640} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(23,28,27,.95)_0%,rgba(23,28,27,.8)_55%,rgba(23,28,27,.55)_100%)]" />
      <div className={`${wrap} flex flex-col gap-9 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-28`}>
        <div className="max-w-[40rem]">
          <h2 className="text-[32px] font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl">
            Let us handle the hassle. Start your project right.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#D3DCD9] sm:text-lg">
            Add your buildings to the portal for free, or talk to our team about
            an inspection, a filing or a whole portfolio.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 lg:w-[340px]">
          <a href={SIGN_UP} className={primaryBtn}>Sign up for free</a>
          <Link href="/contacts" className={ghostBtn}>Contact our team</Link>
        </div>
      </div>
    </section>
  );
}

export default function HomeSections() {
  return (
    <main className="bg-[#F4F6F5] font-poppins text-[#1F2624]">
      <Hero />
      <Agencies />
      <Stats />
      <HowItWorks />
      <Services />
      <Closing />
    </main>
  );
}
