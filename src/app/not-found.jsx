import Link from "next/link";
import { ghostBtn, Page, primaryBtn, wrap } from "@/components/site/kit";

export const metadata = { title: "Page not found | PBS NYC" };

export default function NotFound() {
  return (
    <Page>
      <section className="bg-[#1B2120] text-white">
        <div className={`${wrap} flex flex-col items-start gap-5 py-20 lg:py-32`}>
          <p className="text-lg font-semibold text-[#8AD5B7]">404</p>
          <h1 className="text-[34px] font-semibold leading-tight tracking-tight sm:text-[48px]">We can&apos;t find that page.</h1>
          <p className="max-w-[34rem] text-lg leading-relaxed text-[#D3DCD9]">It may have moved. Try one of these instead, or call us at 212-271-6837.</p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/" className={primaryBtn}>Go to the homepage</Link>
            <Link href="/services" className={ghostBtn}>See our services</Link>
            <Link href="/contacts" className={ghostBtn}>Contact us</Link>
          </div>
        </div>
      </section>
    </Page>
  );
}
