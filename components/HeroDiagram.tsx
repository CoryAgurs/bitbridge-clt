const steps = [
  { time: "7:42 PM", title: "Customer calls. You're off the clock.", tone: "missed" },
  { time: "7:42 PM", title: "AI answers and asks what they need", detail: "“Water heater is leaking.”" },
  { time: "7:44 PM", title: "Appointment goes on your calendar", detail: "Tomorrow, 9:00 AM" },
  { time: "7:45 PM", title: "You get the name, number, and details" },
];

export function HeroDiagram() {
  return (
    <figure className="w-full rounded-2xl border border-white/10 bg-navy-soft/60 p-5 sm:p-7">
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="font-serif text-xl font-semibold text-paper">
          A missed call, handled
        </span>
        <span className="text-sm text-paper/70">Example</span>
      </figcaption>
      <ol className="mt-5">
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
            {index < steps.length - 1 ? (
              <span className="absolute left-[5px] top-4 h-full w-px bg-white/20" aria-hidden="true" />
            ) : null}
            <span
              className={`relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full ${step.tone === "missed" ? "border-2 border-paper/60 bg-navy" : "bg-copper"}`}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="text-base font-medium leading-6 text-paper">{step.title}</p>
              {step.detail ? (
                <p className="mt-0.5 text-sm leading-6 text-paper/75">{step.detail}</p>
              ) : null}
            </div>
            <span className="shrink-0 text-sm leading-6 text-paper/70 tabular-nums">{step.time}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
