import { site } from "@/lib/site";

// Bookings go to this Cal.com event. The lead enters their phone number and Cory calls them.
export const calLink = "cory-q0fpq9/ai-audit";
export const calUrl = `https://cal.com/${calLink}`;
export const bookPath = "/book";
export const missedLeadBookPath = `${bookPath}?topic=missed-lead-audit`;

const WEEKS_PER_MONTH = 52 / 12;

export type MissedCallInputs = {
  missed: number; // missed calls per week
  rate: number; // percent of those callers who would have booked
  value: number; // average job, in dollars
};

export const inputLimits = {
  missed: { min: 0, max: 500 },
  rate: { min: 0, max: 100 },
  value: { min: 0, max: 100000 },
} as const;

export function clampInput(key: keyof MissedCallInputs, value: number) {
  const { min, max } = inputLimits[key];
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;
}

export function monthlyMissedRevenue({ missed, rate, value }: MissedCallInputs) {
  return Math.round(missed * WEEKS_PER_MONTH * (rate / 100) * value);
}

export function formatDollars(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

// Turns the /book query string into a note Cory sees on the booking. Only known keys and clamped
// numbers are used, so a crafted link can't put arbitrary text in the form.
export function notesFromSearch(search: string) {
  const params = new URLSearchParams(search);
  const lines: string[] = [];

  if (params.get("topic") === "missed-lead-audit") {
    lines.push(`Interested in the ${site.missedLeadAudit.price} Missed-Lead Audit.`);
  }

  if (["missed", "rate", "value"].every((key) => params.get(key))) {
    const inputs = {
      missed: clampInput("missed", Number(params.get("missed"))),
      rate: clampInput("rate", Number(params.get("rate"))),
      value: clampInput("value", Number(params.get("value"))),
    };
    lines.push(
      `My estimate: ${inputs.missed} missed calls a week, ${inputs.rate}% would have booked, ${formatDollars(inputs.value)} average job. About ${formatDollars(monthlyMissedRevenue(inputs))} a month.`,
    );
  }

  return lines.join("\n");
}
