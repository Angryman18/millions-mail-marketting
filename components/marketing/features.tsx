"use client";

import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  FileSpreadsheet,
  Gauge,
  ImageIcon,
  LayoutTemplate,
  Play,
  Server,
  Tag,
  UploadCloud,
  Users,
  Variable,
} from "lucide-react";
import {
  type AnimationPlaybackControls,
  AnimatePresence,
  animate,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/marketing/section-heading";
import { home } from "@/content/home";
import { providerLogos } from "@/content/provider-logos";
import { cn } from "@/lib/utils";

const label = "font-mono text-[0.625rem] tracking-widest uppercase";
const ease = [0.16, 1, 0.3, 1] as const;

/** An app-window frame shared by every preview. */
function Window({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-col overflow-hidden border bg-background shadow-[0_24px_48px_-24px_color-mix(in_oklch,var(--foreground)_25%,transparent)]" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b px-4 py-2.5">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-2 bg-foreground/15" />
        ))}
        <span className={cn(label, "ml-2 text-muted-foreground")}>{title}</span>
        {action ? <span className="ml-auto">{action}</span> : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 lg:gap-4 lg:p-6">{children}</div>
    </div>
  );
}

function LivePill({ children }: { children: React.ReactNode }) {
  return (
    <span className={cn(label, "flex items-center gap-1.5 text-primary")}>
      <span className="size-1.5 animate-pulse bg-primary" /> {children}
    </span>
  );
}

/** Fades a row in after `delay` seconds, every time the preview mounts. */
function Appear({ delay = 0, className, children }: { delay?: number; className?: string; children: React.ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8 }}
      viewport={{ once: true }}

      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Examples                                                            */
/* ------------------------------------------------------------------ */

function SmtpExample() {
  const logos = providerLogos.filter((logo) => ["Amazon SES", "SendGrid", "Mailgun"].includes(logo.name));
  const hosts: Record<string, string> = {
    "Amazon SES": "email-smtp.us-east-1",
    SendGrid: "smtp.sendgrid.net",
    Mailgun: "smtp.mailgun.org",
  };
  const steps = ["Connecting to smtp.acme.io:587", "Authenticated with TLS", "Test email delivered"];
  return (
    <Window title="Mail servers" action={<span className={cn(label, "text-primary")}>+ Add server</span>}>
      <ul className="flex flex-col gap-2 lg:gap-3">
        {logos.map((logo, index) => (
          <Appear key={logo.name} delay={index * 0.08}>
            <li className="flex items-center gap-3 border px-3 py-2.5 text-sm lg:px-4 lg:py-4 lg:text-base">
              <svg viewBox={logo.viewBox} className="size-5 shrink-0" dangerouslySetInnerHTML={{ __html: logo.svg }} />
              <span className="font-medium">{logo.name}</span>
              <span className="hidden truncate font-mono text-xs text-muted-foreground sm:block">{hosts[logo.name]}</span>
              <span className={cn(label, "ml-auto flex shrink-0 items-center gap-1 text-primary")}>
                <CheckCircle2 className="size-3.5" /> Verified
              </span>
            </li>
          </Appear>
        ))}
        <Appear delay={0.24}>
          <li className="flex items-center gap-3 border border-primary/40 bg-primary/5 px-3 py-2.5 text-sm lg:px-4 lg:py-4 lg:text-base">
            <Server className="size-5 shrink-0 text-primary" />
            <span className="font-medium">Your own SMTP</span>
            <span className="hidden truncate font-mono text-xs text-muted-foreground sm:block">smtp.acme.io</span>
            <span className="relative ml-auto shrink-0">
              <motion.span
                className={cn(label, "absolute right-0 text-muted-foreground")}
                initial={{ opacity: 1 }}
                viewport={{ once: true }}

                whileInView={{ opacity: 0 }}
                transition={{ delay: 1.6, duration: 0.2 }}
              >
                Testing…
              </motion.span>
              <motion.span
                className={cn(label, "flex items-center gap-1 text-primary")}
                initial={{ opacity: 0 }}
                viewport={{ once: true }}

                whileInView={{ opacity: 1 }}
                transition={{ delay: 1.7, duration: 0.3 }}
              >
                <CheckCircle2 className="size-3.5" /> Verified
              </motion.span>
            </span>
          </li>
        </Appear>
      </ul>
      <div className="border bg-muted/40 p-3 lg:p-4">
        <p className={cn(label, "text-muted-foreground")}>Connection test</p>
        <ul className="mt-2 space-y-1.5 text-sm lg:mt-3 lg:space-y-2.5 lg:text-base">
          {steps.map((step, index) => (
            <Appear key={step} delay={0.5 + index * 0.45} className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-primary" /> {step}
            </Appear>
          ))}
        </ul>
      </div>
    </Window>
  );
}

