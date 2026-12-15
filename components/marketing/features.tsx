"use client";

import {
  BarChart3,
  CalendarClock,
  CheckCircle2,
  FileSpreadsheet,
  Gauge,
  ImageIcon,
  LayoutTemplate,
  Mail,
  Play,
  Server,
  Tag,
  UploadCloud,
  Users,
  Variable,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { home } from "@/content/home";
import { providerLogos } from "@/content/provider-logos";
import { cn } from "@/lib/utils";

const label = "font-mono text-[0.6rem] tracking-widest uppercase";

/* ------------------------------------------------------------------ */
/* Examples                                                            */
/* ------------------------------------------------------------------ */

function BuilderExample() {
  return (
    <div className="grid h-full grid-cols-[4.5rem_1fr] gap-2.5" aria-hidden="true">
      <div className="space-y-1.5">
        {["Heading", "Text", "Image", "Button"].map((block) => (
          <motion.div
            key={block}
            className="border bg-background px-2 py-1.5 text-[0.65rem] font-medium"
            animate={block === "Button" ? { borderColor: ["var(--border)", "var(--primary)", "var(--border)"] } : undefined}
            transition={{ duration: 5, times: [0, 0.4, 0.9], repeat: Infinity }}
          >
            {block}
          </motion.div>
        ))}
      </div>
      <div className="overflow-hidden border bg-background">
        <div className="space-y-2 p-3">
          <div className="flex h-10 items-end bg-gradient-to-br from-primary/80 to-primary/30 p-2">
            <span className="text-[0.65rem] font-semibold text-primary-foreground">What&apos;s new this month</span>
          </div>
          <p className="text-xs font-semibold">Hi Priya,</p>
          <div className="h-1.5 w-11/12 bg-foreground/10" />
          <div className="h-1.5 w-3/5 bg-foreground/10" />
          <motion.div
            className="inline-flex h-6 items-center bg-primary px-3 font-mono text-[0.55rem] font-semibold tracking-widest text-primary-foreground uppercase"
            animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.9, 0.9, 1, 1, 0.9] }}
            transition={{ duration: 5, times: [0, 0.35, 0.45, 0.9, 1], repeat: Infinity }}
          >
            Read more
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function SmtpExample() {
  const servers = providerLogos.filter((logo) => ["Amazon SES", "SendGrid", "Mailgun"].includes(logo.name));
  return (
    <ul className="space-y-2" aria-hidden="true">
      {servers.map((server, index) => (
        <motion.li
          key={server.name}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + index * 0.15 }}
          className="flex items-center justify-between border bg-background px-3 py-2.5 text-xs"
        >
          <span className="flex items-center gap-2 font-medium">
            <svg viewBox={server.viewBox} className="size-4" dangerouslySetInnerHTML={{ __html: server.svg }} />
            {server.name}
          </span>
          <span className={cn(label, "flex items-center gap-1 text-primary")}>
            <CheckCircle2 className="size-3" /> Verified
          </span>
        </motion.li>
      ))}
    </ul>
  );
}

