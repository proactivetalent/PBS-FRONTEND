import { Page, PageHero, Section, Cards, Split, Boroughs, Closing, Credentials, IMG } from "@/components/site/kit";

export default function PropertyManagementClient() {
  return (
    <Page>
      <PageHero eyebrow="Property management" title="We manage properties. We solve problems." text="From a brownstone in Brooklyn to a high-rise in Manhattan, we protect your return and keep the building compliant." img={`${IMG}/property-management-lobby.avif`} />
      <Section eyebrow="What's included" title="Day to day, handled.">
        <Cards cols={2} items={[
          { title: "Full-service management", text: "Tenant screening, leases, rent collection and financial reporting. We keep your property occupied and well maintained." },
          { title: "Repairs and maintenance", text: "Licensed, insured contractors for emergency repairs and routine work, with clear pricing." },
          { title: "Proactive inspections", text: "Regular checks for structure, safety and code issues, with detailed reports you can act on.", href: "/inspection-services" },
          { title: "PBS Alert System", text: "We track violations, complaints and deadlines for your buildings across city agencies, so you know what needs attention first.", href: "/alert" },
        ]} />
      </Section>
      <Section white>
        <Split
          title="Your property, our priority."
          text={["Owning in New York takes a partner who sees problems coming. We look after your compliance, your violations and your tenants together, in one place.", "We don't just manage properties. We build lasting partnerships."]}
          img={`${IMG}/nyc-residential-street.avif`}
        />
      </Section>
      <Boroughs />
      <Credentials />
      <Closing title="Ready to reclaim your time?" text="Hand us the repair calls, the tenants and the red tape. Tell us about your building." />
    </Page>
  );
}