/** Sends per second for the rate-limit chart: always at or just under the provider's 14/s limit. */
const THROUGHPUT = [12, 14, 13, 14, 14, 13, 14, 12, 14, 14, 13, 14, 14, 14, 13, 14, 12, 14, 14, 13, 14, 14, 13, 14, 14, 12, 14, 14, 13, 14];

function RateExample() {
  const arcLength = Math.PI * 52;
  const stats = [
    { name: "Provider limit", value: "14 / sec" },
    { name: "Queued", value: "48,026" },
    { name: "Sent", value: "39,402" },
    { name: "Finishes in", value: "10 min" },
  ];
  return (
    <Window title="December newsletter" action={<LivePill>Sending</LivePill>}>
      <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr] lg:gap-6">
        <div className="flex flex-col items-center px-2">
          <svg viewBox="0 0 128 72" className="w-40 lg:w-64">
            <path d="M12 66 A52 52 0 0 1 116 66" fill="none" stroke="var(--muted)" strokeWidth="10" />
            <path
              d="M12 66 A52 52 0 0 1 116 66"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="10"
              strokeDasharray={`${arcLength * 0.9} ${arcLength}`}
            />
            <path d="M110 40 L120 36" stroke="var(--destructive)" strokeWidth="2" />
            <g transform="rotate(68 64 66)">
              <line x1="64" y1="66" x2="64" y2="22" stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="square" />
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="68 64 66; 72 64 66; 65 64 66; 71 64 66; 68 64 66"
                dur="2.4s"
                calcMode="spline"
                keySplines="0.45 0 0.55 1; 0.45 0 0.55 1; 0.45 0 0.55 1; 0.45 0 0.55 1"
                repeatCount="indefinite"
              />
            </g>
            <circle cx="64" cy="66" r="5" fill="var(--foreground)" />
          </svg>
          <p className="mt-1 text-2xl font-semibold lg:text-4xl tracking-tight">
            14<span className="text-sm font-normal text-muted-foreground"> / 14 per sec</span>
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-2">
          {stats.map((stat, index) => (
            <Appear key={stat.name} delay={index * 0.08} className="border px-3 py-2.5 lg:px-4 lg:py-8">
              <dt className={cn(label, "text-muted-foreground")}>{stat.name}</dt>
              <dd className="tabular mt-1 text-base font-semibold lg:text-2xl tracking-tight">{stat.value}</dd>
            </Appear>
          ))}
        </dl>
      </div>
      <div className="border px-3 pt-2.5 pb-2 lg:px-4 lg:pt-3">
        <div className="flex items-center justify-between">
          <span className={cn(label, "text-muted-foreground")}>Sends per second · last 30s</span>
          <span className={cn(label, "text-destructive")}>SES limit 14/s</span>
        </div>
        <motion.div
          className="relative mt-2 flex h-12 items-end gap-[3px] lg:h-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.025 }}
        >
          <span className="absolute inset-x-0 top-0 border-t border-dashed border-destructive/60" />
          {THROUGHPUT.map((value, index) => (
            <motion.span
              key={index}
              className={cn("flex-1 origin-bottom", index === THROUGHPUT.length - 1 ? "bg-primary" : "bg-primary/35")}
              style={{ height: `${(value / 14) * 100}%` }}
              variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1 } }}
              transition={{ duration: 0.5, ease }}
            />
          ))}
        </motion.div>
      </div>
      <p className="text-xs text-muted-foreground">Paced to Amazon SES&apos;s limit · 0 throttled · 0 retries</p>
    </Window>
  );
}

