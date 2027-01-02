/**
 * Search landing pages: /alternatives/[slug], /pricing/[slug] and /guides/[slug].
 * Add an entry to `guides` and the page, metadata, structured data, sitemap and llms.txt follow.
 *
 * Writing rules: `answer` must answer the page's main question on its own in 2-3 sentences (this is
 * what search snippets and AI assistants quote). Every price needs a source, and `updated` only
 * changes when the facts were actually re-checked.
 */
import { calculatorLists, calculatorRivals, CAMPAIGNS_PER_MONTH, plans, SENDY, SES_PER_THOUSAND } from "@/content/home";
import { usd } from "@/lib/utils";

export type GuideTable = {
  caption: string;
  columns: string[];
  rows: string[][];
  /** Index of the column or row to emphasise. */
  highlightColumn?: number;
  highlightRow?: number;
};

export type GuideSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: GuideTable;
  note?: string;
};

export type Guide = {
  kind: "alternatives" | "pricing" | "guides";
  slug: string;
  /** Short name for breadcrumbs and links. */
  name: string;
  /** <title>, without the site name. */
  title: string;
  description: string;
  heading: string;
  /** ISO date the facts were last checked. */
  updated: string;
  answer: string;
  sections: GuideSection[];
  faq: { question: string; answer: string }[];
  sources: { label: string; href: string }[];
  related: { label: string; href: string }[];
};

const sesCost = (contacts: number) => ((contacts * CAMPAIGNS_PER_MONTH) / 1000) * SES_PER_THOUSAND;

/** Our monthly price for a list: the smallest plan that fits, plus SES à la carte sending. */
function ourCost(contacts: number) {
  const emails = contacts * CAMPAIGNS_PER_MONTH;
  const plan = plans.find((item) => contacts <= item.contactLimit && emails <= item.sendLimit);
  if (!plan) throw new Error(`No plan fits ${contacts} contacts`);
  return plan.price + sesCost(contacts);
}

const count = (value: number) => value.toLocaleString("en-US");
const ourPrice = (contacts: number) => {
  const cost = ourCost(contacts);
  return usd(cost, Number.isInteger(cost) ? 0 : 2);
};

/** Mailchimp monthly list prices, USD, without promotional discounts. null = list too big for the plan. */
const mailchimpPrices: { contacts: number; essentials: number | null; standard: number }[] = [
  { contacts: 500, essentials: 13, standard: 20 },
  { contacts: 2_500, essentials: 45, standard: 60 },
  { contacts: 5_000, essentials: 75, standard: 100 },
  { contacts: 10_000, essentials: 110, standard: 135 },
  { contacts: 25_000, essentials: 270, standard: 310 },
  { contacts: 50_000, essentials: 385, standard: 450 },
  { contacts: 100_000, essentials: null, standard: 800 },
];

const mailchimpTable: GuideTable = {
  caption: "Monthly price by list size, in USD",
  columns: ["Contacts", "Mailchimp Essentials", "Mailchimp Standard", "Millions Mail + Amazon SES"],
  highlightColumn: 3,
  rows: mailchimpPrices.map(({ contacts, essentials, standard }) => [
    count(contacts),
    essentials === null ? "Not available" : usd(essentials),
    usd(standard),
    ourPrice(contacts),
  ]),
};

const costNote = `Millions Mail totals include the plan fee and ${CAMPAIGNS_PER_MONTH} campaigns a month to the whole list at the Amazon SES à la carte rate of $0.10 per 1,000 emails, excluding attachment data. New SES accounts start on the AWS Essentials plan at $0.16 per 1,000; AWS lets you switch to à la carte at any time. Mailchimp figures are regular list prices reported by published pricing guides, before discounts and tax. Mailchimp shows prices by region and often runs promotions, so confirm your price at checkout.`;

const sesSource = { label: "Amazon SES pricing", href: "https://aws.amazon.com/ses/pricing/" };
const mailchimpSources = [
  { label: "Mailchimp pricing page", href: "https://mailchimp.com/pricing/marketing/" },
  { label: "Mailchimp: About pricing plans", href: "https://mailchimp.com/help/about-mailchimp-pricing-plans/" },
  { label: "Mailchimp: About additional charges", href: "https://mailchimp.com/help/about-additional-charges/" },
  { label: "Broadcast: Mailchimp prices by list size", href: "https://sendbroadcast.net/compare/mailchimp-pricing" },
];

