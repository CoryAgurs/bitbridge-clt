"use client";

import { useState } from "react";
import { AuditButton } from "@/components/AuditButton";
import {
  bookPath,
  clampInput,
  formatDollars,
  inputLimits,
  monthlyMissedRevenue,
  type MissedCallInputs,
} from "@/lib/booking";

const fields = [
  { key: "missed", label: "Calls you miss in a week", prefix: "", suffix: "calls" },
  { key: "rate", label: "Share that would have booked", prefix: "", suffix: "%" },
  { key: "value", label: "Average job", prefix: "$", suffix: "" },
] as const;

export function MissedCallCalculator() {
  // Kept as text so a field can be empty while someone is typing.
  const [text, setText] = useState({ missed: "3", rate: "25", value: "400" });

  const inputs: MissedCallInputs = {
    missed: clampInput("missed", Number(text.missed)),
    rate: clampInput("rate", Number(text.rate)),
    value: clampInput("value", Number(text.value)),
  };
  const monthly = monthlyMissedRevenue(inputs);
  const href = `${bookPath}?missed=${inputs.missed}&rate=${inputs.rate}&value=${inputs.value}`;

  return (
    <div className="rounded-2xl border border-line bg-cream p-5 sm:p-8">
      <h3 className="font-serif text-2xl font-semibold text-navy">
        What are missed calls costing you?
      </h3>
      <p className="mt-2 text-base leading-7 text-muted">
        These are example numbers. Change them to yours.
      </p>
      <div className="mt-6 space-y-4">
        {fields.map(({ key, label, prefix, suffix }) => (
          <div key={key} className="flex items-center justify-between gap-4">
            <label htmlFor={`calc-${key}`} className="text-base text-ink">
              {label}
            </label>
            <div className="flex h-12 w-36 shrink-0 items-center gap-1 rounded-md border border-muted/60 bg-white px-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-copper">
              {prefix ? <span className="text-muted">{prefix}</span> : null}
              <input
                id={`calc-${key}`}
                type="number"
                inputMode="numeric"
                min={inputLimits[key].min}
                max={inputLimits[key].max}
                value={text[key]}
                onChange={(event) =>
                  setText((current) => ({ ...current, [key]: event.target.value }))
                }
                onBlur={() =>
                  setText((current) => ({ ...current, [key]: String(inputs[key]) }))
                }
                className="w-full min-w-0 bg-transparent text-right text-base font-semibold text-navy tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              {suffix ? <span className="text-muted">{suffix}</span> : null}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-line pt-6" aria-live="polite">
        <p className="text-base text-muted">Work you may be losing</p>
        <p className="mt-1 font-serif text-4xl font-semibold tracking-tight text-navy tabular-nums sm:text-5xl">
          {formatDollars(monthly)}
          <span className="text-xl font-medium text-muted"> a month</span>
        </p>
      </div>
      <AuditButton href={href} className="mt-6 sm:w-full">
        Book a call about these numbers
      </AuditButton>
      <p className="mt-3 text-sm leading-6 text-muted">
        An estimate from your own inputs, not a promise of results.
      </p>
    </div>
  );
}
