import { Faq, IMG, Page, PageHero, Section } from "@/components/site/kit";
import ContactForm from "@/components/site/ContactForm";

const GROUPS = [
  ["About PBS", [
    ["What is Proactive Building Solutions?", "We're a New York consultancy and management firm that specializes in the city's building codes, zoning and permits. Our core services are local law compliance, expediting, owner representation and property management."],
    ["What makes PBS different from other expediters or property managers?", "We act as your advocates. Our team has over 30 years of combined, hands-on experience in construction, city agencies and compliance, and we look for problems before they happen."],
    ["Who do you work with?", "Any property owner or manager in NYC: private homes, co-ops, condos, high-rises, historic buildings, mixed-use properties, warehouses, new developments and commercial hubs."],
    ["What areas of NYC do you serve?", "All five boroughs: Manhattan, Brooklyn, Queens, The Bronx and Staten Island."],
  ]],
  ["Compliance inspections", [
    ["Which local laws does PBS help manage?", "We handle filing, inspections and follow-up work for:", ["Local Law 11 (FISP) facade inspections", "Local Law 126 parking structure and parapet inspections", "Local Law 152 gas piping inspections", "Elevator and boiler inspections", "Energy audits and retro-commissioning", "FDNY requirements for sprinklers, standpipes and alarms"]],
    ["What happens if my building fails an inspection?", "We check the building beforehand to catch problems early. If a violation is issued, we manage it through to resolution: contractors, repair permits and re-inspection."],
    ["How does PBS keep track of my deadlines?", "We track filing and inspection cycles for your property, and you can see them in the client portal."],
  ]],
  ["Alert System", [
    ["What is the PBS Alert System?", "It's the part of our member portal that brings city records for your buildings together, such as:", ["Upcoming compliance deadlines", "Inspection results", "Permit status", "New violations, complaints and hearings"]],
    ["Is my information secure in the portal?", "Access is controlled through your own sign-in, and connections to the portal are encrypted."],
  ]],
  ["Expediting", [
    ["What exactly does an expediter do?", "An expediter represents you with city agencies such as DOB, FDNY and DOT. We prepare, submit and track your applications and resolve objections."],
    ["Is it faster than filing myself?", "Usually. Most delays come from errors and missing documents, and we know what each agency looks for."],
    ["Which agencies can PBS file with?", "All the ones a building usually needs, including:", ["DOB: work permits, equipment use and amendments", "FDNY: fire suppression permits and place of assembly", "DOT: scaffolding and sidewalk permits", "LPC: historic properties", "DEP and DSNY: environmental sign-offs and permits", "ECB / OATH: hearings", "HPD: housing violations and registration"]],
    ["What do you need from me to get started?", "Basic project information, property details and architectural plans. We'll take it from there."],
  ]],
];

export default function FaqsPage() {
  return (
    <Page>
      <PageHero compact actions={false} eyebrow="FAQs" title="Questions, answered." text="If yours isn't here, ask us at the bottom of the page." img={`${IMG}/permit-plan-review.avif`} />
      <Section>
        <div className="flex flex-col gap-12">
          {GROUPS.map(([title, items]) => (
            <div key={title} className="grid gap-5 lg:grid-cols-[260px_1fr] lg:gap-10">
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              <Faq items={items} />
            </div>
          ))}
        </div>
      </Section>
      <Section white id="ask" title="Have another question? Write to us.">
        <div className="max-w-[48rem]"><ContactForm button="Send question" /></div>
      </Section>
    </Page>
  );
}
