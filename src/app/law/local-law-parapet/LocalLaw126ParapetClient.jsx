import { Page, PageHero, Points, Section, Cards, Steps, Source, Closing, Credentials, IMG } from "@/components/site/kit";

export default function LocalLaw126ParapetClient() {
  return (
    <Page>
      <PageHero eyebrow="Local Law 126 · Parapets" title="The wall nobody notices, until it falls." text="Buildings with a parapet facing a street or sidewalk need it checked every year, whatever their height." img={`${IMG}/parapet-inspection.avif`} />
      <Section eyebrow="The rules" title="What you need to have on file.">
        <Cards cols={4} items={[
          { title: "Every year", text: "The observation must be done by December 31 each year. The rule began January 1, 2024." },
          { title: "Close up", text: "The whole parapet is checked at close range, for example from the roof or a fire escape." },
          { title: "Keep it six years", text: "Reports aren't filed with DOB. Keep them at least six years and show them if asked." },
          { title: "Act on hazards", text: "If a parapet is unsafe, the public must be protected right away and repairs made." },
        ]} />
        <Source href="https://www.nyc.gov/site/buildings/safety/parapets.page">NYC Department of Buildings, Parapets</Source>
      </Section>
      <Section white eyebrow="Who needs it" title="Does this apply to your building?">
        <Cards cols={2} items={[
          { title: "Yes, if", points: ["Your parapet faces a public street, sidewalk or other public way", "The exterior wall can be reached by the public"] },
          { title: "Exempt", points: ["Detached one and two-family homes", "Buildings with a fence or barrier that keeps people away from the wall"] },
        ]} />
      </Section>
      <Section eyebrow="Our process" title="From first call to filed away.">
        <Steps items={[["Consultation", "We talk through your building and set a date."], ["On-site observation", "We check stability, materials, and anything attached such as railings, telecom gear and cornices."], ["Report", "You get dated photos, findings and next steps, ready to keep on file."], ["Repairs", "If needed, trusted partners make repairs and we check again."], ["Reminders", "We help you stay ahead of next year's observation."]]} />
      </Section>
      <Section white eyebrow="Why PBS" title="Why it's worth doing properly." intro="Parapets take constant stress from wind, rain and freezing weather. When one fails, bricks land on the sidewalk.">
        <Points items={["Loose bricks, leaning walls and spalling caught early", "Clear classification of safe, unsafe or needs maintenance", "Safety netting and fencing arranged if there's a hazard", "Licensed engineers and architects on the team"]} />
      </Section>
      <Credentials />
      <Closing title="Avoid the year-end rush." text="Book this year's parapet observation before December." />
    </Page>
  );
}
