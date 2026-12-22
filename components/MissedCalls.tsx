import { AuditButton } from "@/components/AuditButton";
import { PhoneIcon } from "@/components/CallLink";
import { Container } from "@/components/Container";
import { MissedCallCalculator } from "@/components/MissedCallCalculator";
import { missedLeadBookPath } from "@/lib/booking";
import { pricing } from "@/lib/facts";
import { site } from "@/lib/site";

export function MissedCalls() {
  const { missedLeadAudit, demoPhone } = site;

  return (
    <section id="missed-calls" className="scroll-mt-20 bg-paper py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <MissedCallCalculator />
        <div className="flex flex-col justify-center gap-10">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              Find out what a new customer hears when you can&apos;t pick up
            </h2>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
              The Missed-Lead Audit is for home-service shops: HVAC, plumbing,
              roofing, garage doors. We contact your business the way a customer
              would, then show you what happened.
            </p>
            <ul className="mt-5 space-y-2 text-base leading-7 text-ink">
              {missedLeadAudit.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6">
              <AuditButton href={missedLeadBookPath}>
                Get the free audit
              </AuditButton>
              <p className="text-base text-muted">
                <span className="font-serif text-2xl font-semibold text-navy">
                  {missedLeadAudit.price}
                </span>{" "}
                for home-service shops
              </p>
            </div>
          </div>
          <div className="border-t border-line pt-8">
            <h3 className="font-serif text-2xl font-semibold text-navy">
              Hear our AI receptionist
            </h3>
            <p className="mt-2 text-base leading-7 text-muted">
              Call it like a customer would. This is the assistant that answers
              when Cory can&apos;t. It takes messages and books appointments.
            </p>
            <p className="mt-3 text-base leading-7 text-muted">
              <span className="font-semibold text-navy">
                {pricing.receptionistSetup} one-time setup
              </span>{" "}
              to put one on your line, then coverage at{" "}
              {pricing.coverage}.
            </p>
            <a
              href={`tel:${demoPhone.tel}`}
              className="mt-3 inline-flex min-h-12 items-center gap-2 text-lg font-semibold text-navy hover:text-copper"
            >
              <PhoneIcon className="h-5 w-5 text-copper" />
              {demoPhone.display}
            </a>
            <p className="text-sm leading-6 text-muted">
              You&apos;ll be talking to AI. Calls may be recorded.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
