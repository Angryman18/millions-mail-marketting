"use client";

import { CheckCircle2, Clock, Gauge, Server } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { SES_PER_THOUSAND } from "@/content/home";
import { usd } from "@/lib/utils";

const TOTAL = 200_000;
const MAILCHIMP_MONTHLY = 450;

/** Hero visual: a campaign "sending" in real time, with the SES bill ticking beside it. */
export function LiveCampaign() {
  const reduce = useReducedMotion();
  const [sent, setSent] = useState(reduce ? TOTAL : 0);

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => {
      setSent((current) => {
        const next = Math.min(TOTAL, current + 3_400 + Math.round(Math.random() * 1_600));
        if (next >= TOTAL) clearInterval(timer);
        return next;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [reduce]);

  const percent = (sent / TOTAL) * 100;
  const cost = (sent / 1000) * SES_PER_THOUSAND;
  const done = sent >= TOTAL;

  return (
    <div className="relative">
      <div className="glow absolute -inset-16 -z-10 opacity-70" aria-hidden="true" />
      <div className="bg-card shadow-2xl ring-1 shadow-primary/10 ring-foreground/10">
        <div className="flex items-center justify-between border-b px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2.5 bg-foreground/15" />
            <span className="size-2.5 bg-foreground/15" />
            <span className="size-2.5 bg-foreground/15" />
          </div>
          <span className="font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">
            Campaigns / December newsletter
          </span>
        </div>

        <div className="grid gap-6 p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">Status</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold">
                {done ? (
                  <>
                    <CheckCircle2 className="size-4 text-primary" /> Completed
                  </>
                ) : (
                  <>
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping-slow bg-primary" />
                      <span className="relative inline-flex size-2 bg-primary" />
                    </span>
                    Sending
                  </>
                )}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">Delivered</p>
              <p className="tabular mt-1 text-2xl font-semibold tracking-tight">
                {sent.toLocaleString("en-US")}
                <span className="text-sm font-normal text-muted-foreground"> / {TOTAL.toLocaleString("en-US")}</span>
              </p>
            </div>
          </div>

          <div>
            <div className="h-2 w-full bg-muted">
              <div className="h-full bg-primary transition-[width] duration-100 ease-linear" style={{ width: `${percent}%` }} />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Gauge className="size-3" /> 14 / sec · rate limited
              </span>
              <span className="tabular">{percent.toFixed(0)}%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px bg-border ring-1 ring-border">
            <div className="bg-card p-4">
              <p className="font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">You pay AWS</p>
              <p className="tabular mt-1 text-3xl font-semibold tracking-tight text-primary">{usd(cost, 2)}</p>
              <p className="mt-1 text-xs text-muted-foreground">$0.10 per 1,000 emails</p>
            </div>
            <div className="bg-card p-4">
              <p className="font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">Mailchimp bill</p>
              <p className="tabular mt-1 text-3xl font-semibold tracking-tight text-muted-foreground line-through decoration-destructive/70 decoration-2">
                {usd(MAILCHIMP_MONTHLY)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Standard, 50k contacts / mo</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Server className="size-3.5 text-primary" /> email-smtp.us-east-1.amazonaws.com
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-primary" /> Scheduled 09:00 local
            </span>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="animate-float absolute right-3 -bottom-6 bg-foreground px-4 py-3 text-background shadow-xl lg:-right-8"
      >
        <p className="font-mono text-[0.625rem] tracking-widest uppercase opacity-70">Saved this month</p>
        <p className="tabular text-xl font-semibold">{usd(MAILCHIMP_MONTHLY - 10 - 20)}</p>
      </motion.div>
    </div>
  );
}
