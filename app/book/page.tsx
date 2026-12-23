import type { Metadata } from "next";
import Image from "next/image";
import { BookingCalendar } from "@/components/BookingCalendar";
import { CallLink } from "@/components/CallLink";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { bookPath } from "@/lib/booking";
import { site } from "@/lib/site";

const title = "Book a Free 20-Minute Workflow Audit";
const description = `Pick a time and ${site.founder.name} calls you. 20 minutes on where your team loses time to missed calls, quote follow-up, and scheduling.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: bookPath },
  openGraph: { title, description, url: bookPath },
  twitter: { card: "summary_large_image", title, description },
};

const steps = [
  "Pick a time and leave your number. Cory calls you.",
  "We walk through where calls, quotes, and scheduling slip.",
  "You keep the findings, whether or not you hire us.",
];

export default function BookPage() {
  const { founder } = site;

  return (
    <>
      <Header />
      <main id="main" className="bg-paper py-10 sm:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
            <div>
              <h1 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
                Book your free workflow audit
              </h1>
              <div className="mt-6 flex items-center gap-4">
                <Image
                  src={founder.photo}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <p className="text-base leading-6 text-muted">
                  <span className="font-semibold text-navy">
                    20 minutes by phone with {founder.name}
                  </span>
                  <br />
                  {founder.role}, {founder.experience},{" "}
                  {founder.certification.name} certified
                </p>
              </div>
            </div>
            <ol className="space-y-3">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-base leading-7 text-ink">
                  <span className="w-4 shrink-0 font-serif font-semibold text-copper">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-10">
            <BookingCalendar />
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-x-6 border-t border-line pt-6 text-base text-muted sm:flex-row">
            <span>Rather talk now?</span>
            <CallLink />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
