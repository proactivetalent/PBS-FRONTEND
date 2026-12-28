import { Closing, IMG, Page, PageHero, Section } from "@/components/site/kit";

const LEADERS = [
  ["Amanda Rojas", "Construction Manager & Office Manager", "Leads complex NYC projects with a focus on code compliance and deadlines."],
  ["Ali Credendino", "Chief Operations Officer", "Oversees operations with a dedication to innovation and teamwork."],
  ["Glen Langer", "Structural Engineer", "Involved in more than 1,200 NYC filings, making sure buildings are structurally sound."],
  ["Abdallah Elcherbini", "Registered Architect", "Makes the most of every square inch and deals with the departments on your behalf."],
  ["Arthur Estupinian", "Licensed Master Plumber", "Backed by 90 years of collective experience and a legacy of quality workmanship."],
  ["James Powers", "MEP Engineer", "Known for traveling the world to study new building technologies."],
  ["Marcos Urra", "Licensed Master Electrician", "Brings Park Ave Electrical's master-level expertise to every project."],
];

const TEAMS = [
  ["Project managers", [["Bill", "Onsite Project Manager"], ["Lucian", "Assistant Site Supervisor"], ["Uzair", "Assistant Project Manager"], ["Mahnoor", "Assistant Project Manager"]]],
  ["Expediting and compliance", [["Azka", "Expeditor"], ["Haania", "Expeditor"], ["Faizan", "Expeditor"], ["Nida", "OATH Hearings & Violations, Compliance Associate"]]],
  ["Administration", [["Karlis", "Construction Controller"], ["Andrea", "Admin Assistant"], ["Amaranta", "Admin Assistant"], ["Ailla", "Construction Admin / Purchaser"]]],
  ["Accounting", [["Ifrah", "Senior Accountant"], ["Heiba", "Staff Accountant, AR Associate"], ["Laiba", "AP Assistant, Job Costing"], ["Jannat", "AP Assistant, Expense Tracker"]]],
  ["Marketing", [["Ans", "Creative Designer"], ["Ali", "Digital Marketer"], ["Hamza", "Website Developer"]]],
];

export default function OurTeamPage() {
  return (
    <Page>
      <PageHero eyebrow="Our team" title="The people behind the work." text="Builders, engineers, architects, expediters and support staff, all on one team." img={`${IMG}/owner-representative-site-walk.avif`} />
      <Section white>
        <div className="grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-14">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#3F6F38]">Message from our Executive Director</p>
            <h2 className="mt-3 text-[28px] font-semibold leading-tight">Jon Credendino</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4B5551]">Executive Director. Licensed General Contractor, Superintendent and Filing Representative, specialized in real estate development and problem solving.</p>
          </div>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[#33403B] sm:text-lg">
            <p>We guide NYC developers, owners and contractors through the city&apos;s construction and compliance rules, with a proactive team that has over 100 years of combined experience.</p>
            <p>Our job isn&apos;t just design and execution. It&apos;s keeping your project moving: tracking the city&apos;s databases, auditing before inspections to avoid surprises, estimating soft costs accurately and representing you through the life of the project. We work alongside trusted engineers, architects and legal advisors.</p>
            <p>Whether you&apos;re breaking ground or finalizing a sign-off, we bring clarity, accountability and peace of mind at every stage.</p>
          </div>
        </div>
      </Section>
      <Section eyebrow="Leadership" title="Licensed, experienced and hands-on.">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LEADERS.map(([name, role, bio]) => (
            <li key={name} className="rounded-2xl border border-[#E2E7E5] bg-white p-6">
              <h3 className="text-xl font-semibold">{name}</h3>
              <p className="mt-1 text-[15px] font-medium text-[#3F6F38]">{role}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4B5551]">{bio}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section white eyebrow="Our departments" title="Who you'll be talking to.">
        <div className="flex flex-col divide-y divide-[#E2E7E5]">
          {TEAMS.map(([team, people]) => (
            <div key={team} className="grid gap-4 py-7 first:pt-0 last:pb-0 lg:grid-cols-[260px_1fr]">
              <h3 className="text-lg font-semibold">{team}</h3>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {people.map(([name, role]) => (
                  <li key={name}><p className="font-semibold">{name}</p><p className="text-[15px] text-[#4B5551]">{role}</p></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Closing title="Put this team on your building." />
    </Page>
  );
}
