"use client";

import { ArrowDownRight, Infinity as InfinityIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SectionHeading } from "@/components/marketing/section-heading";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Reveal } from "@/components/ui/reveal";
import {
  CAMPAIGNS_PER_MONTH,
  calculatorLists,
  calculatorRivals,
  home,
  plans,
  SENDY,
  SES_PER_THOUSAND,
} from "@/content/home";
import { cn, compact, usd } from "@/lib/utils";

function pickPlan(contacts: number, emails: number) {
  return plans.find((plan) => contacts <= plan.contactLimit && emails <= plan.sendLimit) ?? plans[plans.length - 1];
}

function AnimatedNumber({ value, className }: { value: string; className?: string }) {
  return (
    <span className={cn("relative inline-flex overflow-hidden", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="tabular"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function RivalRow({
  logo,
  name,
  plan,
  price,
  extra,
  struck = true,
}: {
  logo: string;
  name: string;
  plan: string;
  price: number | null;
  extra?: string;
  struck?: boolean;
}) {
  return (
    <li className="flex items-center justify-between gap-3 py-2">
      <span className="flex items-center gap-2.5">
        <BrandLogo src={logo} className="size-6" />
        <span className="text-sm font-medium">
          {name} <span className="text-xs font-normal text-muted-foreground">{plan}</span>
        </span>
      </span>
      <span className="text-right">
        {price === null ? (
          <span className="text-xs text-muted-foreground">Sales quote</span>
        ) : (
          <>
            {extra ? <span className="mr-1 text-xs text-muted-foreground">{extra}</span> : null}
            <AnimatedNumber
              value={`${usd(price)}/mo`}
              className={cn(
                "text-sm font-semibold text-muted-foreground",
                struck && "line-through decoration-destructive/60",
              )}
            />
          </>
        )}
      </span>
    </li>
  );
}

export function Calculator() {
  const [step, setStep] = useState(3);

  const contacts = calculatorLists[step];
  const emails = contacts * CAMPAIGNS_PER_MONTH;
  const plan = pickPlan(contacts, emails);
  const ses = (emails / 1000) * SES_PER_THOUSAND;
  const ourMonthly = plan.price + ses;
  const sendyMonthly = ses + SENDY.serverMonthly;

  const priced = calculatorRivals
    .map((rival) => rival.prices[step])
    .filter((price): price is number => price !== null);
  const cheapestRival = priced.length ? Math.min(...priced) : null;
  const yearlySaving = cheapestRival !== null ? (cheapestRival - ourMonthly) * 12 : null;
  const percent = (step / (calculatorLists.length - 1)) * 100;

  return (
    <section id="calculator" className="section">
      <div className="container-site">
        <SectionHeading {...home.calculator} align="center" />

        <Reveal className="mx-auto mt-14 max-w-5xl">
          <div className="grid bg-card shadow-xl ring-1 shadow-primary/5 ring-foreground/10 lg:grid-cols-[1fr_1.1fr]">
            <div className="flex flex-col gap-8 border-b p-6 md:p-10 lg:border-r lg:border-b-0">
              <label className="block">
                <span className="flex items-baseline justify-between">
                  <span className="font-mono text-[0.625rem] font-semibold tracking-widest text-muted-foreground uppercase">
                    Emails per month
                  </span>
                  <span className="tabular text-3xl font-semibold tracking-tight">{compact(emails)}</span>
                </span>
                <span className="relative mt-5 block h-6">
                  <span className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 bg-muted" />
                  <span className="absolute top-1/2 h-1.5 -translate-y-1/2 bg-primary" style={{ width: `${percent}%` }} />
                  <span
                    className="pointer-events-none absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 border-2 border-primary bg-background shadow"
                    style={{ left: `${percent}%` }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={calculatorLists.length - 1}
                    value={step}
                    onChange={(event) => setStep(Number(event.target.value))}
                    className="absolute inset-0 w-full cursor-pointer opacity-0"
                    aria-label="Emails per month"
                    aria-valuetext={`${emails.toLocaleString("en-US")} emails per month`}
                  />
                </span>
                <span className="mt-2 flex justify-between font-mono text-[0.6rem] text-muted-foreground">
                  <span>{compact(calculatorLists[0] * CAMPAIGNS_PER_MONTH)}</span>
                  <span>{compact(calculatorLists[calculatorLists.length - 1] * CAMPAIGNS_PER_MONTH)}</span>
                </span>
              </label>

              <dl className="grid grid-cols-2 gap-px bg-border ring-1 ring-border">
                <div className="bg-card p-4">
                  <dt className="font-mono text-[0.6rem] tracking-widest text-muted-foreground uppercase">List size</dt>
                  <dd className="mt-1.5 text-xl font-semibold tracking-tight">
                    <AnimatedNumber value={compact(contacts)} />
                    <span className="ml-1 text-xs font-normal text-muted-foreground">contacts</span>
                  </dd>
                </div>
                <div className="bg-card p-4">
                  <dt className="font-mono text-[0.6rem] tracking-widest text-muted-foreground uppercase">Your plan</dt>
                  <dd className="mt-1.5 text-xl font-semibold tracking-tight">
                    <AnimatedNumber value={plan.name} />
                    <span className="ml-1 text-xs font-normal text-muted-foreground">{usd(plan.price)}/mo</span>
                  </dd>
                </div>
                <div className="col-span-2 flex items-center gap-3 bg-primary/[0.07] p-4">
                  <span className="flex size-8 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                    <InfinityIcon className="size-4" />
                  </span>
                  <p className="text-xs leading-snug">
                    <span className="font-semibold text-foreground">No per-email or per-contact fees from us.</span>{" "}
                    <span className="text-muted-foreground">You pay AWS only for what you send.</span>
                  </p>
                </div>
              </dl>
              <p className="mt-auto text-xs text-muted-foreground">
                Assumes {CAMPAIGNS_PER_MONTH} campaigns a month to the whole list. Competitors price by list size.
              </p>
            </div>

            <div className="flex flex-col p-6 md:p-10">
              <div className="space-y-2 text-sm">
                <p className="flex justify-between">
                  <span className="text-muted-foreground">
                    {plan.name} plan{" "}
                    {plan.sendLimit === Infinity ? (
                      <span className="ml-1 inline-flex items-center gap-1 bg-primary/10 px-1.5 py-0.5 font-mono text-[0.6rem] font-semibold tracking-wider text-primary uppercase">
                        <InfinityIcon className="size-3" /> Unlimited emails
                      </span>
                    ) : null}
                  </span>
                  <span className="tabular font-medium">{usd(plan.price)}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Amazon SES · {compact(emails)} × $0.10/1k</span>
                  <span className="tabular font-medium">{usd(ses, 2)}</span>
                </p>
                <p className="flex items-baseline justify-between border-t pt-3">
                  <span className="font-semibold">You pay / month</span>
                  <AnimatedNumber value={usd(ourMonthly, 2)} className="text-4xl font-semibold tracking-tight text-primary" />
                </p>
              </div>

              <div className="mt-5 border bg-muted/40 px-4 py-2">
                <p className="pt-1 font-mono text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                  Same list elsewhere
                </p>
                <ul className="divide-y">
                  {calculatorRivals.map((rival) => (
                    <RivalRow key={rival.name} {...rival} price={rival.prices[step]} />
                  ))}
                  <RivalRow
                    logo={SENDY.logo}
                    name="Sendy"
                    plan="self-hosted"
                    price={sendyMonthly}
                    extra={`${usd(SENDY.licence)} +`}
                    struck={false}
                  />
                </ul>
              </div>

              <div className="mt-5 bg-foreground p-5 text-background">
                {yearlySaving !== null ? (
                  <>
                    <p className="flex items-center gap-2 font-mono text-[0.625rem] tracking-widest uppercase opacity-70">
                      <ArrowDownRight className="size-3.5" /> Saved yearly vs the cheapest hosted option
                    </p>
                    <AnimatedNumber value={usd(yearlySaving)} className="mt-1 text-4xl font-semibold tracking-tight" />
                  </>
                ) : (
                  <>
                    <p className="font-mono text-[0.625rem] tracking-widest uppercase opacity-70">Past 100k contacts</p>
                    <p className="mt-1 text-lg font-semibold">
                      Hosted platforms move you to sales quotes. You still pay {usd(ourMonthly, 2)}.
                    </p>
                  </>
                )}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Monthly list prices, Dec 2026: beehiiv from its pricing page; Mailchimp Standard and Kit Creator from
                published pricing guides. Sendy assumes a $10/mo server. SES excludes attachments.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