export const guides: Guide[] = [
  {
    kind: "alternatives",
    slug: "mailchimp",
    name: "Mailchimp alternatives",
    title: "5 Best Mailchimp Alternatives in 2027, Compared on Price",
    description: `Compare Mailchimp alternatives on real monthly cost. At 10,000 contacts Mailchimp Standard lists at $135; Millions Mail with Amazon SES is about ${ourPrice(10_000)}.`,
    heading: "The best Mailchimp alternatives, compared on price",
    updated: "2027-01-02",
    answer: `The cheapest paid, hosted Mailchimp alternative in this comparison is Millions Mail: about ${ourPrice(10_000)} a month for 10,000 contacts and 40,000 emails, including Amazon SES sending, against a $135 list price for Mailchimp Standard. Sendy is a good choice if you can run your own server, beehiiv and Kit suit creators (Kit's limited free plan covers 10,000 subscribers), and MailerLite suits small lists. Stay with Mailchimp if you depend on its automation flows, SMS or CRM features.`,
    sections: [
      {
        id: "comparison",
        heading: "Mailchimp alternatives at a glance",
        table: {
          caption: "Mailchimp and five alternatives compared",
          columns: ["Service", "Best for", "Free plan", "Cost at 10,000 contacts"],
          highlightRow: 0,
          rows: [
            ["Millions Mail", "Low-cost campaigns through your own SMTP", "2,000 contacts, 5,000 emails a month", `${ourPrice(10_000)}/month including SES`],
            ["Sendy", "Technical users who can host software", "None", "$69 once, plus about $4/month for SES and your server"],
            ["beehiiv", "Newsletter publishers", "Up to 2,500 subscribers", "$139/month (Lite)"],
            ["Kit (ConvertKit)", "Creators selling to an audience", "Up to 10,000 subscribers, limited features", "About $139/month (Creator)"],
            ["MailerLite", "Small lists that want an all-in-one tool", "250 subscribers, 2,500 emails a month", "See vendor; paid plans start at $12/month"],
            ["Mailchimp", "Automation and a large integration catalogue", "250 contacts, 500 emails a month", "$135/month (Standard)"],
          ],
        },
        note: "Prices are for monthly billing in USD unless stated, and assume 4 campaigns a month where sending is charged separately. We make Millions Mail, so check each vendor's own page before you decide.",
      },
      {
        id: "why-switch",
        heading: "Why do people leave Mailchimp?",
        paragraphs: ["The usual reason is cost, which rises with the size of your list even when you send the same number of campaigns. Three billing rules catch people out:"],
        list: [
          "Unsubscribed and non-subscribed contacts count toward your bill unless you archive or delete them.",
          "Going over your contact or send limit adds a charge for an extra block of contacts.",
          "The Free plan stops at 250 contacts and 500 emails a month, and doesn't include email scheduling.",
        ],
      },
      {
        id: "cost",
        heading: "How much can you save by switching?",
        paragraphs: [`At 50,000 contacts, Mailchimp Standard lists at $450 a month. Millions Mail costs $10 a month plus about $20 to AWS for 200,000 emails, ${ourPrice(50_000)} in total. That is a difference of ${usd((450 - ourCost(50_000)) * 12)} a year.`],
        table: mailchimpTable,
        note: costNote,
      },
      {
        id: "millions-mail",
        heading: "1. Millions Mail: cheapest paid hosted option",
        paragraphs: [
          "Millions Mail separates the software from the sending. You pay a flat plan fee for the campaign tool, and connect your own Amazon SES, SendGrid, Mailgun or other SMTP account, which bills you directly for emails.",
          "You get a drag-and-drop builder, templates, CSV and XLSX import, merge fields, scheduling, automatic rate limiting and live reports. Nothing needs to be hosted.",
          "The trade-off is setup: you need an SMTP account and a verified sending domain before your first campaign. It is also built for campaigns and newsletters, not for SMS or a full CRM.",
        ],
      },
      {
        id: "sendy",
        heading: "2. Sendy: cheapest if you can self-host",
        paragraphs: ["Sendy is a PHP application with a one-time $69 licence per domain that sends through Amazon SES. Running costs are very low, but you install, secure, update and back up the server yourself."],
      },
      {
        id: "beehiiv",
        heading: "3. beehiiv: best for newsletter publishers",
        paragraphs: ["beehiiv is made for publishing and growing a newsletter. Its free plan covers up to 2,500 subscribers with unlimited sends. At 10,000 subscribers the Lite plan is $139 a month, about the same as Mailchimp Standard, so choose it for its publishing tools and not for savings."],
      },
      {
        id: "kit",
        heading: "4. Kit (formerly ConvertKit): best for creators",
        paragraphs: ["Kit's free plan allows up to 10,000 subscribers with no sending limit, which is generous if you can work within its feature limits. Paid Creator pricing rises with your subscriber count."],
      },
      {
        id: "mailerlite",
        heading: "5. MailerLite: simple all-in-one for small lists",
        paragraphs: ["MailerLite is a conventional hosted platform in the same mould as Mailchimp. Its free plan covers 250 subscribers and 2,500 emails a month, and paid plans start at $12 a month."],
      },
      {
        id: "stay",
        heading: "When should you stay with Mailchimp?",
        paragraphs: ["Mailchimp is the better fit if any of these matter more to you than price:"],
        list: [
          "You rely on multi-step marketing automation flows.",
          "You want email and SMS in one tool.",
          "You don't want to set up an SMTP provider or verify a domain with one.",
          "Your list is small enough that the price difference is only a few dollars.",
        ],
      },
      {
        id: "how-to-switch",
        heading: "How do you move from Mailchimp to Millions Mail?",
        list: [
          "Export your audience from Mailchimp as a CSV file.",
          "Keep only subscribed contacts. Don't import people who unsubscribed or bounced.",
          "Create a free Millions Mail account and connect Amazon SES or another SMTP server.",
          "Import the CSV. Extra columns become merge fields.",
          "Rebuild your template, send yourself a test, then start with your most engaged contacts.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the cheapest Mailchimp alternative?",
        answer: `Among paid hosted tools in this comparison, Millions Mail is the cheapest: about ${ourPrice(10_000)} a month for 10,000 contacts and 40,000 emails, including Amazon SES. Kit has a free plan for up to 10,000 subscribers with limited features. Sendy can cost less over time, but you have to run the server.`,
      },
      {
        question: "Is there a free alternative to Mailchimp?",
        answer: "Yes. Millions Mail is free for up to 2,000 contacts and 5,000 emails a month, and your SMTP provider bills any sending cost separately. Kit is free for up to 10,000 subscribers with limited features, and beehiiv for up to 2,500. Mailchimp's own free plan allows 250 contacts and 500 emails a month.",
      },
      {
        question: "Can I use Amazon SES instead of Mailchimp?",
        answer: "Amazon SES only delivers email. It has no campaign builder or list management for marketers, so you pair it with a tool such as Millions Mail or Sendy. SES charges $0.10 per 1,000 emails on à la carte pricing.",
      },
      {
        question: "Will switching from Mailchimp hurt my deliverability?",
        answer: "It can for a short time, because you will be sending from new infrastructure. Set up SPF, DKIM and DMARC for your domain, import only people who opted in, and increase your volume gradually.",
      },
    ],
    sources: [
      ...mailchimpSources,
      { label: "beehiiv pricing", href: "https://www.beehiiv.com/pricing" },
      { label: "Kit pricing", href: "https://kit.com/pricing" },
      { label: "MailerLite pricing", href: "https://www.mailerlite.com/pricing" },
      { label: "Sendy", href: "https://sendy.co" },
      sesSource,
    ],
    related: [
      { label: "Mailchimp pricing explained", href: "/pricing/mailchimp" },
      { label: "Cheapest email marketing platforms", href: "/guides/cheapest-email-marketing" },
      { label: "Millions Mail plans", href: "/#pricing" },
    ],
  },
  {
    kind: "pricing",
    slug: "mailchimp",
    name: "Mailchimp pricing",
    title: "Mailchimp Pricing 2027: Plans and Cost by List Size",
    description: "What Mailchimp costs at 500 to 100,000 contacts, what the Free plan includes, and the billing rules that raise your bill. Checked January 2027.",
    heading: "Mailchimp pricing: what each plan really costs",
    updated: "2027-01-02",
    answer: "Mailchimp has a Free plan for up to 250 contacts, and its paid plans list from $13 a month (Essentials) or $20 a month (Standard) for 500 contacts. The price rises with your list: Standard lists at about $135 a month for 10,000 contacts and $450 for 50,000. New customers often see a temporary discount, so check what you will pay when it ends.",
    sections: [
      {
        id: "by-list-size",
        heading: "How much does Mailchimp cost by list size?",
        table: mailchimpTable,
        note: costNote,
      },
      {
        id: "plans",
        heading: "Mailchimp plans compared",
        table: {
          caption: "Limits and features of each Mailchimp plan",
          columns: ["", "Free", "Essentials", "Standard", "Premium"],
          rows: [
            ["Contacts in starting price", "250", "500", "500", "10,000"],
            ["Maximum contacts", "250", "50,000", "100,000", "200,000, then custom"],
            ["Monthly emails", "500 (250 a day)", "10× contacts", "12× contacts", "15× contacts"],
            ["Audiences", "1", "3", "5", "Unlimited"],
            ["Users", "1", "3", "5", "Unlimited"],
            ["Email scheduling", "No", "Yes", "Yes", "Yes"],
            ["Automation flows", "No", "Up to 4 steps", "Up to 200 flows", "Up to 200 flows"],
            ["Remove Mailchimp branding", "No", "Yes", "Yes", "Yes"],
          ],
        },
      },
      {
        id: "free",
        heading: "Is Mailchimp free?",
        paragraphs: [
          "Yes, for very small lists. The Free plan covers 250 contacts and 500 emails a month, with no more than 250 emails in a day. It has one audience and one user, and no email scheduling or automation flows.",
          "If you go over the contact or send limit, Mailchimp pauses sending until you upgrade or reduce your contacts.",
        ],
      },
      {
        id: "hidden-costs",
        heading: "What makes a Mailchimp bill go up?",
        list: [
          "Unsubscribed contacts: subscribed, unsubscribed and non-subscribed contacts all count. Archived, cleaned and deleted contacts don't.",
          "Overages: on paid plans, passing your contact or send limit adds a charge for one or more extra contact blocks.",
          "Peak billing: the bill uses your highest contact total in the billing period, not the total on the last day.",
          "Promotions ending: introductory discounts are temporary, and the regular price applies afterwards.",
        ],
      },
      {
        id: "lower-bill",
        heading: "How can you lower your Mailchimp bill?",
        list: [
          "Archive unsubscribed and inactive contacts. Archived contacts aren't billed.",
          "Keep one audience with tags, so the same person isn't counted in several audiences.",
          "Check whether Essentials covers what you use before paying for Standard.",
          "Ask for the 15% nonprofit discount if you qualify.",
          "If you mostly send newsletters and campaigns, compare a flat-fee tool that sends through Amazon SES.",
        ],
      },
      {
        id: "flat-fee",
        heading: "Why is Millions Mail cheaper?",
        paragraphs: [
          "Mailchimp bundles software and sending into one price based on your contacts. Millions Mail charges a flat fee for the software, $10 a month for up to 100,000 contacts, and you pay your own SMTP provider for emails at its price.",
          "Mailchimp does more: automation flows, SMS and a large catalogue of integrations. If you use those, its price may be worth it. If you mainly design, schedule and send campaigns, you are paying for features you don't use.",
        ],
      },
    ],
    faq: [
      {
        question: "How much does Mailchimp cost per month?",
        answer: "Paid plans list from $13 a month for Essentials and $20 a month for Standard, both with 500 contacts. At 10,000 contacts the list prices are about $110 and $135 a month.",
      },
      {
        question: "How much is Mailchimp for 10,000 contacts?",
        answer: `About $110 a month on Essentials or $135 a month on Standard at regular list prices. Sending 4 campaigns a month to the same list with Millions Mail and Amazon SES costs about ${ourPrice(10_000)}.`,
      },
      {
        question: "How many contacts can I have on Mailchimp's free plan?",
        answer: "Up to 250 contacts, with 500 emails a month and a limit of 250 emails a day.",
      },
      {
        question: "Does Mailchimp charge for unsubscribed contacts?",
        answer: "Yes. Subscribed, unsubscribed and non-subscribed contacts count toward your contact total. Archived, cleaned and deleted contacts do not, so archive people who have unsubscribed.",
      },
      {
        question: "What happens if I go over my Mailchimp limit?",
        answer: "On a paid plan, sending continues and Mailchimp adds a charge for extra contact blocks. On the Free plan, sending is paused until you upgrade or reduce your contacts.",
      },
    ],
    sources: [...mailchimpSources, sesSource],
    related: [
      { label: "Best Mailchimp alternatives", href: "/alternatives/mailchimp" },
      { label: "Cheapest email marketing platforms", href: "/guides/cheapest-email-marketing" },
      { label: "Millions Mail plans", href: "/#pricing" },
    ],
  },
  {
    kind: "guides",
    slug: "cheapest-email-marketing",
    name: "Cheapest email marketing",
    title: "Cheapest Email Marketing Platforms in 2027, by List Size",
    description: `The cheapest email marketing platforms at 5,000 to 100,000 contacts. Compare Millions Mail, Sendy, beehiiv, Kit and Mailchimp on full monthly cost.`,
    heading: "The cheapest email marketing platforms, by list size",
    updated: "2027-01-02",
    answer: `For lists above a few thousand contacts, the cheapest approach is a low-cost campaign tool that sends through Amazon SES. With Millions Mail that is about ${ourPrice(10_000)} a month for 10,000 contacts and ${ourPrice(100_000)} for 100,000, with nothing to host. Sendy costs about the same each month plus a one-time $69 licence, but you run the server. For a small list, a free plan is cheaper than either.`,
    sections: [
      {
        id: "prices",
        heading: "What does email marketing cost at each list size?",
        table: {
          caption: "Monthly cost in USD, 4 campaigns a month to the whole list",
          columns: ["Contacts", "Millions Mail + SES", "Sendy + SES + server", ...calculatorRivals.map((rival) => `${rival.name} ${rival.plan}`)],
          highlightColumn: 1,
          rows: calculatorLists.flatMap((contacts, index) =>
            contacts > 100_000
              ? []
              : [
                  [
                    count(contacts),
                    ourPrice(contacts),
                    `${usd(sesCost(contacts) + SENDY.serverMonthly)} + ${usd(SENDY.licence)} once`,
                    ...calculatorRivals.map((rival) => {
                      const price = rival.prices[index];
                      return price === null ? "Quote" : usd(price);
                    }),
                  ],
                ],
          ),
        },
        note: "Monthly billing, before discounts and tax. Amazon SES is counted at the à la carte rate of $0.10 per 1,000 emails; new SES accounts start at $0.16 until you switch. Sendy assumes a $10 a month server. Mailchimp and Kit figures come from published pricing guides, beehiiv from its pricing page. Kit also has a free plan for up to 10,000 subscribers with limited features. We make Millions Mail.",
      },
      {
        id: "free",
        heading: "Which free plan gives you the most?",
        paragraphs: ["If your list is small, start with a free plan. The limits differ a lot:"],
        table: {
          caption: "Free email marketing plans compared",
          columns: ["Service", "Contacts", "Emails a month"],
          rows: [
            ["Kit", "10,000", "Unlimited"],
            ["beehiiv", "2,500", "Unlimited"],
            ["Millions Mail", "2,000", "5,000, sent through your own SMTP"],
            ["MailerLite", "250", "2,500"],
            ["Mailchimp", "250", "500"],
          ],
        },
        note: "Free plans limit features as well as volume. With Millions Mail, your SMTP provider may charge for the emails, about $0.50 for 5,000 on Amazon SES.",
      },
      {
        id: "pricing-models",
        heading: "Why do prices differ so much?",
        paragraphs: ["Email platforms charge in one of three ways, and the model matters more than the starting price:"],
        list: [
          "Per contact: you pay for list size, even for people you rarely email. Mailchimp, Kit and beehiiv work this way.",
          "Per email: you pay for what you send. This suits large lists that hear from you occasionally.",
          "Flat fee plus sending at cost: you pay a fixed price for software and your provider's rate for emails. Millions Mail works this way.",
        ],
      },
      {
        id: "hidden-costs",
        heading: "What should you check before choosing the cheapest plan?",
        list: [
          "The price at the list size you expect in a year, not today.",
          "Whether unsubscribed contacts count toward your bill.",
          "Whether the advertised price needs annual payment or ends after a promotion.",
          "What happens when you pass a limit: an extra charge, or paused sending.",
          "Your own time. Self-hosted tools are cheap to run but need updates, backups and security fixes.",
        ],
      },
      {
        id: "not-for-you",
        heading: "When is the cheapest option the wrong one?",
        paragraphs: ["Pay more if you need multi-step automation, SMS, a built-in CRM or paid newsletter subscriptions. Those features can earn back a higher fee. If you mostly send newsletters and campaigns, they don't."],
      },
    ],
    faq: [
      {
        question: "What is the cheapest email marketing platform?",
        answer: `For larger lists, the cheapest paid hosted platform in this comparison is Millions Mail with Amazon SES, at about ${ourPrice(10_000)} a month for 10,000 contacts and ${ourPrice(50_000)} for 50,000. For small lists, free plans from Kit, beehiiv and Millions Mail cost little or nothing.`,
      },
      {
        question: "How much does it cost to send 100,000 emails?",
        answer: "Amazon SES charges $10 to send 100,000 emails at its à la carte rate, or $16 on the Essentials plan that new accounts start on. Your campaign software is extra: $10 a month with Millions Mail Pro.",
      },
      {
        question: "Is cheap email marketing bad for deliverability?",
        answer: "Not by itself. Inbox placement depends mostly on your domain authentication, list quality and complaint rate. What you pay for the campaign software doesn't decide it.",
      },
    ],
    sources: [
      ...mailchimpSources,
      { label: "beehiiv pricing", href: "https://www.beehiiv.com/pricing" },
      { label: "Kit pricing", href: "https://kit.com/pricing" },
      { label: "MailerLite pricing", href: "https://www.mailerlite.com/pricing" },
      { label: "Sendy", href: "https://sendy.co" },
      sesSource,
    ],
    related: [
      { label: "Best Mailchimp alternatives", href: "/alternatives/mailchimp" },
      { label: "Bulk email marketing guide", href: "/guides/bulk-email-marketing" },
      { label: "Cost calculator", href: "/#calculator" },
    ],
  },
  {
    kind: "guides",
    slug: "bulk-email-marketing",
    name: "Bulk email marketing",
    title: "Bulk Email Marketing: How to Send Mass Email and What It Costs",
    description: "How to send a bulk email or email blast without landing in spam: what it costs per 100,000 emails, the Gmail rules to meet, and a step-by-step plan.",
    heading: "Bulk email marketing: how to send mass email safely",
    updated: "2027-01-02",
    answer: "Bulk email marketing means sending one campaign, sometimes called an email blast, to a large list of people who agreed to hear from you. You need a campaign tool, a sending service such as Amazon SES, and a domain authenticated with SPF, DKIM and DMARC. Sending costs about $10 per 100,000 emails on Amazon SES à la carte pricing, plus your software.",
    sections: [
      {
        id: "cost",
        heading: "How much does a mass email cost?",
        table: {
          caption: "Cost of sending bulk email through Amazon SES, in USD",
          columns: ["Emails", "À la carte ($0.10 per 1,000)", "Essentials ($0.16 per 1,000)"],
          rows: [10_000, 50_000, 100_000, 500_000, 1_000_000].map((emails) => [
            count(emails),
            usd((emails / 1000) * SES_PER_THOUSAND),
            usd((emails / 1000) * 0.16, emails === 10_000 ? 2 : 0),
          ]),
        },
        note: "Excludes attachment data at $0.12 per GB and your campaign software. New SES accounts start on Essentials and can switch to à la carte at any time.",
      },
      {
        id: "gmail-rules",
        heading: "What rules apply to bulk senders?",
        paragraphs: ["Gmail has specific requirements once you send more than 5,000 messages a day to Gmail accounts. They are good practice at any volume:"],
        list: [
          "Authenticate your domain with SPF and DKIM, and publish a DMARC record.",
          "Support one-click unsubscribe in marketing messages and show a clear unsubscribe link.",
          "Keep your spam rate in Postmaster Tools below 0.10%, and never let it reach 0.30%.",
          "Send from a domain you own. Don't use a gmail.com From address through another service.",
        ],
        note: "Laws such as CAN-SPAM in the US and GDPR in the EU also apply. This page is general information, not legal advice.",
      },
      {
        id: "steps",
        heading: "How do you send a bulk email, step by step?",
        list: [
          "Collect permission. Email only people who signed up or agreed to hear from you.",
          "Authenticate your sending domain with SPF, DKIM and DMARC.",
          "Connect a sending service, such as Amazon SES, to your campaign tool.",
          "Clean the list. Remove invalid addresses, past bounces and anyone who unsubscribed.",
          "Write one clear message with one main action, and personalise it where that helps.",
          "Send yourself a test and check every link.",
          "Start with your most engaged contacts, then increase volume over several sends.",
          "Watch failures and complaints, and stop if either one climbs.",
        ],
      },
      {
        id: "bought-lists",
        heading: "Should you buy an email list?",
        paragraphs: [
          "No. People on a purchased list didn't ask to hear from you, so they report messages as spam at much higher rates. Amazon SES advises keeping complaints below 0.1% and can review or pause accounts that stay above it.",
          "Build a list with a signup form, a useful download or a checkout opt-in. It will be smaller, and it will perform better.",
        ],
      },
      {
        id: "tools",
        heading: "What should a bulk email service include?",
        list: [
          "Pricing that stays reasonable as your list grows.",
          "Rate limiting, so large sends stay within your provider's limits.",
          "Contact import with validation.",
          "Scheduling and personalisation.",
          "Live reporting on deliveries and failures.",
        ],
      },
      {
        id: "millions-mail",
        heading: "How does Millions Mail handle bulk sends?",
        paragraphs: ["Millions Mail connects to your own Amazon SES or SMTP account and paces each campaign to your provider's limit. The Free plan covers 5,000 emails a month. Pro is $10 a month for up to 100,000 contacts with no cap on emails, and Pro Max is $25 for up to 1,000,000."],
      },
    ],
    faq: [
      {
        question: "What is an email blast?",
        answer: "An email blast is a single message sent to many people at once, such as a product launch or a sale. It works best when sent to people who opted in, and to a relevant segment instead of the whole list.",
      },
      {
        question: "How can I send a mass email for free?",
        answer: "Use a free plan. Millions Mail allows 5,000 emails a month to up to 2,000 contacts through your own SMTP provider, which may charge a small sending fee. Kit and beehiiv also offer free plans with unlimited sends to a limited number of subscribers.",
      },
      {
        question: "Is bulk email legal?",
        answer: "Generally yes, if you follow the rules where your recipients live. Those usually cover consent or opt-out rights, honest sender details and a working unsubscribe link. Check the law that applies to you.",
      },
      {
        question: "How many emails can I send at once?",
        answer: "Your sending provider sets the limit. New Amazon SES accounts are limited to 200 emails a day to verified addresses until AWS approves production access, after which you get a higher daily quota and sending rate.",
      },
    ],
    sources: [
      { label: "Google: Email sender guidelines", href: "https://support.google.com/a/answer/81126" },
      { label: "AWS: SES sending review FAQ", href: "https://docs.aws.amazon.com/ses/latest/dg/faqs-enforcement.html" },
      { label: "AWS: SES production access", href: "https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html" },
      sesSource,
    ],
    related: [
      { label: "Amazon SES for email marketing", href: "/guides/amazon-ses-email-marketing" },
      { label: "Cheapest email marketing platforms", href: "/guides/cheapest-email-marketing" },
      { label: "Millions Mail plans", href: "/#pricing" },
    ],
  },
  {
    kind: "guides",
    slug: "amazon-ses-email-marketing",
    name: "Amazon SES email marketing",
    title: "Amazon SES for Email Marketing: Setup, Cost and Limits",
    description: "How to use Amazon SES for newsletters and campaigns: real cost after the 2026 pricing change, setup steps, sandbox limits and the tools you need.",
    heading: "How to use Amazon SES for email marketing",
    updated: "2027-01-02",
    answer: "Yes, you can run email marketing on Amazon SES, and it is one of the cheapest ways to send: $0.10 per 1,000 emails on à la carte pricing. SES only handles delivery, so you need a campaign tool on top for contacts, design, scheduling and reports. New accounts must also request production access before they can email real subscribers.",
    sections: [
      {
        id: "pricing-change",
        heading: "What does Amazon SES cost in 2027?",
        paragraphs: [
          "AWS introduced SES pricing plans in July 2026. New accounts now start on the Essentials plan at $0.16 per 1,000 emails. À la carte pricing at $0.10 per 1,000 is still available, and you can switch to it at any time.",
          "If AWS placed you on Essentials by default, your first switch to à la carte takes effect immediately.",
        ],
        table: {
          caption: "Amazon SES outbound prices for up to 10 million emails a month",
          columns: ["Option", "Per 1,000 emails", "Fixed monthly fee"],
          highlightRow: 0,
          rows: [
            ["À la carte", "$0.10", "None"],
            ["Essentials", "$0.16", "None"],
            ["Pro", "$0.22", "$105 per account per region"],
            ["Enterprise", "$0.23", "$500 per account per region"],
          ],
        },
        note: "Attachment data and optional add-ons such as dedicated IPs on à la carte pricing cost extra.",
      },
      {
        id: "setup",
        heading: "How do you set up Amazon SES for campaigns?",
        list: [
          "Create an AWS account and open Amazon SES in the region you want to send from.",
          "Verify your sending domain and add the DKIM records SES gives you to your DNS.",
          "Add SPF and DMARC records for the domain.",
          "Request production access, and explain how people join your list and how you handle bounces and complaints.",
          "Switch from Essentials to à la carte pricing if you don't need the plan's extras.",
          "Create SMTP credentials in SES.",
          "Add those credentials to your campaign tool, send a test, then import your contacts.",
        ],
      },
      {
        id: "sandbox",
        heading: "What are the Amazon SES sandbox limits?",
        paragraphs: ["Every new account starts in the sandbox. Until AWS approves production access, you can send only to verified addresses, up to 200 messages in 24 hours and 1 message a second. Limits are set separately for each region."],
      },
      {
        id: "missing",
        heading: "What does Amazon SES not do?",
        paragraphs: ["SES is a delivery service for developers. On its own it doesn't give a marketer:"],
        list: [
          "A drag-and-drop email builder.",
          "Contact import and list management built for campaigns.",
          "Campaign scheduling.",
          "A simple report for each campaign.",
        ],
      },
      {
        id: "tools",
        heading: "Which tools work with Amazon SES?",
        table: {
          caption: "Two ways to run campaigns on Amazon SES",
          columns: ["", "Millions Mail", "Sendy"],
          highlightColumn: 1,
          rows: [
            ["Price", "Free, then $10 or $25 a month", "$69 one-time licence"],
            ["Hosting", "Hosted for you", "You run the server"],
            ["Email editor", "Drag and drop", "WYSIWYG"],
            ["Updates and backups", "Handled for you", "Your responsibility"],
            ["SMTP providers", "SES, SendGrid, Mailgun or any SMTP", "SES, or SMTP per brand"],
          ],
        },
        note: "We make Millions Mail. Sendy is a good choice if you are comfortable managing a server and prefer a one-time payment.",
      },
      {
        id: "good-fit",
        heading: "Is Amazon SES right for your newsletter?",
        paragraphs: [
          "It is a good fit if your list is large enough that per-contact pricing hurts, and you can spend some time on DNS records and the AWS approval request.",
          "Choose an all-in-one platform if you have a small list, want no technical setup, or need automation and SMS in the same tool.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I use Amazon SES for marketing emails?",
        answer: "Yes. AWS allows marketing email to people who asked to receive it. Describe your signup process when you request production access, include an unsubscribe link, and keep complaints below 0.1%.",
      },
      {
        question: "Is Amazon SES still $0.10 per 1,000 emails?",
        answer: "Yes, on à la carte pricing. Since July 21, 2026, new accounts start on the Essentials plan at $0.16 per 1,000 emails, and you can switch to à la carte at any time.",
      },
      {
        question: "Is Amazon SES cheaper than Mailchimp?",
        answer: `For larger lists, yes. Sending 200,000 emails a month to 50,000 contacts costs about $20 on SES à la carte, or ${ourPrice(50_000)} including Millions Mail. Mailchimp Standard lists at $450 a month for 50,000 contacts.`,
      },
      {
        question: "Do I need to code to use Amazon SES?",
        answer: "No. You need to edit DNS records and create SMTP credentials in the AWS console. A campaign tool such as Millions Mail handles the rest through its interface.",
      },
    ],
    sources: [
      sesSource,
      { label: "AWS: SES production access", href: "https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html" },
      { label: "AWS: SES pricing plans", href: "https://docs.aws.amazon.com/ses/latest/dg/pricing-plans.html" },
      { label: "AWS: SES sending review FAQ", href: "https://docs.aws.amazon.com/ses/latest/dg/faqs-enforcement.html" },
      { label: "Sendy", href: "https://sendy.co" },
    ],
    related: [
      { label: "Bulk email marketing guide", href: "/guides/bulk-email-marketing" },
      { label: "Cheapest email marketing platforms", href: "/guides/cheapest-email-marketing" },
      { label: "How Millions Mail works", href: "/#how-it-works" },
    ],
  },
];

export const guidePath = (guide: Pick<Guide, "kind" | "slug">) => `/${guide.kind}/${guide.slug}`;
