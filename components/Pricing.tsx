import { AuditButton } from "@/components/AuditButton";
import { Container } from "@/components/Container";
import { bookPath } from "@/lib/booking";
import { pricing } from "@/lib/facts";

const options = [
  {
    name: "Audit",
    price: "Free",
    body: "20 minutes by phone. You keep the findings either way. Home-service shops can also ask for the free Missed-Lead Audit.",
    href: bookPath,
    action: "Book a free audit",
  },
  {
    name: "AI receptionist setup",
    price: pricing.receptionistSetup,
    body: "One-time price. We set up the AI that answers your missed and after-hours calls, takes messages, and books appointments. Monthly coverage is separate.",
    href: bookPath,
    action: "Talk about setup",
  },
  {
    name: "Secure agent coverage",
    price: pricing.coverage,
    body: `We run and support the system after setup. One additional hire typically costs ${pricing.hire}.`,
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