function RateExample() {
  const arcLength = Math.PI * 52;
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <svg viewBox="0 0 128 72" className="w-28">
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
      <p className="mt-1 text-base font-semibold tracking-tight">
        14<span className="text-xs font-normal text-muted-foreground"> / 14 per sec</span>
      </p>
      <div className="relative mt-3 h-6 w-full overflow-hidden border bg-background">
        {[0, 1, 2, 3, 4, 5].map((slot) => (
          <motion.span
            key={slot}
            className="absolute top-1/2 -translate-y-1/2"
            initial={{ left: "-10%" }}
            animate={{ left: "105%" }}
            transition={{ duration: 3, delay: slot * 0.5, repeat: Infinity, ease: "linear" }}
          >
            <Mail className="size-3.5 text-primary" />
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function ReportsExample() {
  const points = "0,70 40,62 80,64 120,46 160,50 200,30 240,34 280,16 320,20 360,8";
  const stats = [
    { name: "Delivered", value: "48,026" },
    { name: "Failed", value: "214" },
    { name: "Completion", value: "100%" },
  ];
  return (
    <div className="space-y-2" aria-hidden="true">
      <dl className="grid grid-cols-3 gap-2">
        {stats.map((stat) => (
          <div key={stat.name} className="border bg-background px-2.5 py-2">
            <dt className={cn(label, "text-muted-foreground")}>{stat.name}</dt>
            <dd className="tabular mt-0.5 text-sm font-semibold tracking-tight">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className="border bg-background p-2.5">
        <svg viewBox="0 0 360 80" className="h-16 w-full" preserveAspectRatio="none">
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
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          />
        </svg>
      </div>
    </div>
  );
}

function ScheduleExample() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div aria-hidden="true">
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((day, index) => (
          <div
            key={index}
            className={cn(
              "flex h-9 flex-col items-center justify-center border bg-background font-mono text-[0.6rem]",
              index === 4 && "border-primary bg-primary text-primary-foreground",
            )}
          >
            {day}
            <span className="text-[0.55rem] opacity-70">{15 + index}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between border bg-background px-3 py-2 text-xs">
        <span className="font-medium">Fri 19 Dec · 09:00</span>
        <span className={cn(label, "text-muted-foreground")}>Asia/Kolkata</span>
      </div>
      <p className={cn(label, "mt-2 flex items-center gap-1.5 text-primary")}>
        <span className="size-1.5 animate-pulse bg-primary" /> Starts automatically in 4d 11h
      </p>
    </div>
  );
}

function ImportExample() {
  return (
    <div className="space-y-3" aria-hidden="true">
      <div className="border bg-background p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-2 font-medium">
            <FileSpreadsheet className="size-4 text-primary" /> customers.xlsx
          </span>
          <span className="tabular text-muted-foreground">24,532 rows</span>
        </div>
        <div className="mt-2.5 h-1.5 bg-muted">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {["email", "first_name", "company", "plan"].map((column) => (
          <span key={column} className="border bg-background px-2 py-1 font-mono text-[0.65rem]">
            {column}
          </span>
        ))}
      </div>
      <p className="flex gap-4 text-xs">
        <span className="text-primary">✓ 24,318 valid</span>
        <span className="text-muted-foreground">214 skipped</span>
      </p>
    </div>
  );
}

function ListsExample() {
  const lists = [
    { name: "Customers", count: "24,532", share: 100 },
    { name: "Newsletter", count: "18,204", share: 74 },
    { name: "Trial users", count: "3,120", share: 13 },
  ];
  return (
    <ul className="space-y-2" aria-hidden="true">
      {lists.map((list, index) => (
        <li key={list.name} className="relative overflow-hidden border bg-background px-3 py-2 text-xs">
          <motion.span
            className="absolute inset-y-0 left-0 bg-primary/10"
            initial={{ width: 0 }}
            whileInView={{ width: `${list.share}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.12 }}
          />
          <span className="relative flex items-center justify-between">
            <span className="flex items-center gap-2 font-medium">
              <Tag className="size-3 text-primary" /> {list.name}
            </span>
            <span className="tabular text-muted-foreground">{list.count}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

const people = [
  { first_name: "Priya", plan: "Pro" },
  { first_name: "Marco", plan: "Pro Max" },
  { first_name: "Aiko", plan: "Free" },
];

/** Cycles: raw merge tags → Priya → Marco → Aiko → raw merge tags … */
function PersonalisationExample() {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    const timer = setInterval(() => setStep((current) => (current >= people.length - 1 ? -1 : current + 1)), 2200);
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
    <div className="space-y-2.5" aria-hidden="true">
      <div className="border bg-background px-3 py-2.5 text-sm">
        <span className={cn(label, "mr-2 text-muted-foreground")}>Subject</span>
        Hey {field("first_name")}, your {field("plan")} plan is live
      </div>
      <div className="border bg-background px-3 py-2.5 text-sm text-muted-foreground">
        Hi {field("first_name")}, thanks for upgrading to {field("plan")}…
      </div>
          </div>
  );
}

function MediaExample() {
  const tiles = [
    "from-primary/70 to-primary/20",
    "from-amber-300/70 to-rose-300/50",
    "from-sky-400/60 to-indigo-400/40",
    "from-emerald-400/60 to-teal-200/50",
    "from-fuchsia-400/50 to-violet-300/50",
  ];
  return (
    <div className="grid grid-cols-3 gap-2" aria-hidden="true">
      {tiles.map((tile, index) => (
        <motion.div
          key={tile}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
          className={cn("relative aspect-[2/1] bg-gradient-to-br", tile)}
        >
          {index === 1 ? (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-7 items-center justify-center bg-background/90">
                <Play className="size-3.5 fill-foreground" />
              </span>
            </span>
          ) : null}
        </motion.div>
      ))}
      <div className="flex aspect-[2/1] flex-col items-center justify-center gap-0.5 border border-dashed border-primary/50 bg-background text-primary">
        <UploadCloud className="size-4" />
        <span className={label}>Upload</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bento                                                               */
/* ------------------------------------------------------------------ */

type Feature = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  example: React.ReactNode;
};

const features: Feature[] = [
  {
    icon: LayoutTemplate,
    title: "Email builder",
    body: "Drag blocks or start from a template. No HTML.",
    example: <BuilderExample />,
  },
  {
    icon: Server,
    title: "Bring your own SMTP",
    body: "SES, SendGrid, Mailgun or any SMTP, verified first.",
    example: <SmtpExample />,
  },
  {
    icon: Gauge,
    title: "Smart rate limiting",
    body: "Paced to your provider's limit. Never throttled.",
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
    body: "Set a time in your time zone. It sends itself.",
    example: <ScheduleExample />,
  },
  {
    icon: Variable,
    title: "Personalisation",
    body: "Any contact column becomes a merge field.",
    example: <PersonalisationExample />,
  },
  {
    icon: ImageIcon,
    title: "Media library",
    body: "Upload once, reuse everywhere, served from a CDN.",
    example: <MediaExample />,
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
];

function BentoCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.06} className={cn("h-full", index === 8 && "md:col-span-2 lg:col-span-1")}>
      <article
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
          event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
        }}
        className="group relative flex h-full flex-col overflow-hidden bg-card ring-1 ring-foreground/8 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/5"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--x) var(--y), color-mix(in oklch, var(--primary) 9%, transparent), transparent 60%)",
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
        />

        <div className="bg-dots relative flex h-44 flex-col justify-center overflow-hidden bg-muted/50 p-4">{feature.example}</div>
        <div className="relative flex flex-1 items-start gap-3 border-t p-4">
          <span className="flex size-7 shrink-0 items-center justify-center bg-primary/10 text-primary">
            <feature.icon className="size-3.5" />
          </span>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">{feature.title}</h3>
            <p className="mt-0.5 text-[0.8125rem] leading-snug text-muted-foreground">{feature.body}</p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Features() {
  return (
    <section id="features" className="section">
      <div className="container-site">
        <SectionHeading {...home.features} />
        <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <BentoCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
