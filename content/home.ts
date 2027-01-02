/**
 * Homepage copy and pricing data. Safe to import from client components
 * (the savings calculator reads the pricing numbers).
 *
 * Competitor prices are public list prices, monthly billing, checked Dec 2026.
 * Re-check them before each launch; vendors change pricing often.
 */

/** Amazon SES outbound price, USD per 1,000 emails. */
export const SES_PER_THOUSAND = 0.1;

export const plans = [
  {
    code: "free",
    name: "Free",
    price: 0,
    blurb: "Kick the tyres with a real SMTP server.",
    contactLimit: 2_000,
    sendLimit: 5_000,
    points: [
      "2,000 contacts",
      "5,000 emails / month",
      "100 MB storage",
      "2 SMTP servers",
      "1 concurrent campaign",
      "25 templates",
      "30 days report retention",
      "Scheduled campaigns",
    ],
  },
  {
    code: "pro",
    name: "Pro",
    price: 10,
    blurb: "For newsletters and growing lists.",
    contactLimit: 100_000,
    sendLimit: Infinity,
    featured: true,
    points: [
      "100,000 contacts",
      "Unlimited emails",
      "500 MB storage",
      "10 SMTP servers",
      "3 concurrent campaigns",
      "50 templates",
      "30 days report retention",
      "Scheduled campaigns",
    ],
  },
  {
    code: "pro_max",
    name: "Pro Max",
    price: 25,
    blurb: "For serious senders and agencies.",
    contactLimit: 1_000_000,
    sendLimit: Infinity,
    points: [
      "1,000,000 contacts",
      "Unlimited emails",
      "5 GB storage",
      "25 SMTP servers",
      "5 concurrent campaigns",
      "125 templates",
      "60 days report retention",
      "Scheduled campaigns",
    ],
  },
] as const;

/**
 * Marketing copy for plans fetched from the API (GET /public/packages), keyed by package code.
 * Limits and prices come from the API; a package with no entry here still shows, without a blurb.
 */
export const planCopy: Record<string, { blurb: string; featured?: boolean }> = {
  free: { blurb: "Kick the tyres with a real SMTP server." },
  pro: { blurb: "For newsletters and growing lists.", featured: true },
  pro_max: { blurb: "For serious senders and agencies." },
};

/** The contact-us tier shown after the API plans. */
export const enterprisePlan = {
  name: "Enterprise",
  price: "Custom",
  blurb: "For high-volume senders who need more than Pro Max.",
  points: [
    "Custom contact & sending limits",
    "Unlimited mail servers & campaigns",
    "Longer report retention",
    "Priority support",
    "Invoiced billing",
  ],
  cta: { label: "Contact us", href: "/contact" },
};

/** Reference scenario used by the comparison table and bars. */
export const scenario = {
  contacts: 50_000,
  campaignsPerMonth: 4,
  get emails() {
    return this.contacts * this.campaignsPerMonth;
  },
};

export type Competitor = {
  name: string;
  plan: string;
  monthly: number;
  oneTime?: number;
  note?: string;
  logo: string;
  source: string;
  us?: boolean;
};

const sesMonthly = (scenario.contacts * scenario.campaignsPerMonth * SES_PER_THOUSAND) / 1000;

export const competitors: Competitor[] = [
  {
    name: "Mailchimp",
    plan: "Standard · 50k contacts",
    monthly: 450,
    logo: "/brands/mailchimp.svg",
    source: "https://mailchimp.com/pricing/marketing/",
  },
  {
    name: "beehiiv",
    plan: "Lite · up to 50k subscribers",
    monthly: 299,
    logo: "/brands/beehiiv.png",
    source: "https://www.beehiiv.com/pricing",
  },
  {
    name: "Sendy",
    plan: "Self-hosted licence · SES + your own server",
    monthly: sesMonthly + 10,
    oneTime: 69,
    note: "You run the server (≈$10/mo VPS).",
    logo: "/brands/sendy.png",
    source: "https://sendy.co",
  },
  {
    name: "Millions Mail",
    plan: "Pro + Amazon SES",
    monthly: 10 + sesMonthly,
    note: "$10 platform + $20 to AWS. Nothing to host.",
    logo: "/logo.webp",
    source: "https://aws.amazon.com/ses/pricing/",
    us: true,
  },
];

/**
 * Calculator price points, keyed by list size (contacts / subscribers), monthly billing, USD.
 * beehiiv Lite: beehiiv.com/pricing. Mailchimp Standard and Kit Creator: published 2026 pricing
 * guides (Kit 50k/100k from a single guide). null = no self-serve price at that size.
 */
export const calculatorLists = [5_000, 10_000, 25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000];
export const CAMPAIGNS_PER_MONTH = 4;

export const calculatorRivals: { name: string; plan: string; logo: string; prices: (number | null)[] }[] = [
  { name: "Mailchimp", plan: "Standard", logo: "/brands/mailchimp.svg", prices: [100, 135, 310, 450, 800, null, null, null] },
  { name: "Kit", plan: "Creator", logo: "/brands/kit.png", prices: [89, 139, 199, 379, 679, null, null, null] },
  { name: "beehiiv", plan: "Lite", logo: "/brands/beehiiv.png", prices: [109, 139, 199, 299, 469, null, null, null] },
];

