import { Page, PageHero, Section, Cards, Table, Source, Closing, Credentials, IMG } from "@/components/site/kit";

export default function LocalLaw11Client() {
  return (
    <Page>
      <PageHero eyebrow="Local Law 11 · FISP" title="Keep your facade safe and your filing on time." text="If your building is taller than six stories, its exterior walls must be inspected and reported to the city every five years." img={`${IMG}/facade-inspection.avif`} />
      <Section eyebrow="Your deadline" title="Cycle 10 runs from 2025 to 2030." intro="Your filing window depends on the last digit of your building's block number.">
        <Table caption="FISP Cycle 10 filing windows" head={["Sub-cycle", "Block number ends in", "Filing window"]} rows={[["10A", "4, 5, 6 or 9", "February 21, 2025 to February 21, 2027"], ["10B", "0, 7 or 8", "February 21, 2026 to February 21, 2028"], ["10C", "1, 2 or 3", "February 21, 2027 to February 21, 2029"]]} />
        <Source href="https://www.nyc.gov/site/buildings/safety/facade-compliance.page">NYC Department of Buildings, Façade Compliance</Source>
      </Section>
      <Section white eyebrow="Why it matters" title="A law born from tragedy.">
        <Cards cols={4} items={[
          { title: "The backstory", text: "New York began requiring facade inspections in 1980, after falling masonry killed a pedestrian. Local Law 11 expanded the rules in 1998." },
          { title: "Fines", text: "Missed deadlines and unsafe conditions bring penalties that keep growing until they're resolved." },
          { title: "Liability", text: "Falling debris can mean injuries, lawsuits and lasting damage to your reputation." },
          { title: "Safety", text: "Regular checks protect pedestrians, tenants and your property's value." },
        ]} />
      </Section>
      <Section eyebrow="What we do" title="From first look to accepted report.">
        <Cards items={[
          { title: "Facade inspections", text: "Your building's health checkup.", points: ["Qualified Exterior Wall Inspectors (QEWI)", "Every side of the building covered", "Hands-on exams for cracks, spalling and corrosion"] },
          { title: "Repair planning", text: "Fix it once and fix it right.", points: ["Repairs ranked by urgency and budget", "Vetted contractors and specialists"] },
          { title: "Compliance reporting", text: "The paperwork, without the scramble.", points: ["Reports filed electronically with DOB", "Status you can follow in your portal"] },
        ]} />
      </Section>
      <Section white eyebrow="Results" title="What the ratings mean.">
        <Cards items={[
          { title: "Safe", text: "No repairs needed before the next cycle." },
          { title: "SWARMP", text: "Safe with a repair and maintenance program. Repairs must be done by the date in the report, before the condition becomes unsafe." },
          { title: "Unsafe", text: "Needs prompt action: protect the public right away, then make the repairs." },
        ]} />
      </Section>
      <Credentials />
      <Closing title="Find out where your facade stands." text="Send us your address. We'll look up your sub-cycle and last filing." />
    </Page>
  );
}
