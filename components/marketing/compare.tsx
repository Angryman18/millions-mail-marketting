"use client";

import { Check, ExternalLink, Minus, TrendingDown } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { SectionHeading } from "@/components/marketing/section-heading";
import { BrandLogo } from "@/components/ui/brand-logo";
import { CountUp, Reveal } from "@/components/ui/reveal";
import { comparisonRows, competitors, home } from "@/content/home";
import { cn, usd } from "@/lib/utils";

const max = Math.max(...competitors.map((item) => item.monthly));
const ours = competitors.find((item) => item.us)!;
const mailchimp = competitors[0];
const yearlySaving = (mailchimp.monthly - ours.monthly) * 12;

export function Compare() {
  const { compare } = home;
  return (
    <section id="compare" className="dark bg-background text-foreground section relative overflow-hidden">
      <div className="glow absolute top-0 right-0 -z-0 size-[40rem] translate-x-1/3 -translate-y-1/3 opacity-40" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeading kicker={compare.kicker} title={compare.title} description={compare.description} />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <div className="h-full bg-card p-6 ring-1 ring-white/10 md:p-8">
              <p className="font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">
                Monthly bill · 50,000 contacts · 200,000 emails
              </p>
              <ul className="mt-8 space-y-7">
                {competitors.map((item, index) => (
                  <li key={item.name}>
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <BrandLogo src={item.logo} className="size-8" />
                        <div>
                          <p className={cn("font-semibold tracking-tight", item.us && "font-bold text-gold")}>{item.name}</p>
                          <p className={cn("text-xs text-muted-foreground", item.us && "text-gold/70")}>{item.plan}</p>
                        </div>
                      </div>
                      <p className={cn("text-right text-2xl font-semibold tracking-tight md:text-3xl", item.us && "font-extrabold text-gold")}>
                        {item.oneTime ? (
                          <span className="mr-1.5 text-lg text-foreground/70 md:text-xl">
                            <CountUp value={item.oneTime} prefix="$" />
                            <span className="mx-1 text-muted-foreground">+</span>
                          </span>
                        ) : null}
                        <CountUp value={item.monthly} prefix="$" />
                        <span className={cn("text-sm font-normal text-muted-foreground", item.us && "text-gold/70")}>/mo</span>
                      </p>
                    </div>
                    <div className="mt-3 h-3 w-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.max(3, (item.monthly / max) * 100)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                        className={cn(
                          "h-full",
                          item.us ? "bg-gradient-to-r from-gold-deep to-gold shadow-[0_0_24px_var(--gold)]" : "bg-white/25",
                        )}
                      />
                    </div>
                    {item.note ? (
                      <p className={cn("mt-2 text-xs text-muted-foreground", item.us && "text-gold/70")}>{item.note}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="beam flex h-full flex-col justify-between gap-8 px-3 py-6 ring-1 ring-white/10 md:p-8">
              <div>
                <p className="mb-4 font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">Per year · same 200K emails / month</p>
                <dl className="grid gap-3">
                  <div className="flex gap-px bg-white/10">
                    {competitors
                      .filter((item) => !item.us)
                      .map((item) => (
                        <div key={item.name} className="min-w-0 flex-1 basis-0 bg-card px-1.5 py-3 md:p-4">
                          <dt className="flex items-center gap-1 text-xs font-medium text-foreground/80 md:gap-1.5">
                            <BrandLogo src={item.logo} className="size-4" /> {item.name}
                          </dt>
                          <dd className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
                            {usd(item.monthly * 12 + (item.oneTime ?? 0))}
                            <span className="text-xs font-normal text-muted-foreground">/yr</span>
                          </dd>
                        </div>
                      ))}
                  </div>
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.4 }}
                    className="relative overflow-hidden p-5 text-foreground ring-1 ring-gold/50 shadow-[0_0_50px_-20px_var(--gold)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 -left-1/2 w-1/2 animate-[sweep_3.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-[#f6d77a]/15 to-transparent"
                    />
                    <div className="relative flex items-end justify-between gap-4">
                      <div>
                        <dt className="flex items-center gap-2 font-mono text-[0.65rem] font-bold tracking-widest uppercase">
                          <BrandLogo src={ours.logo} className="size-5" /> Millions Mail / year
                        </dt>
                        <dd className="mt-2 bg-gradient-to-b from-gold-light via-gold to-gold-deep bg-clip-text text-5xl font-extrabold tracking-tighter text-transparent md:text-6xl">
                          <CountUp value={ours.monthly * 12} prefix="$" />
                          <span className="ml-1 align-baseline text-base font-semibold tracking-normal text-gold/70">/yr</span>
                        </dd>
                      </div>
                      <dd className="bg-gold px-2.5 py-1 font-mono text-[0.65rem] font-bold tracking-widest text-gold-ink uppercase">
                        Best value
                      </dd>
                    </div>
                  </motion.div>
                </dl>
              </div>

              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingDown className="size-4 shrink-0 text-primary" />
                <span>
                  You save{" "}
                  <span className="font-semibold text-primary">
                    <CountUp value={yearlySaving} prefix="$" />
                  </span>{" "}
                  a year vs Mailchimp.
                </span>
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6">
          <div className="overflow-x-auto bg-card ring-1 ring-white/10">
            <table className="w-full min-w-[40rem] text-sm">
              <caption className="sr-only">Feature comparison</caption>
              <thead>
                <tr className="border-b border-white/10">
                  <th scope="col" className="p-4 text-left font-mono text-[0.625rem] font-semibold tracking-widest text-muted-foreground uppercase">
                    Feature
                  </th>
                  {competitors.map((item) => (
                    <th
                      key={item.name}
                      scope="col"
                      className={cn("p-4 text-center font-semibold tracking-tight", item.us && "bg-primary/10 text-primary")}
                    >
                      <span className="inline-flex items-center gap-2">
                        <BrandLogo src={item.logo} />
                        {item.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="border-b border-white/5 last:border-0">
                    <th scope="row" className="p-4 text-left font-normal text-foreground/85">
                      {row.feature}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={index} className={cn("p-4 text-center", index === row.values.length - 1 && "bg-primary/10")}>
                        {value === true ? (
                          <Check className="mx-auto size-4 text-primary" strokeWidth={3} aria-label="Yes" />
                        ) : value === false ? (
                          <Minus className="mx-auto size-4 text-muted-foreground/50" aria-label="No" />
                        ) : (
                          <span className="font-mono text-[0.65rem] tracking-wider text-muted-foreground uppercase">{value}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <p className="mt-6 text-sm text-muted-foreground">
          Go deeper:{" "}
          <Link href="/pricing/mailchimp" className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
            Mailchimp pricing by list size
          </Link>{" "}
          or{" "}
          <Link href="/alternatives/mailchimp" className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
            the best Mailchimp alternatives
          </Link>
          .
        </p>

        <p className="mt-6 max-w-4xl text-xs leading-relaxed text-muted-foreground">
          {compare.footnote}{" "}
          {competitors.map((item, index) => (
            <span key={item.name}>
              <a
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 underline underline-offset-2 hover:text-foreground"
              >
                {item.us ? "AWS SES" : item.name}
                <ExternalLink className="size-3" />
              </a>
              {index < competitors.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
