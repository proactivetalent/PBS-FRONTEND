import { Mail, MapPin, Phone } from "lucide-react";
import { Boroughs, IMG, Page, PageHero, PHONE, PHONE_HREF, Section } from "@/components/site/kit";
import ContactForm from "@/components/site/ContactForm";

const MAPS = "https://www.google.com/maps/search/?api=1&query=22+E+41st+Street+New+York+NY+10017";
const link = "font-semibold text-[#2F5A29] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F6F38]";

export default function ContactsPage() {
  return (
    <Page>
      <PageHero compact actions={false} eyebrow="Contact us" title="Tell us about your building." text="Send a message, call, or come by the office. We'll come back with the next step." img={`${IMG}/property-management-lobby.avif`} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
          <div>
            <h2 className="mb-5 text-[28px] font-semibold tracking-tight">Send us a message</h2>
            <ContactForm />
          </div>
          <div>
            <h2 className="mb-5 text-[28px] font-semibold tracking-tight">Reach us directly</h2>
            <ul className="flex flex-col divide-y divide-[#E2E7E5] rounded-2xl border border-[#E2E7E5] bg-white px-6 text-base">
              <li className="flex gap-4 py-5"><Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#3F6F38]" /><div><a href={PHONE_HREF} className={`text-lg ${link}`}>{PHONE}</a><p className="mt-1 text-[15px] text-[#4B5551]">Monday to Friday, 8 AM to 6 PM</p></div></li>
              <li className="flex gap-4 py-5"><Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#3F6F38]" /><a href="mailto:info@pbs.nyc" className={`text-lg ${link}`}>info@pbs.nyc</a></li>
              <li className="flex gap-4 py-5"><MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#3F6F38]" /><div><p>22 E 41st Street, Third Floor<br />New York, NY 10017</p><a href={MAPS} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block text-[15px] ${link}`}>Get directions</a></div></li>
            </ul>
          </div>
        </div>
      </Section>
      <Boroughs />
    </Page>
  );
}
