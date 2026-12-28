import { Page, PageHero, Section, Cards, Steps, Table, Source, Closing, Credentials, IMG } from "@/components/site/kit";

export default function LocalLaw152Client() {
  return (
    <Page>
      <PageHero eyebrow="Local Law 152" title="Gas piping inspections, every four years." text="We inspect your gas lines, arrange any repairs and get your certification filed with DOB." img={`${IMG}/gas-piping-inspection.avif`} />
      <Section eyebrow="Your deadline" title="Check your community district." intro="Almost every building needs an inspection at least once every four years. One and two-family homes are generally exempt. Buildings with no gas piping still have to file a certification saying so.">
        <Table caption="Local Law 152 inspection schedule" head={["Community districts, all boroughs", "Inspection year", "Then"]} rows={[["2, 5, 7, 13 and 18", "2025", "2029"], ["4, 6, 8, 9 and 16", "2026", "2030"], ["11, 12, 14, 15 and 17", "2027", "2031"], ["1, 3 and 10", "2028", "2032"]]} note="Each window runs from January 1 to December 31." />
        <Source href="https://www.nyc.gov/site/buildings/property-or-business-owner/gas-piping-inspections.page">NYC Department of Buildings, Periodic Gas Piping System Inspections</Source>
      </Section>
      <Section white eyebrow="Penalties" title="What a missed filing costs.">
        <Cards items={[
          { title: "$5,000", text: "Civil penalty for not filing the certification, for most buildings." },
          { title: "$1,500", text: "The same penalty for three-family buildings." },
          { title: "The real risk", text: "An undetected leak can mean fire, explosion or carbon monoxide poisoning." },
        ]} />
      </Section>
      <Section eyebrow="How it works" title="Six steps to a filed certification.">
        <Steps items={[
          ["Eligibility check", "We confirm whether the law applies. If you have no gas piping, we help file that certification."],
          ["Inspection", "A Licensed Master Plumber checks exposed gas lines, meters and public areas such as hallways and boiler rooms."],
          ["Report", "You receive the inspection report within 30 days."],
          ["Repairs", "If there are leaks, corrosion or other hazards, our vetted contractors can act on them."],
          ["Certification", "The certification must reach DOB within 60 days of the inspection. We help you file it."],
          ["More time", "If you can't be inspected by your due date, a 180-day extension can be requested."],
        ]} />
      </Section>
      <Section white eyebrow="What we find" title="The most common problems.">
        <Cards cols={4} items={[
          { title: "Gas leaks", text: "An immediate hazard that needs urgent repair." },
          { title: "Corrosion", text: "Rust weakens pipes, often in aging systems." },
          { title: "Faulty shutoff valves", text: "Installations that don't meet code." },
          { title: "Unauthorized work", text: "Changes made without a permit." },
        ]} />
      </Section>
      <Credentials />
      <Closing title="Don't gamble with gas." text="Tell us your address and we'll confirm your district and due date." />
    </Page>
  );
}
