import { Page, PageHero, Section, Cards, Steps, Table, Source, Closing, Credentials, IMG } from "@/components/site/kit";

export default function ElevatorInspectionClient() {
  return (
    <Page>
      <PageHero eyebrow="Elevator inspection" title="Elevator compliance, made simple." text="Periodic inspections, category tests and filings, with violations worked through to correction." img={`${IMG}/elevator-inspection.avif`} />
      <Section eyebrow="Deadlines" title="Three inspections to keep track of.">
        <Table caption="Elevator inspection deadlines" head={["Inspection", "How often", "File within", "Cut-off"]} rows={[
          ["Periodic inspection", "Every calendar year", "14 days of the inspection", "Not accepted after January 14 of the next year"],
          ["Category 1 (no-load test)", "Every calendar year", "21 days of the test", "Not accepted after January 21 of the next year"],
          ["Category 5 (load and speed test)", "Every five years", "21 days of the test", "Tied to the five-year anniversary month"],
        ]} note="Defects must be corrected within 90 days and the correction filed within 14 days after that, 104 days in all." />
        <Source href="https://www.nyc.gov/site/buildings/safety/elevator-compliance.page">NYC Department of Buildings, Elevator Compliance</Source>
      </Section>
      <Section white eyebrow="If you miss it" title="What non-compliance costs, per device.">
        <Table caption="Elevator penalties per device" head={["Violation", "Residential (J)", "Non-residential (A)"]} rows={[["Late filing, per month", "$50", "$150 to $250"], ["Maximum late fees, per year", "$600", "$1,800 to $3,000"], ["Failure to file", "$1,000", "$3,000 to $5,000"], ["Failure to correct", "$1,000", "$3,000"]]} note="Injuries, outages, lost revenue and repeat violations can cost far more than the fines." />
      </Section>
      <Section eyebrow="What we do" title="End-to-end elevator compliance.">
        <Cards items={[
          { title: "Inspections and testing", points: ["Periodic inspections", "Category 1 and Category 5 tests", "Reports filed in DOB NOW: Safety"] },
          { title: "Violation resolution", points: ["Repairs arranged and Affirmation of Correction filed", "Proof submitted to clear DOB violations", "Waiver requests where they apply"] },
          { title: "Maintenance and permits", points: ["Maintenance control program logs", "Permits for new installations and major upgrades", "Reminders for next year's inspections"] },
        ]} />
      </Section>
      <Section white eyebrow="How it works" title="Compliance without chaos.">
        <Steps cols={4} items={[["Book", "Pick a time that works for your tenants."], ["Inspect and test", "Licensed professionals carry out the checks."], ["Repair and file", "Defects are fixed and results submitted to DOB NOW."], ["Rest easy", "We remind you before the next one is due."]]} />
      </Section>
      <Credentials />
      <Closing title="Elevators aren't just lifts. They're a responsibility." text="Tell us how many devices you have and when they were last tested." />
    </Page>
  );
}