/** Sendy: SES at cost plus an estimated $10/month server; $69 licence paid once. */
export const SENDY = { licence: 69, serverMonthly: 10, logo: "/brands/sendy.png" };

export const comparisonRows: { feature: string; values: (string | boolean)[] }[] = [
  // order: Mailchimp, beehiiv, Sendy, Millions Mail
  { feature: "Pay AWS cost price for sending", values: [false, false, true, true] },
  { feature: "Flat fee, not per contact", values: [false, false, true, true] },
  { feature: "Nothing to self-host", values: [true, true, false, true] },
  { feature: "Use any SMTP (SES, SendGrid, Mailgun…)", values: [false, false, "Per brand", true] },
  { feature: "Drag-and-drop email builder", values: [true, true, "WYSIWYG", true] },
  { feature: "Free plan to start", values: [true, true, false, true] },
  { feature: "Scheduled sends in your time zone", values: [true, true, true, true] },
];

/** Where sign-in and sign-up live. */
export const appUrl = "https://app.millions-mail.com";

export const home = {
  /** ISO date of the last meaningful homepage change, used by the sitemap. */
  updated: "2027-01-02",
  hero: {
    badge: "Now live · 5,000 emails free every month",
    title: "Send millions.",
    titleAccent: "Pay pennies.",
    subtitle: "The email marketing platform that sends at Amazon SES prices.",
    description: {
      lead: "Don't let email platforms",
      loot: "loot you for hundreds of dollars",
      middle: "a month. Send through your own SMTP and pay",
      price: "$0.10 per 1,000 emails",
      tail: "plus a flat $10.",
    },
  },
  features: {
    kicker: "Features",
    title: "Everything a newsletter needs. Nothing you pay extra for.",
    description: "The whole campaign workflow in one place: design, audience, sending, reporting.",
  },
  compare: {
    kicker: "Price comparison",
    title: "Same 200,000 emails. Wildly different bills.",
    description: "50,000 contacts and 4 campaigns a month, at public list prices with monthly billing.",
    footnote:
      "List prices from each vendor's pricing page, monthly billing, checked December 2026. SES at the à la carte rate of $0.10 per 1,000 emails (new AWS accounts start at $0.16 until switched), excluding attachment data and optional dedicated IPs. Sendy hosting estimated at $10/month. Prices change, so check each vendor before deciding.",
  },
  calculator: {
    kicker: "Loot calculator",
    title: "How much are they taking from you?",
    description: "Slide to your monthly volume and compare what other platforms charge with what you'd pay us.",
  },
  pricing: {
    kicker: "Pricing",
    title: "Simple plans. Sending at cost.",
    description: "Pick a plan for your list size. Emails are billed by your SMTP provider, not by us.",
  },
  steps: {
    kicker: "How it works",
    title: "From zero to sending in four steps.",
    items: [
      { title: "Connect SMTP", body: "Add SES, SendGrid, Mailgun or any SMTP server. We verify it before you can send." },
      { title: "Import contacts", body: "Upload CSV, TXT or XLSX. Emails are validated and extra columns become fields." },
      { title: "Design the email", body: "Drag and drop blocks, or start from a template. Personalise with merge fields." },
      { title: "Schedule & watch", body: "Pick a time and watch delivery progress live while it sends." },
    ],
  },
  faq: {
    kicker: "FAQ",
    title: "Questions, answered.",
    items: [
      {
        question: "Do I need my own Amazon SES account?",
        answer:
          "For the lowest price, yes. You create an AWS account, verify your sending domain, and request SES production access, which AWS usually approves within a day. You can also connect any other SMTP provider, such as SendGrid, Mailgun, Postmark or Gmail.",
      },
      {
        question: "Who bills me for sending?",
        answer:
          "Your SMTP provider bills you directly. With SES that's $0.10 per 1,000 emails on à la carte pricing, paid to AWS. New SES accounts start on the AWS Essentials plan at $0.16 per 1,000, and you can switch to à la carte at any time in the AWS console. Millions Mail only charges the flat plan fee, which never depends on how many emails you send.",
      },
      {
        question: "How is this different from Sendy?",
        answer:
          "Sendy is also cheap, but it's a PHP app you install, host, update and back up yourself. Millions Mail is fully hosted and adds a drag-and-drop builder, several mail servers, automatic rate limiting and live reports.",
      },
      {
        question: "Will my emails land in spam?",
        answer:
          "Deliverability depends on your domain setup and list quality, not the platform. SES gives you DKIM, SPF and DMARC support and the same infrastructure large senders use. We pace sending to your provider's limits so you don't get throttled.",
      },
      {
        question: "Is there a free plan?",
        answer:
          "Yes. The Free plan includes 5,000 emails a month, 2,000 contacts and 2 mail servers, so you can try the full workflow on your own SMTP before upgrading.",
      },
      {
        question: "How do I get started?",
        answer: "Create a free account at app.millions-mail.com, connect your Amazon SES or SMTP server, and send your first campaign in minutes.",
      },
    ],
  },
  finalCta: {
    title: "Stop paying for the size of your list.",
    description: "Start free and send at Amazon SES prices.",
  },
};
