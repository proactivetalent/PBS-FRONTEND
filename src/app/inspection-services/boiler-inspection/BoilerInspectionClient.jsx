import { Page, PageHero, Section, Cards, Steps, Table, Points, Source, Closing, Credentials, IMG } from "@/components/site/kit";

export default function BoilerInspectionClient() {
  return (
    <Page>
      <PageHero eyebrow="Boiler inspection" title="NYC boiler inspections, filed on time." text="We inspect, file with DOB and connect you with contractors if anything needs repair." img={`${IMG}/boiler-inspection.avif`} />
      <Section eyebrow="The rules" title="What the city requires.">
        <Cards cols={4} items={[
          { title: "Low-pressure boilers", text: "One inspection every calendar year, January 1 to December 31." },
          { title: "High-pressure boilers", text: "Internal and external inspections every year, about six months apart." },
          { title: "14 days to file", text: "Reports are due in DOB NOW within 14 days of the inspection." },
          { title: "90 days to repair", text: "Defects must be fixed within 90 days. Up to two 45-day extensions can be requested before the deadline." },
        ]} />
        <Source href="https://www.nyc.gov/site/buildings/safety/boiler-compliance.page">NYC Department of Buildings, Boiler Compliance</Source>
      </Section>
      <Section white eyebrow="If you miss it" title="What late or missing filings cost.">
        <Table caption="Boiler penalties and how PBS helps" head={["Situation", "Consequence", "How we help"]} rows={[
          ["Filed late", "$50 per boiler for each month it's late", "Reminders and quick filing"],
          ["Not filed by January 14", "Report not accepted, and a $1,000 penalty per boiler", "Review and resolve backlogged violations"],
          ["Defects not corrected", "Further violations, safety risk and insurance problems", "Repairs arranged through vetted contractors"],
        ]} />
      </Section>
      <Section eyebrow="Who needs it" title="Does this apply to your building?">
        <Cards cols={2} items={[
          { title: "Yes, for low-pressure boilers in", points: ["Residential buildings with six or more families", "Single room occupancy (SRO) buildings", "Commercial and mixed-use buildings"] },
          { title: "Usually exempt", points: ["Residential buildings with five or fewer families", "A boiler that heats only one apartment"] },
        ]} />
      </Section>
      <Section white eyebrow="High-pressure boilers" title="Two inspections, one team.">
        <Points items={["Internal inspection of the boiler for cracks, sediment and pressure integrity", "External inspection of piping, valves and safety devices while it runs", "Authorized insurance inspectors we work with", "Advance notice to DOB for internal inspections"]} />
      </Section>
      <Section eyebrow="Our checklist" title="What we look at.">
        <Steps cols={4} items={[["Documents", "Logbooks, maintenance records and past reports."], ["Exterior", "Leaks, corrosion or damage to the shell and piping."], ["Safety devices", "Relief valves, low-water cutoffs and flame sensors."], ["Burner", "Wear, combustion efficiency and flame pattern."], ["Controls", "Limit switches, temperature controls and gauges."], ["Code check", "NYC Building Code and national standards."], ["Piping and parts", "Valves, pumps and connected systems."], ["Report", "Findings, correction deadlines and repair help."]]} />
      </Section>
      <Credentials />
      <Closing title="Is this year's boiler report filed?" text="Send us the address and we'll check what's outstanding." />
    </Page>
  );
}
