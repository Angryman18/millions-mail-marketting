import "server-only";
import { planCopy, plans as fallbackPlans } from "@/content/home";

/** A row of the API's GET /public/packages. Limits use -1 for unlimited; storage is in MB. */
type ApiPackage = {
  id: string;
  code: string;
  package_name: string;
  price: number;
  monthly_send_limit: number;
  contact_limit: number;
  storage: number;
  concurrent_campaign: number;
  smtp_server_limit: number;
  report_retention_days: number;
  template_limit: number;
};

export type PricingPlan = {
  code: string;
  name: string;
  price: number;
  blurb: string;
  featured: boolean;
  points: string[];
};

const number = new Intl.NumberFormat("en-US");

function count(value: number, singular: string, plural = `${singular}s`) {
  if (value < 0) return `Unlimited ${plural}`;
  return `${number.format(value)} ${value === 1 ? singular : plural}`;
}

function storage(mb: number) {
  if (mb < 0) return "unlimited media";
  return mb >= 1000 ? `${number.format(mb / 1000)} GB media` : `${number.format(mb)} MB media`;
}

function toPlan(pkg: ApiPackage): PricingPlan {
  const copy = planCopy[pkg.code];
  const servers = count(pkg.smtp_server_limit, "mail server");
  return {
    code: pkg.code,
    name: pkg.package_name,
    price: pkg.price,
    blurb: copy?.blurb ?? "",
    featured: copy?.featured ?? false,
    points: [
      pkg.monthly_send_limit < 0 ? "Unlimited emails" : `${number.format(pkg.monthly_send_limit)} emails / month`,
      count(pkg.contact_limit, "contact"),
      pkg.concurrent_campaign === 1 ? servers : `${servers} · ${count(pkg.concurrent_campaign, "campaign")} at once`,
      `${count(pkg.template_limit, "template")} · ${storage(pkg.storage)}`,
      pkg.report_retention_days < 0 ? "Unlimited report history" : `${pkg.report_retention_days}-day reports`,
    ],
  };
}

const fallback: PricingPlan[] = fallbackPlans.map((plan) => ({
  code: plan.code,
  name: plan.name,
  price: plan.price,
  blurb: plan.blurb,
  featured: "featured" in plan && plan.featured,
  points: [...plan.points],
}));

/**
 * The default (public) packages from the Millions Mail API, refreshed at most hourly.
 * Falls back to the plans in content/home.ts when API_BASE_URL is unset or the API fails,
 * so the pricing section always renders.
 */
export async function getPricingPlans(): Promise<PricingPlan[]> {
  const base = process.env.API_BASE_URL?.replace(/\/$/, "");
  if (!base) return fallback;

  try {
    const res = await fetch(`${base}/public/packages`, {
      next: { revalidate: 3600, tags: ["packages"] },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as ApiPackage[];
    if (!Array.isArray(data) || data.length === 0) throw new Error("no packages");
    return data.map(toPlan);
  } catch (err) {
    console.error("[pricing] Falling back to static plans:", err);
    return fallback;
  }
}
