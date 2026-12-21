"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bot,
  Briefcase,
  Check,
  CreditCard,
  Gauge,
  MessageCircleWarning,
  Rocket,
  ShoppingBag,
  Star,
  Truck
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { caseStudiesData } from "@/data/caseStudies";
import { testimonialsData } from "@/data/testimonials";
import { marketInsights, marketInsightsSource } from "@/data/stats";
import { SectionHead } from "@/components/page/section-head";
import { Reveal, StaggerContainer } from "@/components/motion/reveal";
import { BrowserFrame } from "@/components/work/browser-frame";
import { PackageGrid, CurrencyToggle, type Currency } from "@/components/sections/packages";
import { OrderDemo } from "@/components/sections/hero";
import { pricingNotes } from "@/data/pricing";

const container = "mx-auto max-w-7xl px-5 sm:px-8";

/* ------------------------------------------------------------------ */
/* Live work strip                                                     */
/* ------------------------------------------------------------------ */

export function ProofStrip() {
  // Twice the list, so the row can loop without a gap.
  const loop = [...projectsData, ...projectsData];
  return (
    <section className="border-y border-line bg-ink-alt py-10">
      <div className={`${container} flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-between sm:text-left`}>
        <p className="font-display text-lg font-semibold text-fg">
          <span className="text-gradient-brand">{projectsData.length} projects</span> we designed, built and launched
        </p>
        <Link href="/work" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
          See all our work <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="marquee group/m relative mt-7 overflow-hidden">
        <ul className="marquee-track flex w-max gap-3 group-hover/m:[animation-play-state:paused]">
          {loop.map((p, i) => {
            const inner = (
              <>
                <span className="relative h-9 w-14 shrink-0 overflow-hidden rounded-md border border-line">
                  <Image src={p.image} alt="" fill sizes="56px" className="object-cover object-top" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-fg">{p.name}</span>
                  <span className="block truncate text-[11px] text-muted">{p.category}</span>
                </span>
                {p.url && <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-colors group-hover:text-accent" />}
              </>
            );
            const cls =
              "group flex w-[250px] items-center gap-3 rounded-2xl border border-line bg-surface px-3 py-2.5 shadow-[var(--card-shadow)] transition-colors hover:border-accent/40";
            return (
              <li key={`${p.slug}-${i}`} aria-hidden={i >= projectsData.length || undefined}>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className={cls} tabIndex={i >= projectsData.length ? -1 : undefined}>
                    {inner}
                  </a>
                ) : (
                  <Link href="/work" className={cls} tabIndex={i >= projectsData.length ? -1 : undefined}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Who it's for + research                                             */
/* ------------------------------------------------------------------ */

const audiences = [
  {
    icon: ShoppingBag,
    title: "Facebook & WhatsApp shops",
    text: "Fashion, beauty, food, gadgets, home goods. You get orders from ads, but replying, typing addresses and booking couriers eats your day.",
    pick: "Usually Launch or Grow"
  },
  {
    icon: Briefcase,
    title: "Service businesses",
    text: "Clinics, coaching centres, consultancies, travel and real estate. You need trust online, fast replies and bookings that don't slip.",
    pick: "Usually Launch or Scale"
  },
  {
    icon: Rocket,
    title: "Founders with a product idea",
    text: "You want a SaaS, a marketplace or internal software built properly — by a studio that runs its own live products.",
    pick: "Usually Scale"
  }
];

export function AudienceSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className={container}>
        <SectionHead
          title="Built for businesses"
          accent="that sell online."
          intro="We do one thing well: turn the attention you already get on Facebook into orders you can handle. Here is who we build for."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title} className="card card-hover flex flex-col rounded-[1.5rem] p-7">
              <span className="icon-tile h-12 w-12">
                <a.icon className="h-5 w-5" />
              </span>
              <h3 className="font-display mt-6 text-xl font-semibold text-fg">{a.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{a.text}</p>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{a.pick}</p>
            </div>
          ))}
        </StaggerContainer>

        {/* Our research */}
        <Reveal className="mt-6 rounded-[1.5rem] border border-accent/15 bg-brand-soft p-7 sm:p-9">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-2">What we found</div>
              <p className="font-display mt-3 text-2xl font-semibold leading-snug text-fg">
                Of Bangladeshi businesses running Facebook ads…
              </p>
            </div>
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
              {marketInsights.map((m) => (
                <div key={m.label} className="border-l-2 border-accent/25 pl-5">
                  <dt className="font-display text-4xl font-bold tracking-[-0.03em] text-gradient-brand">{m.value}</dt>
                  <dd className="mt-2 text-sm leading-snug text-muted">{m.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-6 text-xs text-muted-2">{marketInsightsSource}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Problems → what we build                                            */
/* ------------------------------------------------------------------ */

const fixes = [
  {
    icon: MessageCircleWarning,
    problem: "Customers wait for a reply and buy somewhere else.",
    fix: "A Bangla AI assistant answers price, size and delivery questions in seconds, day and night — and passes hard chats to you.",
    tag: "AI assistant"
  },
  {
    icon: Truck,
    problem: "Hours spent typing addresses and booking couriers.",
    fix: "Orders land in one dashboard and go to Steadfast or Pathao with one click. Risky COD orders are flagged before you ship.",
    tag: "Order automation"
  },
  {
    icon: CreditCard,
    problem: "Buyers don't trust a page-only shop with advance payment.",
    fix: "A fast, proper website with bKash and Nagad checkout, clear policies and order tracking — the trust a page alone can't give.",
    tag: "Website & store"
  },
  {
    icon: BarChart3,
    problem: "You boost posts but don't know which ad made money.",
    fix: "Meta Pixel + Conversions API and GA4, set up correctly, so you can see cost per real sale and scale the ads that work.",
    tag: "Tracking"
  }
];

export function ProblemFixSection() {
  return (
    <section className="border-t border-line bg-ink-alt py-24 sm:py-32">
      <div className={container}>
        <SectionHead
          title="Where the money leaks,"
          accent="and how we fix it."
          intro="Four problems we see in almost every growing online business — and the part of the system that solves each one."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {fixes.map((f) => (
            <Reveal key={f.tag} className="card card-hover flex flex-col rounded-[1.5rem] p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
                  <f.icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-medium uppercase tracking-[0.12em] text-red-500/80">The problem</div>
                  <p className="font-display mt-1 text-lg font-semibold leading-snug text-fg">{f.problem}</p>
                </div>
              </div>
              <div className="mt-6 flex-1 rounded-2xl bg-brand-soft p-5">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-accent">
                  <Check className="h-3.5 w-3.5" /> What we build · {f.tag}
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-fg/80">{f.fix}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* AI assistant demo                                                   */
/* ------------------------------------------------------------------ */

const aiPoints = [
  "Answers price, size, stock and delivery questions from your own product list",
  "Understands Bangla, Banglish and English — and replies the same way",
  "Takes the order: name, phone, address — then creates it in your dashboard",
  "Hands the chat to you when a customer needs a human",
  "Works on Messenger, WhatsApp and your website, day and night"
];

export function AiDemoSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            <Bot className="h-3.5 w-3.5" /> Included in Grow
          </span>
          <SectionHead
            stacked
            className="mt-5"
            title="An assistant that"
            accent="sells while you sleep."
            intro="Most customers ask the same five questions. The AI answers them instantly, so you only talk to people who are ready to buy."
          />
          <ul className="mt-8 space-y-3.5">
            {aiPoints.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-fg">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white">
                  <Check className="h-3 w-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            Want to try it? The chat button at the bottom-right of this page runs the same kind of assistant — trained on ScaleUp Web.
          </p>
        </div>
        <Reveal>
          <OrderDemo />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Packages                                                            */
/* ------------------------------------------------------------------ */

export function PackagesSection() {
  const [currency, setCurrency] = React.useState<Currency>("BDT");
  return (
    <section id="packages" className="py-24 sm:py-32">
      <div className={container}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            stacked
            title="Three packages."
            accent="Everything included."
            intro="No long price list and no hidden extras. Pick the one that fits where your business is today — you can move up later."
          />
          <CurrencyToggle currency={currency} onChange={setCurrency} />
        </div>

        <div className="mt-14">
          <PackageGrid currency={currency} />
        </div>

        <div className="card mt-8 flex flex-col gap-4 rounded-2xl p-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-3">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {pricingNotes.guaranteeNotice}
          </p>
          <Link href="/pricing" className="inline-flex shrink-0 items-center gap-1.5 text-fg hover:text-accent">
            Compare in detail <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */

export function WorkSection() {
  const featured = projectsData.filter((p) => p.url).slice(0, 4);
  return (
    <section className="border-t border-line bg-ink-alt py-24 sm:py-32">
      <div className={container}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            stacked
            title="Real products."
            accent="Live right now."
            intro="Every project below is online — click and check it yourself."
          />
          <Link href="/work" className="inline-flex shrink-0 items-center gap-1.5 text-sm text-muted hover:text-fg">
            See all work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.06}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
                <BrowserFrame project={p} />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-fg">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted">{p.category}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm text-muted transition-colors group-hover:text-accent">
                    {p.domain} <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">{p.summary}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Results: case studies + reviews                                     */
/* ------------------------------------------------------------------ */

export function ResultsSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className={container}>
        <SectionHead
          title="Results our clients"
          accent="measured."
          intro="Numbers from client projects, before and after. Each one links to the full story."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {caseStudiesData.map((c) => {
            const lead = c.metrics[0];
            return (
              <Link
                key={c.slug}
                href={`/work/${c.slug}`}
                className="card card-hover group flex flex-col rounded-[1.5rem] p-7"
              >
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>{c.industry}</span>
                  <ArrowUpRight className="h-4 w-4 transition-colors group-hover:text-accent" />
                </div>
                <div className="font-display mt-8 text-5xl font-bold tracking-[-0.04em] text-gradient-brand">{lead.value}</div>
                <div className="mt-2 text-sm font-medium text-fg">{lead.label}</div>
                <p className="mt-1 text-sm text-muted">{lead.description}</p>
                <div className="mt-8 border-t border-line pt-5">
                  <div className="font-display text-lg font-semibold text-fg">{c.client}</div>
                  <div className="mt-1 text-xs text-muted-2">{c.servicesUsed.slice(0, 3).join(" · ")}</div>
                </div>
              </Link>
            );
          })}
        </StaggerContainer>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {testimonialsData.map((t) => (
            <Reveal key={t.id}>
              <figure className="card flex h-full flex-col justify-between rounded-[1.5rem] p-7 sm:p-8">
                <div>
                  <div className="flex gap-0.5 text-amber-400">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-[16px] leading-relaxed text-fg">“{t.content}”</blockquote>
                </div>
                <figcaption className="mt-7 flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient font-mono text-xs text-white">
                    {t.avatarText}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-fg">{t.name}</div>
                    <div className="text-xs text-muted">
                      {t.role}, {t.company}
                    </div>
                  </div>
                  <span className="hidden rounded-full bg-success/10 px-3 py-1 text-xs text-success sm:inline">{t.results}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

const steps = [
  {
    icon: Gauge,
    title: "Free audit",
    when: "Day 1",
    text: "Send your page or site. We check speed, tracking and how orders reach you, then show you where sales are leaking — on a 20-minute call."
  },
  {
    icon: Check,
    title: "Fixed-price plan",
    when: "Within 24 hours",
    text: "You get a written plan: which package, what's included, the price and the delivery date. Nothing changes without your OK."
  },
  {
    icon: Bot,
    title: "Build with weekly previews",
    when: "1–6 weeks",
    text: "You see real progress on a preview link every week and tell us what to change. Two rounds of changes are included."
  },
  {
    icon: Rocket,
    title: "Launch, train, support",
    when: "Launch week",
    text: "We test payments, courier and tracking with real orders, train your team, and stay on call for free during your support period."
  }
];

export function ProcessSection() {
  return (
    <section className="border-t border-line bg-ink-alt py-24 sm:py-32">
      <div className={container}>
        <SectionHead
          title="How we work"
          accent="together."
          intro="Simple, written down and predictable. You always know what is happening and what it costs."
        />
        <StaggerContainer className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="card card-hover relative rounded-[1.5rem] p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="rounded-full bg-surface-2 px-3 py-1 text-[11px] text-muted">{s.when}</span>
              </div>
              <span className="icon-tile mt-7 h-11 w-11"><s.icon className="h-5 w-5" /></span>
              <h3 className="font-display mt-4 text-lg font-semibold text-fg">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
