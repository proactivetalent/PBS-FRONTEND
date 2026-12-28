import { Cards, Closing, Credentials, IMG, Page, PageHero, Section } from "@/components/site/kit";

export const metadata = {
  title: "Our Values | PBS NYC",
  description: "The six principles behind PBS: prevention, dependability, connection, transparency, accountability and precision for NYC properties.",
};

export default function OurValuesPage() {
  return (
    <Page>
      <PageHero eyebrow="Our values" title="We don't just inspect. We protect." text="From permits to final sign-off, these values keep your project on time, on budget and above board." img={`${IMG}/facade-inspection.avif`} />
      <Section eyebrow="The PBS promise" title="Six principles we work by.">
        <Cards items={[
          { title: "Prevention first", points: ["Spot permit and compliance hurdles early", "Plan ahead to remove bottlenecks", "Deal with risks before they hit your budget"] },
          { title: "Dependability", points: ["Careful routine checks, plus a look for hidden risks", "Support when something unexpected comes up", "30+ years of combined experience with NYC rules"] },
          { title: "Smarter connection", points: ["You choose which updates matter to you", "One point of contact", "No spam, only what you can act on"] },
          { title: "Transparency", points: ["Project status, documents and milestones in one place", "Regular reports on inspections, permits and approvals", "Check-ins with your team"] },
          { title: "Accountability", points: ["Deadlines taken seriously", "Quality checks to avoid rework", "Clear pricing with no hidden fees"] },
          { title: "Precision", points: ["Licensed and certified professionals", "Problems solved at the root", "Filings prepared to be right the first time"] },
        ]} />
      </Section>
      <Section white eyebrow="Why it matters" title="In New York construction, delays are expensive." intro="Missteps cost money and reputations. These principles are how we keep projects smooth, partnerships strong and compliance stress-free." />
      <Credentials />
      <Closing />
    </Page>
  );
}
