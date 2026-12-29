import { Page, PageHero, Section, Cards, PhotoCards, Closing, Credentials, IMG } from "@/components/site/kit";

const TYPES = [
  { href: "/law/local-law", img: `${IMG}/facade-inspection.avif`, tag: "Local Law 11 / FISP", title: "Facade inspection", text: "Exterior walls and attachments on buildings taller than six stories, every five years." },
  { href: "/law/local-law-parking", img: `${IMG}/parking-garage-inspection.avif`, tag: "Local Law 126", title: "Parking structures", text: "Columns, slabs and waterproofing checked by a qualified engineer." },
  { href: "/law/local-law-parapet", img: `${IMG}/parapet-inspection.avif`, tag: "Local Law 126", title: "Parapets", text: "A yearly observation for buildings with parapets facing a street or sidewalk." },
  { href: "/law/local-law-152", img: `${IMG}/gas-piping-inspection.avif`, tag: "Local Law 152", title: "Gas piping", text: "Gas lines inspected every four years by a Licensed Master Plumber." },
  { href: "/inspection-services/boiler-inspection", img: `${IMG}/boiler-inspection.avif`, tag: "Every year", title: "Boilers", text: "Annual inspections and filings for low and high-pressure boilers." },
  { href: "/inspection-services/elevator-inspection", img: `${IMG}/elevator-inspection.avif`, tag: "Every year", title: "Elevators", text: "Periodic inspections plus Category 1 and Category 5 tests." },
  { href: "/inspection-services/sh-inspection", img: `${IMG}/sprinkler-hydrostatic-test.avif`, tag: "Every five years", title: "Sprinkler hydrostatic test", text: "A pressure test of the fire department connection for FDNY." },
];

export default function InspectionServicesClient() {
  return (
    <Page>
      <PageHero eyebrow="Inspection services" title="Turn building codes from foe to friend." text="We turn New York's maze of laws into clear steps, so your property stays safe and compliant." img={`${IMG}/facade-inspection.avif`} />
      <Section eyebrow="Inspections" title="Find the inspection your building needs."><PhotoCards items={TYPES} /></Section>
      <Section white eyebrow="Why it matters" title="A small oversight can become a big problem." intro="Regular inspections protect lives, meet the law and preserve long-term value.">
        <Cards items={[
          { title: "We find hidden risks", text: "Cracks in facades, gas leaks, crumbling parapets and elevator defects, before they hurt someone." },
          { title: "We translate the rulebook", text: "Plain English instead of legalese, with your deadlines spelled out." },
          { title: "We handle the submission", text: "DOB and FDNY paperwork prepared and filed for you, and repairs arranged if something fails." },
        ]} />
      </Section>
      <Credentials />
      <Closing title="Not sure what's due?" text="Send us your address and we'll tell you which inspections apply." />
    </Page>
  );
}
