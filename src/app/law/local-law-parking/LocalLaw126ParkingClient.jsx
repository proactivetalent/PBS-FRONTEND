import { Page, PageHero, Points, Section, Steps, Table, Faq, Source, Closing, Credentials, IMG } from "@/components/site/kit";

export default function LocalLaw126ParkingClient() {
  return (
    <Page>
      <PageHero eyebrow="Local Law 126 · Parking structures" title="Your garage has a filing deadline." text="Parking structures must be inspected by a qualified engineer, with a report filed to the city at least once every six years." img={`${IMG}/parking-garage-inspection.avif`} />
      <Section eyebrow="Your deadline" title="The first cycle ends in 2027.">
        <Table caption="Parking structure inspection deadlines" head={["Sub-cycle", "Where", "Filing window", "Status"]} rows={[
          ["A", "Manhattan community districts 1 to 7", "2022 to 2023", "Deadline passed. File now if you haven't"],
          ["B", "Manhattan community districts 8 to 12, and all of Brooklyn", "2024 to 2025", "Deadline passed December 31, 2025. File now if you haven't"],
          ["C", "The Bronx, Queens and Staten Island", "2026 to 2027", "Open. Due by December 31, 2027"],
        ]} />
        <Source href="https://www.nyc.gov/site/buildings/safety/parking-structure.page">NYC Department of Buildings, Parking Structures</Source>
      </Section>
      <Section white eyebrow="The inspection" title="What the engineer looks at." intro="A Qualified Parking Structure Inspector (QPSI), who is a licensed professional engineer, assesses the structure and rates its condition. These records help:">
        <Points items={["Structural design or repair drawings", "Open violations on the parking structure", "Previous inspection and compliance reports", "Yearly observation checklists"]} />
      </Section>
      <Section eyebrow="How it works" title="Four steps to compliance.">
        <Steps cols={4} items={[["Schedule", "Book by phone or through our contact form."], ["Evaluation", "The engineer inspects columns, slabs, drainage and waterproofing."], ["Report", "The engineer files the report with DOB."], ["Repairs", "Our vetted contractors take on anything that needs fixing."]]} />
      </Section>
      <Section white eyebrow="Questions" title="Good to know.">
        <Faq items={[
          ["Which garages are covered?", "Most commercial and residential parking structures, including condos, co-ops and mixed-use buildings. Unattached, unenclosed outdoor lots are exempt."],
          ["What if my garage fails?", "We prioritize the critical repairs to limit liability and keep the garage running where it's safe to do so."],
          ["I have several properties. Can you track them all?", "Yes. Your buildings and their deadlines can be managed together in the PBS portal."],
        ]} />
      </Section>
      <Credentials />
      <Closing title="In sub-cycle C? Start now." text="Leave time for repairs before the December 2027 deadline. Ask us for a quote." />
    </Page>
  );
}