function ReportsExample() {
  const points = "0,70 40,62 80,64 120,46 160,50 200,30 240,34 280,16 320,20 360,8";
  const stats = [
    { name: "Delivered", value: "39,188" },
    { name: "Failed", value: "214" },
    { name: "Pending", value: "8,624" },
    { name: "Completion", value: "82%" },
  ];
  return (
    <Window title="Reports" action={<LivePill>Live</LivePill>}>
      <div>
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-semibold">December newsletter</span>
          <span className="tabular text-xs text-muted-foreground">39,402 / 48,026</span>
        </div>
        <div className="mt-2 h-1.5 bg-muted">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            viewport={{ once: true }}

            whileInView={{ width: "82%" }}
            transition={{ duration: 1.2, ease }}
          />
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stats.map((stat, index) => (
          <Appear key={stat.name} delay={index * 0.06} className="border px-3 py-2.5 lg:px-4 lg:py-5">
            <dt className={cn(label, "text-muted-foreground")}>{stat.name}</dt>
            <dd className="tabular mt-1 text-lg font-semibold lg:text-2xl tracking-tight">{stat.value}</dd>
          </Appear>
        ))}
      </dl>
      <div className="flex flex-col border p-3 lg:p-4">
        <p className={cn(label, "mb-2 text-muted-foreground")}>Deliveries per minute</p>
        <svg viewBox="0 0 360 80" className="h-28 w-full lg:h-56" preserveAspectRatio="none">
          {[20, 40, 60].map((y) => (
            <line key={y} x1="0" x2="360" y1={y} y2={y} stroke="var(--border)" strokeDasharray="3 4" />
          ))}
          <polyline points={`${points} 360,80 0,80`} fill="var(--primary)" opacity="0.12" />
          <motion.polyline
            points={points}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            viewport={{ once: true }}

            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          />
        </svg>
      </div>
    </Window>
  );
}

