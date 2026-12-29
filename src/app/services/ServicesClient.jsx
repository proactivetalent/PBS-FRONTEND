import { Page, PageHero, Section, Cards, PhotoCards, Points, Closing, Credentials, IMG } from "@/components/site/kit";

const SERVICES = [
  { href: "/owner-representative", img: `${IMG}/owner-representative-site-walk.avif`, title: "Owner representation", text: "Your voice on compliance, inspections and cost, from talking to contractors to resolving violations, with transparent reporting." },
  { href: "/inspection-services", img: `${IMG}/facade-inspection.avif`, title: "Compliance inspections", text: "Facades, parking structures, parapets, gas lines, boilers, elevators and fire safety systems, with the paperwork filed for you." },
  { href: "/property-management", img: `${IMG}/property-management-lobby.avif`, title: "Property management", text: "Rent collection, budgets and reporting, emergency repairs and preventive care, leases and safety audits for homes and businesses." },
  { href: "/expediting-services", img: `${IMG}/permit-plan-review.avif`, title: "Expediting and permits", text: "DOB, FDNY, DOT and zoning filings for construction, renovations and system upgrades, prepared carefully to avoid rejections." },
];

const AGENCIES = [
  { tag: "DOB", title: "Department of Buildings", text: "Oversees construction, renovation and occupancy. Unpermitted work, expired documents and missed inspections can bring stop-work orders and violations that affect value and refinancing.", points: ["Violation response and complaint tracking", "Supporting documents and direct contact with DOB", "Expediting and permits"] },
  { tag: "HPD", title: "Housing Preservation & Development", text: "Enforces safe, livable conditions in multifamily housing and requires annual registration. Open violations can block refinancing and lead to court cases.", points: ["Tenant complaint handling", "Required inspections", "Proof of correction, registration and filings"] },
  { tag: "ECB / OATH", title: "Environmental Control Board", text: "Hears cases for over a dozen city agencies. Missing one hearing can mean default penalties, added fines or liens.", points: ["Case review and documents", "Representation at hearings", "Status tracking until it is resolved"] },
  { tag: "FDNY", title: "Fire Department", text: "Sprinklers, alarms and exits must meet current codes, with regular tests and certificates. Non-compliance can mean violation orders, closures and serious liability.", points: ["Compliance and official inspections", "Violation resolution", "Permits and Certificates of Fitness"] },
  { tag: "DOT", title: "Department of Transportation", text: "Controls streets and sidewalks. Dumpsters, scaffolds and curb repairs all need permits, and work without them can be stopped.", points: ["DOT permits", "Violation responses", "Inspection coordination"] },
  { tag: "DEP / DOH / DSNY", title: "Environment, health and sanitation", text: "Noise, waste and health issues can turn into heavy penalties, and one unresolved item can grow into several.", points: ["Investigation and response", "Help with urgent complaints", "Monitoring to avoid repeats"] },
];

export default function ServicesClient() {
  return (
    <Page>
      <PageHero eyebrow="Our services" title="One partner for compliance, safety and management." text="We handle New York City's rules, filings and inspections so you can run your property." img={`${IMG}/nyc-residential-street.avif`} />
      <Section eyebrow="What we do" title="Four services, one team."><PhotoCards items={SERVICES} cols={2} /></Section>
      <Section white eyebrow="City agencies" title="We deal with the departments for you." intro="We watch these agencies for violations, and we also handle your permits and inspections with them."><Cards items={AGENCIES} /></Section>
      <Section eyebrow="Why PBS" title="A single point of contact who knows the code.">
        <Points items={["30+ years of combined experience with New York City properties", "One contact for every service", "Licensed professionals who know DOB, FDNY and the other agencies' rules"]} />
      </Section>
      <Credentials />
      <Closing />
    </Page>
  );
}
