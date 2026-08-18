export const site = {
  name: "7G Partners",
  tagline: "Partners in growth, generation after generation",
  description:
    "7G Partners is an advisory and investment partnership helping founders and family businesses build durable, profitable companies.",
  email: "hello@7gpartners.com",
  phone: "+90 212 000 00 00",
  address: "Levent, Istanbul, Türkiye",
  nav: [
    { label: "Services", href: "#services" },
    { label: "Approach", href: "#approach" },
    { label: "Sectors", href: "#sectors" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Advisory · Investment · Operations",
    title: "We build businesses that outlast their founders.",
    body:
      "7G Partners works alongside founders and family-owned groups to sharpen strategy, professionalise operations and unlock capital — with partners in the room, not just on the deck.",
    primaryCta: { label: "Start a conversation", href: "#contact" },
    secondaryCta: { label: "See what we do", href: "#services" },
  },
  stats: [
    { value: "7", label: "Generations of thinking in every decision" },
    { value: "$250M+", label: "Transaction value advised" },
    { value: "40+", label: "Engagements delivered" },
    { value: "12", label: "Sectors covered" },
  ],
  services: [
    {
      title: "Strategy & Growth",
      body:
        "Market entry, portfolio strategy and growth roadmaps built on unit economics rather than optimism.",
    },
    {
      title: "Corporate Finance",
      body:
        "Fundraising, M&A, valuation and debt structuring — from teaser to closing, run by the same team throughout.",
    },
    {
      title: "Operational Excellence",
      body:
        "Cost, pricing and process redesign that shows up in the P&L within a quarter, not a fiscal year.",
    },
    {
      title: "Family Business Advisory",
      body:
        "Governance, succession planning and next-generation onboarding for family-owned groups.",
    },
    {
      title: "Digital & Data",
      body:
        "ERP, reporting and automation programmes that give leadership one version of the truth.",
    },
    {
      title: "Interim Leadership",
      body:
        "Experienced operators embedded as interim CFO, COO or transformation lead while you hire permanently.",
    },
  ],
  approach: [
    {
      step: "01",
      title: "Diagnose",
      body:
        "Two weeks inside the business: numbers, customers and the people who actually run it.",
    },
    {
      step: "02",
      title: "Decide",
      body:
        "A short list of moves ranked by cash impact and feasibility. No 200-page decks.",
    },
    {
      step: "03",
      title: "Deliver",
      body:
        "We stay through execution and are measured on results the business can see.",
    },
  ],
  sectors: [
    "Manufacturing",
    "Retail & FMCG",
    "Logistics",
    "Real Estate",
    "Energy",
    "Healthcare",
    "Technology",
    "Financial Services",
  ],
  about: {
    title: "A partnership, not a pyramid",
    body: [
      "7G Partners was founded on a simple idea: the person who sells the work should be the person who does it. Every engagement is led by a partner who stays on the ground from first meeting to final result.",
      "We work with a deliberately small number of clients at a time — founders, family groups and management teams who want a counterpart that is candid, commercially fluent and accountable for outcomes.",
    ],
    highlights: [
      "Partner-led delivery on every engagement",
      "Fees tied to milestones and measurable impact",
      "Long-term relationships over transaction volume",
    ],
  },
  contact: {
    title: "Tell us what you're working on",
    body:
      "Send a short note about your business and the decision in front of you. We reply to every serious enquiry within two business days.",
  },
} as const;
