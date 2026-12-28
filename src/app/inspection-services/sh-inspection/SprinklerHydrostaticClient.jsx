import { Page, PageHero, Points, Section, Cards, Steps, Table, Closing, Credentials, IMG } from "@/components/site/kit";

export default function SprinklerHydrostaticClient() {
  return (
    <Page>
      <PageHero eyebrow="Sprinkler hydrostatic test" title="Will your sprinkler connection hold when FDNY needs it?" text="We handle the five-year hydrostatic test of your fire department connection, from pre-check to FDNY sign-off." img={`${IMG}/sprinkler-hydrostatic-test.avif`} />
      <Section eyebrow="The test" title="What is the five-year hydrostatic test?" intro="The fire department connection (FDC) is where firefighters pump water into your building's sprinklers and standpipes. Rust, leaks and weak fittings can make it fail. The test puts it under pressure to show it's ready, and NYC's Fire Code calls for it at least once every five years.">
        <Points items={["Avoid FDNY violations and fines", "Prevent a failure during a fire", "Protect lives, property and business"]} />
      </Section>
      <Section white eyebrow="Our process" title="We deal with FDNY for you." intro="Once you get a violation or deadline notice, call us. A licensed contractor requests the appointment on your behalf.">
        <Steps items={[["Pre-test inspection", "We find leaks, rust and weak joints before FDNY arrives."], ["FDNY appointment", "We submit the request and get your test scheduled."], ["Test and sign-off", "The test is done with an FDNY representative present."]]} />
      </Section>
      <Section eyebrow="Sprinkler inspections" title="What we inspect at each phase.">
        <Table caption="Sprinkler inspection phases" head={["Phase", "What we check"]} rows={[
          ["Underground piping", "Bedding, pitch, materials, protection and flushing"],
          ["Roughing", "Piping, valves, components, size, location, materials and hangers"],
          ["Testing", "Hydrostatic, flow, alarm, dry pipe valve and booster pump"],
          ["Finishes", "Painting, escutcheons, signs, labels, valve chains and central station monitoring"],
          ["Final", "Sign-off"],
        ]} />
        <div className="mt-5"><Cards cols={2} items={[
          { title: "Contractor self-certification", text: "We submit notices and results through DOB NOW with complete, audit-ready records. DOB audits self-certified work at random." },
          { title: "Repairs", text: "If something fails, our network of vetted contractors can fix it." },
        ]} /></div>
      </Section>
      <Section white eyebrow="Know your connection" title="What the cap colors mean.">
        <Table caption="Fire department connection cap colors" head={["Cap color", "System", "Test focus"]} rows={[["Green", "Sprinklers only", "Pipe integrity and joint seals"], ["Red", "Standpipes only", "Valve pressure and corrosion"], ["Yellow", "Combined sprinkler and standpipe", "Full system"]]} />
      </Section>
      <Credentials />
      <Closing title="When was your last test?" text="If you're not sure, send us the address and we'll help you find out." />
    </Page>
  );
}
