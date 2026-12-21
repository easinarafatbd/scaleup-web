"use client";

import * as React from "react";
import {
  ArrowRight,
  BadgeCheck,
  KeyRound,
  Rocket,
  UserRound,
  Bot,
  Check,
  CreditCard,
  MessageCircle,
  PackageCheck,
  Play,
  ShieldCheck,
  Truck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { brandLogos, type BrandLogoId } from "@/components/brand/logos";
import { getWhatsAppUrl, heroVideo } from "@/data/site";
import { studioFacts } from "@/data/stats";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const heroChips = [
  { icon: Bot, label: "Bangla AI assistant" },
  { icon: CreditCard, label: "bKash & Nagad" },
  { icon: Truck, label: "Steadfast & Pathao" },
  { icon: ShieldCheck, label: "Fake-order check" }
];

type Floater = {
  logo: BrandLogoId | "bkash" | "nagad";
  pos: string; // absolute position classes
  big?: boolean;
  r: number; // tilt in degrees
  d: number; // float duration
  delay: number;
};

// Left: where customers talk and pay. Right: the AI and ad tools we connect.
const floaters: Floater[] = [
  { logo: "messenger", pos: "left-[7%] top-[20%]", big: true, r: -8, d: 6.5, delay: 0 },
  { logo: "whatsapp", pos: "left-[15%] top-[42%]", r: 6, d: 7.5, delay: 1.2 },
  { logo: "bkash", pos: "left-[5%] top-[60%]", big: true, r: -5, d: 6.2, delay: 0.6 },
  { logo: "nagad", pos: "left-[14%] top-[80%]", r: 8, d: 8, delay: 2 },
  { logo: "claude", pos: "right-[7%] top-[20%]", big: true, r: 8, d: 7, delay: 0.4 },
  { logo: "gemini", pos: "right-[15%] top-[42%]", r: -6, d: 6.4, delay: 1.6 },
  { logo: "meta", pos: "right-[5%] top-[60%]", big: true, r: 5, d: 7.8, delay: 0.9 },
  { logo: "google", pos: "right-[14%] top-[80%]", r: -8, d: 6.8, delay: 2.4 }
];

function FloaterLogo({ logo }: { logo: Floater["logo"] }) {
  if (logo === "bkash") {
    return <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-[#E2136E]">bKash</span>;
  }
  if (logo === "nagad") {
    return <span className="font-display text-[14px] font-bold tracking-[-0.02em] text-[#EC1C24]">Nagad</span>;
  }
  const b = brandLogos[logo];
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={b.title} fill={b.hex} className="h-1/2 w-1/2">
      <path d={b.path} />
    </svg>
  );
}

/** Real logos of the tools we connect, floating beside the headline (xl screens only). */
function HeroFloaters() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden xl:block">
      {floaters.map((f, i) => (
        <span key={f.logo} className={cn("rise-in absolute", f.pos)} style={{ animationDelay: `${0.4 + i * 0.07}s` }}>
          <span
            className={cn(
              "float-icon flex items-center justify-center border border-line bg-surface shadow-[0_18px_40px_-18px_rgba(15,35,95,0.35)]",
              f.big ? "h-[4.75rem] w-[4.75rem] rounded-[1.4rem]" : "h-16 w-16 rounded-2xl"
            )}
            style={{ "--r": `${f.r}deg`, "--d": `${f.d}s`, "--delay": `-${f.delay}s` } as React.CSSProperties}
          >
            <FloaterLogo logo={f.logo} />
          </span>
        </span>
      ))}
    </div>
  );
}

