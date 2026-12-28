import { Page, PageHero, Section, Cards, Steps, Points, Closing, Credentials, IMG } from "@/components/site/kit";

const SERVICES = [
  { title: "New construction and major approvals", text: "From foundation permits to the final Certificate of Occupancy, through DOB, DEP and FDNY.", points: ["New building approval", "Foundation and superstructure permits", "Certificate of Occupancy", "Demolition permits and DEP asbestos inspections", "Builders Pavement Plan approval"] },
  { title: "Alterations and renovations", text: "Permits for fire safety systems, structural changes and post-approval edits.", points: ["Alteration permits, including sprinklers and fire alarms", "Letter of No Objection", "Post-approval amendments", "Self-certification filings", "Letter of Completion"] },
  { title: "Compliance and violation resolution", text: "We resolve issues quickly, defend audits and keep your project moving.", points: ["Violation dismissal", "DOB audit defense", "Stop-work orders rescinded", "Certificate of Correction"] },
  { title: "Sitework and infrastructure", text: "Approvals above and below ground.", points: ["DOT roadway and sidewalk permits", "DEP sewer and hydrant approvals", "Tree removal and planting permits", "Street obstruction bond renewals"] },
  { title: "Condo and zoning", text: "Splitting lots, merging properties or certifying zoning.", points: ["Condo lot subdivision", "Lot mergers", "Exhibit 3 zoning certification", "Condominium map approvals"] },
  { title: "Legal and insurance", text: "Expired insurance can halt a project. We renew, update and file.", points: ["DOB and DOT insurance tracking", "Waivers (L2 documents)", "Workers' comp renewals", "Filing fee refund applications"] },
  { title: "Inspections and documentation", text: "We coordinate inspections and secure the paperwork.", points: ["FDNY fire alarm sign-off", "DOB progress inspections", "DEP asbestos checks", "Address verification"] },
  { title: "Flexible and hourly support", text: "Need help for an hour, or a year? We adapt.", points: ["Project manager by the hour", "Expediter by the hour", "After-hours work permits", "Parks Department plan reviews"] },
];

export default function ExpeditingServicesClient() {
  return (
    <Page>
      <PageHero eyebrow="Expediting services" title="NYC permitting made simple." text="From a single permit to a full set of approvals. Pick the services you need and we'll handle the red tape." img={`${IMG}/permit-plan-review.avif`} />
      <Section eyebrow="How it works" title="Four steps from scope to sign-off.">
        <Steps cols={4} items={[["Scope review", "We identify every permit, approval and inspection your project needs."], ["Document preparation", "We prepare the paperwork carefully so it doesn't cause delays."], ["Agency coordination", "We submit to DOB, FDNY, DOT and others, track deadlines and answer objections."], ["Final approvals", "We follow up until the final approval is in hand."]]} />
      </Section>
      <Section white eyebrow="Services" title="Choose what you need. Skip what you don't."><Cards cols={2} items={SERVICES} /></Section>
      <Section eyebrow="Why PBS" title="Big project or small, same urgency." intro="Whether you're a landlord fixing one violation or a developer with 20 permits, your timeline comes first.">
        <Points items={["Borough-specific experience with every department", "Permits linked to the FDNY and DOB inspections they require", "Careful submissions that help avoid fines, stop-work orders and rejections", "Flat fees or hourly rates, with no hidden markups"]} />
      </Section>
      <Credentials />
      <Closing title="Turn permits into progress." text="Send us the address and what you're planning. We'll tell you what it takes." />
    </Page>
  );
}
