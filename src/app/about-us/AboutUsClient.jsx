import { Boroughs, Cards, Closing, Credentials, IMG, Page, PageHero, Section, Split } from "@/components/site/kit";

const BUILDINGS = ["Private homes", "Co-ops", "Condos", "High-rises", "Historic buildings", "Mixed-use", "Warehouses", "Residential complexes", "Commercial hubs", "New developments", "SROs", "Retrofit projects", "Industrial facilities"];

export default function AboutUsClient() {
  return (
    <Page>
      <PageHero eyebrow="About us" title="Built by New Yorkers, for New York." text="For decades we've worked in inspections, expediting and property management. Not as outsiders, but as neighbors who look after this city's buildings." img={`${IMG}/nyc-residential-street.avif`} />
      <Section>
        <Split
          title="The PBS story."
          text={["PBS began as a simple idea among seasoned New York builders, expediters and compliance experts: what if we combined forces to make compliance easier for everyone?", "Today we're a team of New Yorkers, each covering a crucial part of the work. Together we bring more than 100 years of combined experience to planning, permits, inspections and construction."]}
          img={`${IMG}/owner-representative-site-walk.avif`}
          alt=""
        />
      </Section>
      <Section white eyebrow="What drives us" title="Our vision and mission.">
        <Cards cols={2} items={[
          { title: "Our vision", text: "To be the New York area's most trusted partner in compliance, expediting and consulting.", points: ["Careful project management from start to finish", "Collaboration, good data and ownership at every level"] },
          { title: "Our mission", text: "To create mutual success by joining administrative precision with real construction experience.", points: ["For clients: clear budgets, faster timelines and one accountable contact", "For our team and partners: training, good tools and support", "For the industry: a higher bar for ethical, efficient work"], href: "/about-us/our-values", cta: "Read our values" },
        ]} />
      </Section>
      <Section eyebrow="Who we serve" title="From one apartment to a whole portfolio.">
        <Cards items={[
          { title: "Private individuals", text: "Permits and inspections explained and handled." },
          { title: "Private landlords", text: "Compliance and permits for multi-family homes." },
          { title: "Corporate owners", text: "Safety checks across large portfolios." },
          { title: "Corporate tenants", text: "Help with lease and compliance issues." },
          { title: "Developers and managers", text: "Expert support with DOB rules and paperwork." },
          { title: "Meet the people", text: "The licensed professionals and staff behind PBS.", href: "/about-us/our-team", cta: "Meet the team" },
        ]} />
      </Section>
      <Section white eyebrow="Buildings" title="Every kind of New York property.">
        <ul className="flex flex-wrap gap-2.5">
          {BUILDINGS.map((b) => <li key={b} className="rounded-full bg-[#EEF3F0] px-4 py-2 text-[15px] font-medium">{b}</li>)}
        </ul>
      </Section>
      <Boroughs />
      <Credentials />
      <Closing />
    </Page>
  );
}