/** Homepage hero: centred, white, one bright blue gradient. */
export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
      <div aria-hidden className="soft-glow pointer-events-none -z-10" />
      <div aria-hidden className="bg-hairline-grid pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <div className="pointer-events-none absolute inset-0 -z-10 mx-auto max-w-[1440px]">
        <HeroFloaters />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
        <div className="rise-in inline-flex items-center gap-2 rounded-full border border-accent/20 bg-surface px-1.5 py-1.5 pr-4 text-xs text-muted shadow-[var(--card-shadow)]">
          <span className="rounded-full bg-brand-gradient px-2.5 py-0.5 text-[11px] font-medium text-white">New</span>
          Bangla AI assistant for Facebook shops
        </div>

        <h1 className="rise-in rise-in-1 font-display mt-7 text-[clamp(2.6rem,6.4vw,5.4rem)] font-bold leading-[1.02] text-fg">
          Stop losing orders
          <br />
          in your <span className="serif-accent">inbox.</span>
        </h1>

        <p className="rise-in rise-in-2 mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          We build your website or online store, connect bKash and courier, and add an AI assistant
          that replies in Bangla on Messenger and WhatsApp — so every customer gets an answer in
          seconds and every order is booked.
        </p>

        <div className="rise-in rise-in-3 mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/pricing" variant="primary" size="lg">
            See the 3 packages <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            href={getWhatsAppUrl("Hi ScaleUp Web! I sell on Facebook and want to talk about a website / automation.")}
            isExternal
            variant="secondary"
            size="lg"
          >
            <MessageCircle className="h-4 w-4" /> Talk on WhatsApp
          </Button>
        </div>

        <ul className="rise-in rise-in-4 mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {heroChips.map((c) => (
            <li
              key={c.label}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[13px] text-fg shadow-[var(--card-shadow)]"
            >
              <c.icon className="h-4 w-4 text-accent" />
              {c.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Video under the hero                                                */
/* ------------------------------------------------------------------ */

const factIcons: Record<string, typeof Check> = {
  shipped: Rocket,
  price: BadgeCheck,
  own: KeyRound,
  direct: UserRound
};

/** Big centred explainer video. Shows a "coming soon" frame until heroVideo.src is set. */
export function VideoShowcase() {
  return (
    <section className="relative px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="mx-auto max-w-5xl">
        {/* Gradient frame */}
        <div className="rounded-[2rem] bg-brand-gradient p-[3px] shadow-[0_40px_100px_-40px_rgba(37,99,235,0.55)]">
          <div className="overflow-hidden rounded-[calc(2rem-3px)] bg-surface">
            {heroVideo.src ? (
              <video
                className="aspect-video w-full bg-black"
                src={heroVideo.src}
                poster={heroVideo.poster || undefined}
                controls
                playsInline
                preload="metadata"
                aria-label={heroVideo.title}
              />
            ) : (
              <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-5 bg-brand-soft px-6 text-center">
                <div aria-hidden className="bg-hairline-grid absolute inset-0 opacity-60" />
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-gradient text-white shadow-[0_16px_40px_-12px_rgba(37,99,235,0.8)] sm:h-24 sm:w-24">
                  <Play className="ml-1 h-8 w-8 fill-current sm:h-9 sm:w-9" />
                </span>
                <div className="relative">
                  <p className="font-display text-xl font-semibold text-fg sm:text-2xl">{heroVideo.title}</p>
                  <p className="mt-2 text-sm text-muted">Video coming soon · {heroVideo.length}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Honest facts under the video */}
        <dl className="card mx-auto mt-10 grid max-w-5xl grid-cols-1 overflow-hidden rounded-[1.75rem] sm:grid-cols-2 lg:grid-cols-4">
          {studioFacts.map((f, i) => {
            const Icon = factIcons[f.id] ?? Check;
            return (
              <div
                key={f.id}
                className={cn(
                  "group relative flex items-center gap-4 px-6 py-6 transition-colors duration-300 hover:bg-ink-alt",
                  i > 0 && "border-t border-line sm:border-t-0",
                  i % 2 === 1 && "sm:border-l sm:border-line",
                  i > 1 && "sm:border-t lg:border-t-0",
                  i > 0 && "lg:border-l lg:border-line"
                )}
              >
                <span className="icon-tile h-12 w-12 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-display text-[1.9rem] font-bold leading-none tracking-[-0.03em] text-gradient-brand">{f.value}</dd>
                  <dd className="mt-1.5 text-[13px] leading-snug text-muted">{f.label}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Order demo (used in the AI section)                                 */
/* ------------------------------------------------------------------ */

type Bubble =
  | { kind: "in" | "out"; text: string }
  | { kind: "event"; icon: "check" | "shield" | "parcel"; text: string };

const script: Bubble[] = [
  { kind: "in", text: "Bhai, black hoodie ta L size ase? Dam koto?" },
  { kind: "out", text: "Ji ase! Black hoodie (L) ৳1,250. Dhakar moddhe delivery ৳70. Order korben?" },
  { kind: "in", text: "Hae. Mirpur 10, 017XX-XXXXXX" },
  { kind: "event", icon: "check", text: "Order #1043 created · ৳1,320" },
  { kind: "event", icon: "shield", text: "Customer check · 6 delivered, 0 returned" },
  { kind: "event", icon: "parcel", text: "Steadfast parcel booked automatically" }
];

const eventIcon = { check: Check, shield: ShieldCheck, parcel: PackageCheck };

export function OrderDemo() {
  const [shown, setShown] = React.useState(1);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setShown(script.length), 0);
      return () => clearTimeout(t);
    }
    // Reveal one step at a time, then pause and start over.
    const id = setInterval(() => setShown((n) => (n >= script.length + 3 ? 1 : n + 1)), 1300);
    return () => clearInterval(id);
  }, []);

  const visible = script.slice(0, Math.min(shown, script.length));
  const typing = shown < script.length && script[shown]?.kind === "out";

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="card overflow-hidden rounded-[1.75rem]">
        <div className="flex items-center gap-3 border-b border-line bg-brand-gradient px-5 py-4 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
            <Bot className="h-[18px] w-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium">Your shop · AI assistant</div>
            <div className="flex items-center gap-1.5 text-xs text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Replies in seconds, 24/7
            </div>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em]">
            Messenger
          </span>
        </div>

        <div className="flex h-[340px] flex-col justify-end gap-2.5 bg-ink-alt px-4 py-5 sm:h-[360px]">
          {visible.map((b, i) =>
            b.kind === "event" ? (
              <EventRow key={i} icon={b.icon} text={b.text} />
            ) : (
              <div
                key={i}
                className={cn(
                  "bubble max-w-[82%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-snug",
                  b.kind === "in"
                    ? "self-start rounded-bl-md border border-line bg-surface text-fg"
                    : "self-end rounded-br-md bg-brand-gradient text-white"
                )}
              >
                {b.text}
              </div>
            )
          )}
          {typing && (
            <div className="bubble flex gap-1 self-end rounded-2xl rounded-br-md bg-accent/80 px-4 py-3">
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white" />
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white" />
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white" />
            </div>
          )}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted-2">Example of a Grow package setup · demo data</p>
    </div>
  );
}

function EventRow({ icon, text }: { icon: keyof typeof eventIcon; text: string }) {
  const Icon = eventIcon[icon];
  return (
    <div className="bubble flex items-center gap-2.5 self-center rounded-full border border-success/25 bg-success/10 px-3.5 py-1.5 text-xs text-success">
      <Icon className="h-3.5 w-3.5" />
      {text}
    </div>
  );
}
