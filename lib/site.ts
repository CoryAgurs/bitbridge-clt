function normalizeSiteUrl(value: string) {
  const url = new URL(value.includes("://") ? value : `https://${value}`);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Invalid site URL protocol");
  }
  return url.origin;
}

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    try {
      return normalizeSiteUrl(explicit);
    } catch {
      // Fall through to known defaults.
    }
  }

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }

  return "https://www.bitbridgeclt.com";
}

export const siteUrl = resolveSiteUrl();

export const site = {
  name: "BitBridge CLT",
  legalName: "BBC LLC",
  tagline: "AI systems integration for Charlotte businesses",
  city: "Charlotte, NC",
  email: "cory@bitbridgeclt.com",
  // Business line. Leave display empty to hide it everywhere.
  // e.g. { display: "(704) 555-0123", tel: "+17045550123" }
  phone: { display: "(980) 277-1970", tel: "+19802771970" },
  // Rings the AI receptionist directly (Twilio number behind the phone agent).
  demoPhone: { display: "(980) 575-1212", tel: "+19805751212" },
  missedLeadAudit: {
    price: "Free",
    includes: [
      "An after-hours test call to your business line",
      "A test inquiry through your website form, timed until you reply",
      "A one-page report with the results and what to fix",
    ],
  },
  instagram: {
    handle: "@bit.bridge",
    url: "https://www.instagram.com/bit.bridge/",
  },
  googleBusinessProfile: "https://share.google/bPfbsQD6VEJLVmUUm",
  founder: {
    name: "Cory Agurs",
    role: "Founder",
    experience: "25+ years in call center leadership",
    photo: "/cory-agurs.jpg",
    certification: { name: "CompTIA Security+", year: 2021 },
    book: {
      title: "My Journey with AI",
      year: 2023,
      url: "https://www.amazon.com/dp/B0CP9B8WVZ",
    },
    profiles: [
      {
        label: "LinkedIn",
        handle: "cory-agurs-corycodes",
        url: "https://www.linkedin.com/in/cory-agurs-corycodes",
      },
      {
        label: "GitHub",
        handle: "CoryAgurs",
        url: "https://github.com/CoryAgurs",
      },
      { label: "X", handle: "@CoryCodes", url: "https://x.com/CoryCodes" },
      {
        label: "Hugging Face",
        handle: "CoryCodes",
        url: "https://huggingface.co/CoryCodes",
      },
    ],
    sideProject: {
      label: "Cory Prints",
      description: "aerial photo & video",
      url: "https://coryagurs.github.io/cory-prints/",
    },
  },
  year: 2026,
  title: "BitBridge CLT | AI Systems Integration for Charlotte Businesses",
  // Plain-language summary for structured data and llms.txt. Only state facts the page states.
  summary:
    "BitBridge CLT integrates secure AI automation into the tools Charlotte-area small businesses already use: missed-call capture, quote follow-up, scheduling, data entry, and free workflow audits.",
  // Meta, Open Graph, and Twitter description. Keep it within 130–155 characters.
  description:
    "BitBridge CLT builds secure AI automation for Charlotte small businesses: quote follow-up, scheduling, data entry. Free 20-min audit: (980) 277-1970.",
} as const;

export const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#security", label: "Security" },
  { href: "/#faq", label: "FAQ" },
] as const;
