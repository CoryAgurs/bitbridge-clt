import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

const title = "Privacy";
const description = `What ${site.name} collects when you book a call or phone us, and which services handle it.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description, url: "/privacy" },
};

const sections = [
  {
    title: "When you book a call",
    body: "The booking form asks for your name, email, phone number, and any notes you add. Cal.com runs the calendar and stores the booking. We use your details to hold the appointment, call you, and follow up about it.",
  },
  {
    title: "When you phone us",
    body: "Some calls, including every call to the AI receptionist demo line, are answered by an AI assistant. It tells you so at the start. Those calls may be recorded and transcribed so we can call you back. Twilio carries the call and ElevenLabs runs the assistant.",
  },
  {
    title: "When you use the missed-call calculator",
    body: "The math runs in your browser. Your numbers reach us only if you choose to book from the calculator, which adds them to your booking notes. You can edit those notes before you confirm.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main" className="bg-paper py-14 sm:py-20">
        <Container className="max-w-3xl">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
            Privacy
          </h1>
          <p className="mt-4 text-base leading-7 text-muted">
            {site.name} is a trade name of {site.legalName}. Last updated
            December 22, 2026.
          </p>
          {sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="font-serif text-2xl font-semibold text-navy">
                {section.title}
              </h2>
              <p className="mt-2 text-base leading-7 text-ink">{section.body}</p>
            </section>
          ))}
          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-navy">
              Questions or removal
            </h2>
            <p className="mt-2 text-base leading-7 text-ink">
              Email{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-navy underline underline-offset-4 hover:text-copper"
              >
                {site.email}
              </a>{" "}
              to ask what we have or to have it removed.
            </p>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
