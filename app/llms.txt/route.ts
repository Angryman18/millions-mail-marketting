import { guidePath, guides } from "@/content/guides";
import { enterprisePlan, home } from "@/content/home";
import { content, siteUrl } from "@/lib/content";
import { getPricingPlans } from "@/lib/packages";

export const dynamic = "force-static";
export const revalidate = 3600;

/** Plain-text site summary for AI assistants (llmstxt.org). Built from the same content as the pages. */
export async function GET() {
  const { site, pages } = content;
  const plans = await getPricingPlans();
  const body = `# ${site.name}

> ${site.description}

## Plans

${plans.map((plan) => `- ${plan.name}: $${plan.price}/month. ${plan.points.join(", ")}.`).join("\n")}
- ${enterprisePlan.name}: custom pricing. ${enterprisePlan.points.join(", ")}.

Sending is billed separately by the customer's own SMTP provider.

## Pages

- [Home](${siteUrl}/): features, price comparison, calculator and plans
${guides.map((guide) => `- [${guide.title}](${siteUrl}${guidePath(guide)}): ${guide.description}`).join("\n")}
- [${pages.contact.title}](${siteUrl}${pages.contact.path}): ${pages.contact.description}

## FAQ

${home.faq.items.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