function ScheduleExample() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const upcoming = [
    { name: "December newsletter", when: "Fri 19 Dec · 09:00" },
    { name: "Product update", when: "Tue 23 Dec · 18:30" },
    { name: "Year in review", when: "Wed 31 Dec · 10:00" },
  ];
  return (
    <Window title="Schedule campaign">
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((day, index) => (
          <Appear
            key={day}
            delay={index * 0.04}
            className={cn(
              "flex h-14 flex-col lg:h-20 items-center justify-center border text-xs",
              index === 4 && "border-primary bg-primary text-primary-foreground",
            )}
          >
            <span className="font-mono text-[0.625rem] uppercase opacity-70">{day}</span>
            <span className="text-base font-semibold lg:text-2xl">{15 + index}</span>
          </Appear>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 text-sm">
        {[
          { name: "Date", value: "Fri 19 Dec" },
          { name: "Time", value: "09:00" },
          { name: "Time zone", value: "Asia/Kolkata" },
        ].map((field) => (
          <div key={field.name} className="border px-3 py-2 lg:px-4 lg:py-3.5">
            <p className={cn(label, "text-muted-foreground")}>{field.name}</p>
            <p className="mt-0.5 truncate font-medium">{field.value}</p>
          </div>
        ))}
      </div>
      <LivePill>Starts automatically in 4d 11h</LivePill>
      <div className="border-t pt-3 lg:pt-4">
        <p className={cn(label, "text-muted-foreground")}>Upcoming</p>
        <ul className="mt-2 space-y-1.5">
          {upcoming.map((item, index) => (
            <Appear key={item.name} delay={0.3 + index * 0.1}>
              <li className="flex items-center justify-between border px-3 py-2 text-sm lg:px-4 lg:py-3.5 lg:text-base">
                <span className="flex items-center gap-2 font-medium">
                  <CalendarClock className="size-4 text-primary" /> {item.name}
                </span>
                <span className="text-xs text-muted-foreground">{item.when}</span>
              </li>
            </Appear>
          ))}
        </ul>
      </div>
    </Window>
  );
}

function ImportExample() {
  const mapping = [
    ["Email Address", "email"],
    ["First Name", "first_name"],
    ["Company", "company"],
    ["Plan", "plan"],
    ["City", "city"],
  ];
  const summary = [
    { name: "Valid", value: "24,318", tone: "text-primary" },
    { name: "Duplicates", value: "128", tone: "" },
    { name: "Invalid", value: "86", tone: "text-destructive" },
  ];
  return (
    <Window title="Import contacts">
      <div className="border p-3 lg:p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 font-medium">
            <FileSpreadsheet className="size-4 text-primary" /> customers.xlsx
          </span>
          <span className="tabular text-xs text-muted-foreground">24,532 rows · 2.4 MB</span>
        </div>
        <div className="mt-2.5 h-1.5 bg-muted">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            viewport={{ once: true }}

            whileInView={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          />
        </div>
      </div>
      <div>
        <p className={cn(label, "text-muted-foreground")}>Map columns</p>
        <ul className="mt-2 space-y-1.5 lg:mt-3 lg:space-y-2.5">
          {mapping.map(([column, field], index) => (
            <Appear key={column} delay={0.2 + index * 0.08}>
              <li className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-sm">
                <span className="truncate border bg-muted/40 px-3 py-1.5 lg:py-2.5">{column}</span>
                <ArrowRight className="size-4 text-muted-foreground" />
                <span className="truncate border border-primary/40 px-3 py-1.5 lg:py-2.5 font-mono text-xs text-primary">{field}</span>
              </li>
            </Appear>
          ))}
        </ul>
      </div>
      <dl className="grid grid-cols-3 gap-2">
        {summary.map((item) => (
          <div key={item.name} className="border px-3 py-2 lg:px-4 lg:py-3.5">
            <dt className={cn(label, "text-muted-foreground")}>{item.name}</dt>
            <dd className={cn("tabular mt-0.5 text-base font-semibold lg:text-xl", item.tone)}>{item.value}</dd>
          </div>
        ))}
      </dl>
    </Window>
  );
}

function ListsExample() {
  const lists = [
    { name: "Customers", count: "24,532", share: 100, selected: true },
    { name: "Newsletter", count: "18,204", share: 74, selected: true },
    { name: "Trial users", count: "3,120", share: 13, selected: false },
    { name: "Webinar 2026", count: "1,846", share: 8, selected: false },
    { name: "Partners", count: "984", share: 4, selected: false },
  ];
  return (
    <Window title="Choose audience">
      <ul className="flex flex-col gap-2 lg:gap-3">
        {lists.map((list, index) => (
          <li
            key={list.name}
            className={cn("relative overflow-hidden border px-3 py-2.5 text-sm lg:px-4 lg:py-4 lg:text-base", list.selected && "border-primary/50")}
          >
            <motion.span
              className="absolute inset-y-0 left-0 bg-primary/8"
              initial={{ width: 0 }}
              viewport={{ once: true }}

              whileInView={{ width: `${list.share}%` }}
              transition={{ duration: 1, delay: index * 0.1, ease }}
            />
            <span className="relative flex items-center gap-3">
              <span
                className={cn(
                  "flex size-4 items-center justify-center border",
                  list.selected && "border-primary bg-primary text-primary-foreground",
                )}
              >
                {list.selected ? <Check className="size-3" strokeWidth={3} /> : null}
              </span>
              <Tag className="size-3.5 text-primary" />
              <span className="font-medium">{list.name}</span>
              <span className="tabular ml-auto text-muted-foreground">{list.count}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-muted-foreground">Exclude</span>
        <span className="border border-dashed px-2 py-1 font-mono">unsubscribed</span>
        <span className="border border-dashed px-2 py-1 font-mono">bounced</span>
      </div>
      <Appear delay={0.4} className="flex items-center justify-between bg-foreground px-4 py-3 text-background lg:py-5">
        <span className="text-sm">Sending to 2 lists</span>
        <span className="text-right">
          <span className="tabular block text-lg font-semibold">38,950</span>
          <span className="block text-[0.6875rem] opacity-60">unique contacts, duplicates removed</span>
        </span>
      </Appear>
    </Window>
  );
}

const people = [
  { email: "priya@acme.io", first_name: "Priya", plan: "Pro" },
  { email: "marco@studio.it", first_name: "Marco", plan: "Pro Max" },
  { email: "aiko@shop.jp", first_name: "Aiko", plan: "Free" },
  { email: "sam@north.co", first_name: "Sam", plan: "Pro" },
];

/** Cycles: raw merge tags → Priya → Marco → Aiko → raw merge tags … */
function PersonalisationExample() {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    const timer = setInterval(() => setStep((current) => (current >= people.length - 1 ? -1 : current + 1)), 2000);
    return () => clearInterval(timer);
  }, []);
  const person = step >= 0 ? people[step] : null;

  const field = (key: "first_name" | "plan") => (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={person ? person[key] : key}
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -12, opacity: 0 }}
        className={cn(
          "inline-block",
          person ? "font-semibold text-primary" : "bg-primary/10 px-1 font-mono text-[0.8em] text-primary",
        )}
      >
        {person ? person[key] : `{{${key}}}`}
      </motion.span>
    </AnimatePresence>
  );

  return (
    <Window title="Compose · merge fields">
      <table className="w-full border text-left text-sm">
        <thead className="bg-muted/40">
          <tr className={cn(label, "text-muted-foreground")}>
            <th className="px-3 py-2 font-normal lg:px-4 lg:py-3">email</th>
            <th className="px-3 py-2 font-normal lg:px-4 lg:py-3">first_name</th>
            <th className="px-3 py-2 font-normal lg:px-4 lg:py-3">plan</th>
          </tr>
        </thead>
        <tbody>
          {people.map((row, index) => (
            <tr
              key={row.email}
              className={cn("border-t transition-colors duration-300", index === step && "bg-primary/8 text-primary")}
            >
              <td className="truncate px-3 py-2 font-mono lg:px-4 lg:py-3.5 text-xs">{row.email}</td>
              <td className="px-3 py-2 lg:px-4 lg:py-3.5">{row.first_name}</td>
              <td className="px-3 py-2 lg:px-4 lg:py-3.5">{row.plan}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="border px-3 py-2.5 text-sm lg:px-4 lg:py-4 lg:text-base">
        <span className={cn(label, "mr-2 text-muted-foreground")}>Subject</span>
        Hey {field("first_name")}, your {field("plan")} plan is live
      </div>
      <div className="space-y-2 border px-3 py-3 text-sm text-muted-foreground lg:space-y-3 lg:p-5 lg:text-base">
        <p>Hi {field("first_name")},</p>
        <p>Thanks for upgrading to {field("plan")}. Here&apos;s everything that&apos;s now unlocked…</p>
        <div className="h-1.5 w-4/5 bg-foreground/10" />
      </div>
    </Window>
  );
}

function MediaExample() {
  const tiles = [
    { tone: "from-primary/70 to-primary/20", name: "hero-dec.png" },
    { tone: "from-amber-300/70 to-rose-300/50", name: "launch.mp4", video: true },
    { tone: "from-sky-400/60 to-indigo-400/40", name: "team.jpg" },
    { tone: "from-emerald-400/60 to-teal-200/50", name: "banner.png" },
    { tone: "from-fuchsia-400/50 to-violet-300/50", name: "promo.gif" },
    { tone: "from-orange-300/60 to-yellow-200/50", name: "sale.png" },
    { tone: "from-slate-400/50 to-slate-200/50", name: "logo.svg" },
  ];
  return (
    <Window
      title="Media library"
      action={
        <span className={cn(label, "flex items-center gap-1 text-primary")}>
          <UploadCloud className="size-3.5" /> Upload
        </span>
      }
    >
      <div className="grid grid-cols-4 gap-2 lg:gap-3">
        {tiles.map((tile, index) => (
          <Appear key={tile.name} delay={index * 0.05}>
            <div className={cn("relative aspect-[4/3] lg:aspect-square bg-gradient-to-br", tile.tone, index === 0 && "ring-2 ring-primary ring-offset-2 ring-offset-background")}>
              {tile.video ? (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-7 items-center justify-center bg-background/90">
                    <Play className="size-3.5 fill-foreground" />
                  </span>
                </span>
              ) : null}
            </div>
            <p className="mt-1 truncate font-mono text-[0.625rem] text-muted-foreground">{tile.name}</p>
          </Appear>
        ))}
        <div className="flex aspect-[4/3] lg:aspect-square flex-col items-center justify-center gap-0.5 border border-dashed border-primary/50 text-primary">
          <UploadCloud className="size-4" />
          <span className={label}>Drop</span>
        </div>
      </div>
      <Appear delay={0.4} className="flex flex-wrap items-center gap-3 border bg-muted/40 px-3 py-2.5 text-xs lg:px-4 lg:py-4 lg:text-sm">
        <span className="font-medium">hero-dec.png</span>
        <span className="text-muted-foreground">1200×600 · 184 KB</span>
        <span className="ml-auto flex items-center gap-2">
          <span className="hidden truncate font-mono text-muted-foreground sm:inline">cdn.millions-mail.com/a/hero-dec.png</span>
          <span className="flex items-center gap-1 bg-primary px-2 py-1 font-semibold text-primary-foreground">
            <Copy className="size-3" /> Copy URL
          </span>
        </span>
      </Appear>
    </Window>
  );
}

function BuilderExample() {
  return (
    <div className="grid h-full grid-cols-[4.5rem_1fr] gap-2.5 lg:h-[33rem] lg:grid-cols-[6rem_1fr] lg:gap-4" aria-hidden="true">
      <div className="space-y-1.5">
        <p className={cn(label, "mb-2 text-muted-foreground")}>Blocks</p>
        {["Heading", "Text", "Image", "Button", "Divider", "Social"].map((block, index) => (
          <motion.div
            key={block}
            className={cn("border bg-background px-2 py-1.5 text-[0.65rem] font-medium", index > 3 && "hidden lg:block")}
            viewport={{ once: true }}

            whileInView={block === "Button" ? { borderColor: ["var(--border)", "var(--primary)", "var(--border)"] } : undefined}
            transition={{ duration: 5, times: [0, 0.4, 0.9], repeat: Infinity }}
          >
            {block}
          </motion.div>
        ))}
      </div>
      <div className="flex flex-col overflow-hidden border bg-background">
        <div className="hidden items-center gap-1.5 border-b px-3 py-2 lg:flex">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-1.5 bg-foreground/15" />
          ))}
          <span className={cn(label, "ml-2 text-muted-foreground")}>December newsletter</span>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3 lg:gap-3 lg:p-5">
          <div className="flex h-10 items-end bg-gradient-to-br from-primary/80 to-primary/30 p-2 lg:h-auto lg:min-h-24 lg:flex-1 lg:p-3">
            <span className="text-[0.65rem] font-semibold text-primary-foreground lg:text-sm">What&apos;s new this month</span>
          </div>
          <p className="text-xs font-semibold lg:text-sm">Hi Priya,</p>
          <div className="h-1.5 w-11/12 bg-foreground/10" />
          <div className="h-1.5 w-3/5 bg-foreground/10" />
          <div className="hidden grid-cols-2 gap-3 lg:grid">
            {["from-amber-300/60 to-rose-300/40", "from-sky-400/50 to-indigo-400/30"].map((tile) => (
              <div key={tile} className="space-y-1.5">
                <div className={cn("h-14 bg-gradient-to-br", tile)} />
                <div className="h-1.5 w-4/5 bg-foreground/10" />
                <div className="h-1.5 w-1/2 bg-foreground/10" />
              </div>
            ))}
          </div>
          <motion.div
            className="inline-flex h-6 w-fit items-center bg-primary px-3 font-mono text-[0.55rem] font-semibold tracking-widest text-primary-foreground uppercase lg:h-8 lg:px-4"
            viewport={{ once: true }}

            whileInView={{ opacity: [0, 0, 1, 1, 0], scale: [0.9, 0.9, 1, 1, 0.9] }}
            transition={{ duration: 5, times: [0, 0.35, 0.45, 0.9, 1], repeat: Infinity }}
          >
            Read more
          </motion.div>
          <div className="mt-auto hidden border-t pt-2.5 lg:block">
            <div className="mx-auto h-1 w-2/5 bg-foreground/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Spotlight                                                           */
/* ------------------------------------------------------------------ */

type Feature = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  example: React.ReactNode;
};

const features: Feature[] = [
  {
    icon: Server,
    title: "Your server, your control",
    body: "Connect SES, SendGrid, Mailgun or any SMTP. Each server is verified before it sends.",
    example: <SmtpExample />,
  },
  {
    icon: LayoutTemplate,
    title: "Email builder",
    body: "Drag blocks or start from a template. No HTML required.",
    example: <BuilderExample />,
  },
  {
    icon: Gauge,
    title: "Smart rate limiting",
    body: "Sending is paced to your provider's limit, so you're never throttled.",
    example: <RateExample />,
  },
  {
    icon: BarChart3,
    title: "Live reports",
    body: "Deliveries and failures, live and per campaign.",
    example: <ReportsExample />,
  },
  {
    icon: CalendarClock,
    title: "Scheduling",
    body: "Pick a time in your time zone. The campaign starts itself.",
    example: <ScheduleExample />,
  },
  {
    icon: Variable,
    title: "Personalisation",
    body: "Any contact column becomes a merge field in the subject or body.",
    example: <PersonalisationExample />,
  },
  {
    icon: FileSpreadsheet,
    title: "Import anything",
    body: "CSV, TXT or XLSX, validated on upload.",
    example: <ImportExample />,
  },
  {
    icon: Users,
    title: "Lists & categories",
    body: "Segment contacts and target exactly who you mean.",
    example: <ListsExample />,
  },
  {
    icon: ImageIcon,
    title: "Media library",
    body: "Upload images and video once, reuse them everywhere, served from a CDN.",
    example: <MediaExample />,
  },
];

/** Scroll distance each feature stays in the spotlight on desktop, in viewport heights. */
const SCROLL_PER_FEATURE = 0.6;

function Preview({ feature }: { feature: Feature }) {
  return (
    <div className="relative flex h-full items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          {feature.example}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function Features() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef(false);
  // Mirrors desktopRef for rendering: below lg every feature is shown expanded instead of the pinned spotlight.
  const [isDesktop, setIsDesktop] = useState(false);
  const scrollAnimation = useRef<AnimationPlaybackControls | null>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const query = window.matchMedia("(min-width: 64rem)");
    const update = () => {
      desktopRef.current = query.matches;
      setIsDesktop(query.matches);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Desktop: the pinned panel follows the scroll position, one slice of the track per feature.
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!desktopRef.current) return;
    setActive(Math.min(features.length - 1, Math.max(0, Math.floor(value * features.length))));
  });

  // How far through the active feature's slice the reader has scrolled (0-1).
  const sliceProgress = useTransform(scrollYProgress, (value) =>
    Math.min(1, Math.max(0, value * features.length - active)),
  );

  function select(index: number) {
    const track = trackRef.current;
    if (!desktopRef.current || !track) {
      setActive(index);
      return;
    }
    const top = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = track.offsetHeight - window.innerHeight;
    const target = top + ((index + 0.5) / features.length) * scrollable;
    // Driven by hand: the browser's own smooth scroll is cancelled when the list re-lays out mid-scroll.
    scrollAnimation.current?.stop();
    scrollAnimation.current = animate(window.scrollY, target, {
      duration: Math.min(1.2, 0.35 + Math.abs(target - window.scrollY) / 4000),
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (y) => window.scrollTo({ top: y, behavior: "instant" }),
    });
  }

  const current = features[active];

  return (
    <section id="features" className="section">
      <div className="container-site">
        <SectionHeading {...home.features} />

        <div
          ref={trackRef}
          className="relative mt-12 lg:mt-0 lg:h-[var(--track)]"
          style={{ "--track": `${features.length * SCROLL_PER_FEATURE * 100 + 100}vh` } as React.CSSProperties}
        >
          <div className="grid gap-8 lg:sticky lg:top-0 lg:h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:pt-16">
            {isDesktop ? null : (
              <ul className="flex flex-col gap-10 lg:hidden">
                {features.map((feature) => (
                  <li key={feature.title} className="border-t pt-5">
                    <div className="flex items-start gap-3">
                      <feature.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                      <div>
                        <h3 className="text-[0.9375rem] font-semibold tracking-tight">{feature.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
                      </div>
                    </div>
                    <div className="mt-5">{feature.example}</div>
                  </li>
                ))}
              </ul>
            )}

            <div role="tablist" aria-label="Features" aria-orientation="vertical" className="hidden flex-col lg:flex">
              {features.map((feature, index) => {
                const selected = index === active;
                return (
                  <div key={feature.title} className="border-t last:border-b">
                    <button
                      type="button"
                      role="tab"
                      id={`feature-tab-${index}`}
                      aria-selected={selected}
                      aria-controls="feature-panel"
                      onClick={() => select(index)}
                      className={cn(
                        "group relative flex w-full items-start gap-4 py-3.5 text-left transition-colors lg:py-5",
                        selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <feature.icon
                        className={cn("mt-0.5 size-4 shrink-0 transition-colors lg:mt-1 lg:size-5", selected && "text-primary")}
                      />
                      <span className="flex-1">
                        <span className="block text-[0.9375rem] font-semibold tracking-tight lg:text-lg">{feature.title}</span>
                        {/* CSS grid-rows instead of motion's height "auto": measuring "auto" calls window.scrollTo,
                            which cancels any smooth scroll passing through (e.g. a navbar link to #pricing). */}
                        <span
                          aria-hidden={!selected}
                          className={cn(
                            "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                            selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <span className="block overflow-hidden">
                            <span className="block pt-1.5 text-sm leading-relaxed text-muted-foreground lg:pt-2 lg:text-[0.9375rem]">
                              {feature.body}
                            </span>
                          </span>
                        </span>
                      </span>
                      {selected ? (
                        <span aria-hidden="true" className="absolute inset-x-0 -top-px hidden h-px bg-primary/20 lg:block">
                          <motion.span className="block h-full origin-left bg-primary" style={{ scaleX: sliceProgress }} />
                        </span>
                      ) : null}
                    </button>
                  </div>
                );
              })}
            </div>

            <div
              id="feature-panel"
              role="tabpanel"
              aria-labelledby={`feature-tab-${active}`}
              className="hidden h-[min(38rem,calc(100vh-7rem))] lg:block"
            >
              <Preview feature={current} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
