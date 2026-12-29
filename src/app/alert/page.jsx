import { Cards, Closing, Credentials, ghostBtn, IMG, LOGIN, Page, PageHero, Points, primaryBtn, Section, SIGN_UP, Split, Steps } from "@/components/site/kit";

const SHOTS = "/PBS%20Assets/alert-system";

export default function AlertPage() {
  return (
    <Page>
      <PageHero actions={false} eyebrow="PBS Alert System" title="Every city record for your buildings, in one place." text="We watch 45+ NYC agency datasets for violations, complaints, permits and hearings on your properties." img={`${IMG}/nyc-residential-street.avif`}>
        <a href={SIGN_UP} className={primaryBtn}>Start your free trial</a>
        <a href="https://youtu.be/64vrJHaB4no" target="_blank" rel="noopener noreferrer" className={ghostBtn}>Watch the setup video</a>
        <a href={LOGIN} className={ghostBtn}>Member sign in</a>
      </PageHero>
      <Section eyebrow="What we track" title="The things that cost you when you miss them.">
        <Cards cols={4} items={[
          { title: "Violations", text: "New DOB, HPD, ECB and FDNY violations on your buildings." },
          { title: "Hearings", text: "Upcoming hearing dates and penalties imposed." },
          { title: "Inspections", text: "Facade, parking, parapet, gas, boiler, elevator and sprinkler deadlines." },
          { title: "Permits", text: "Job filings and permits coming up for renewal." },
        ]} />
      </Section>
      <Section white>
        <Split title="A profile for every building." text="Each property gets its own page with city records and the details you add yourself." points={["Violations, complaints, permits and inspections together", "Zoning and property details", "Hearings and penalties at a glance", "Your documents and photos"]} img={`${SHOTS}/pbs-alert-dashboard-preview.avif`} alt="PBS portal dashboard showing building records" />
      </Section>
      <Section>
        <Split reverse title="Your own inspections, too." text="Create custom inspections for fire safety, elevators, plumbing or your internal checks, and keep the dates next to the city's deadlines." points={["As many inspection types as you need", "Dates and notes per building", "Support tickets to our team when you need help"]} img={`${SHOTS}/custom-property-inspections-dashboard.avif`} alt="Custom inspections in the PBS portal" />
      </Section>
      <Section white eyebrow="How it works" title="Up and running in minutes.">
        <Steps items={[["Sign up and confirm", "Fill in a short form and confirm your email."], ["Add your buildings", "Search by address or BIN. Our team can help with larger portfolios."], ["Act with PBS", "When something needs attention, our specialists can file, inspect or represent you."]]} />
      </Section>
      <Section id="pricing" eyebrow="Pricing" title="Free for three months, then $9 per building.">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-2xl border border-[#E2E7E5] bg-white p-7">
            <h3 className="text-xl font-semibold">First three months</h3>
            <p><span className="text-[44px] font-semibold tracking-tight">$0</span> <span className="text-[#4B5551]">/ month</span></p>
            <Points items={["Monitoring for violations, deadlines and permits", "Access to the member portal"]} />
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border-2 border-[#3F6F38] bg-white p-7">
            <h3 className="text-xl font-semibold">After your trial</h3>
            <p><span className="text-[44px] font-semibold tracking-tight">$9</span> <span className="text-[#4B5551]">/ building / month</span></p>
            <Points items={["Everything in the trial", "Items ranked by urgency", "Violation and inspection history"]} />
          </div>
        </div>
        <a href={SIGN_UP} className={`${primaryBtn} mt-7`}>Start your free trial</a>
      </Section>
      <Credentials />
      <Closing title="Want a hand setting it up?" text="Send us your addresses and we'll help you add them." />
    </Page>
  );
}
