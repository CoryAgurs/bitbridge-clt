import { AuditButton } from "@/components/AuditButton";
import { Container } from "@/components/Container";
import { bookPath, missedLeadBookPath } from "@/lib/booking";
import { pricing } from "@/lib/facts";
import { site } from "@/lib/site";

const options = [
  {
    name: "Workflow audit",
    price: "Free",
    body: "20 minutes by phone. We map where your team loses time and you keep the findings either way.",
    href: bookPath,
    action: "Book a free audit",
  },
  {
    name: "Missed-Lead Audit",
    price: site.missedLeadAudit.price,
    body: "We test how your shop handles a new customer after hours and send you a one-page report.",
    href: missedLeadBookPath,
    action: "Ask about the audit",
  },
  {
    name: "Secure agent coverage",
    price: pricing.coverage,
    body: `We build, run, and support the system. One additional hire typically costs ${pricing.hire}.`,
    href: bookPath,
    action: "Talk it through",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 bg-paper py-16 sm:py-20">
      <Container>
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Simple, transparent pricing
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
          Start with the free audit. If there&apos;s something worth building,
          you get a flat quote before any work begins. No hourly billing.
        </p>
        <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {options.map((option) => (
            <li
              key={option.name}
              className="flex flex-col items-start border-t-2 border-navy pt-5"
            >
              <h3 className="text-base font-semibold text-navy">{option.name}</h3>
              <p className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy">
                {option.price}
              </p>
              <p className="mt-3 mb-4 text-base leading-7 text-muted">{option.body}</p>
              <a
                href={option.href}
                className="mt-auto inline-flex min-h-11 items-center font-semibold text-navy underline decoration-copper decoration-2 underline-offset-4 hover:text-copper"
              >
                {option.action}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-stretch gap-4 rounded-xl border border-line bg-cream p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="max-w-xl text-base leading-7 text-ink">
            We&apos;re onboarding our first Charlotte clients. Early partners
            get founder-level pricing.
          </p>
          <AuditButton className="shrink-0">Book a free audit</AuditButton>
        </div>
      </Container>
    </section>
  );
}
