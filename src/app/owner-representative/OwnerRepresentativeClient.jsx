import { Page, PageHero, Section, Cards, Steps, Split, Closing, Credentials, IMG } from "@/components/site/kit";

export default function OwnerRepresentativeClient() {
  return (
    <Page>
      <PageHero eyebrow="Owner representative" title="Someone on your side of the table." text="Focus on your vision. We'll handle the complexity." img={`${IMG}/owner-representative-site-walk.avif`} />
      <Section>
        <Split
          title="Why hire an owner representative?"
          text={["Owning property is rewarding, but it comes with changing regulations, contractors to oversee, relationships to manage and budgets to balance. In New York City, add tight deadlines and hidden risks.", "We act as your eyes, ears and voice, so the property doesn't take over your week."]}
          img={`${IMG}/permit-plan-review.avif`}
        />
      </Section>
      <Section white eyebrow="PBS simplifies it" title="Your challenges, and how we take them on.">
        <Cards items={[
          { title: "Missed deadlines and fines", text: "We track what's due and act on it before it becomes a penalty." },
          { title: "Endless contractor negotiations", text: "We negotiate with contractors and agencies on your behalf." },
          { title: "Returns lost to reactive repairs", text: "We plan maintenance ahead of time to protect your return." },
        ]} />
      </Section>
      <Section eyebrow="What we do" title="Your full-circle property partner." intro="We bridge the gap between ownership and execution, combining knowledge of agencies, compliance and the market to protect your assets.">
        <Cards items={[
          { title: "Compliance and risk", points: ["Code compliance oversight", "Permit filing and agency coordination", "Violations resolved before they escalate"] },
          { title: "Financial oversight", points: ["Contractor bids audited for overcharges", "Tax incentives identified", "Clear reporting on where money goes"] },
          { title: "Strategic advocacy", points: ["Representation with city departments and tenants", "Tenant disputes and lease negotiations", "Repairs, upgrades and capital projects coordinated"] },
        ]} />
      </Section>
      <Section white eyebrow="How we work" title="Three stages, start to finish.">
        <Steps items={[["Discovery and assessment", "We look at the property, its records and what you want from it."], ["Custom action plan", "You get priorities, costs and a timeline to approve."], ["Execution and reporting", "We carry it out and keep you posted at every stage."]]} />
      </Section>
      <Section eyebrow="Why PBS" title="We know every borough's quirks.">
        <Cards cols={4} items={[
          { title: "Local knowledge", text: "Deep familiarity with local laws and agencies in all five boroughs." },
          { title: "Licensed and insured", text: "Certified professionals who are accountable for the work." },
          { title: "Clear pricing", text: "Hourly, per project or on retainer." },
          { title: "Quick response", text: "Vetted contractors we can call right away." },
        ]} />
      </Section>
      <Credentials />
      <Closing title="Ready to reclaim your time?" text="Stop juggling spreadsheets, midnight repair calls and red tape. Tell us what's on your plate." />
    </Page>
  );
}
