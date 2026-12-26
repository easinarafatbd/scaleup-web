"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { BellRing, Check, Play, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoForm } from "@/components/offer/demo-form";
import { NightEyes } from "@/components/offer/night-eyes";
import { ShopPhone } from "@/components/offer/shop-phone";
import { plans, questions, shopKinds, steps, tipVideos, type ShopKind } from "@/data/free-demo";
import { siteConfig } from "@/data/site";
import { founderData } from "@/data/team";
import { cn } from "@/lib/utils";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const h2 = "text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.2] tracking-[-0.015em] text-fg text-balance";

export function FreeDemoPage() {
  const [typed, setTyped] = React.useState("");
  const [kind, setKind] = React.useState<ShopKind>("cloth");
  const [orders, setOrders] = React.useState<string[]>([]);
  const own = typed.trim();
  const shop = own || "আপনার দোকান";

  const [formOpen, setFormOpen] = React.useState(false);
  const cta = (cls?: string) => (
    <Button type="button" data-track="demo-open" onClick={() => setFormOpen(true)} variant="primary" size="lg" className={cn("text-[17px]", cls)}>
      ফ্রি ডেমো চাই
    </Button>
  );

  return (
    <>
      {/* ---------------- Hero: write your shop's name, see your shop ---------------- */}
      <section className="relative isolate overflow-hidden pb-20 pt-28 sm:pt-36">
        <div aria-hidden className="soft-glow pointer-events-none -z-10" />
        <div className={cn(wrap, "grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-8")}>
          <div>
            <h1 className="text-[clamp(1.9rem,8.9vw,2.9rem)] lg:text-[clamp(3rem,4.7vw,4.2rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-fg">
              দোকানের নাম লেখেন।
              <br />
              ওয়েবসাইট দেখেন।
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              এটা নমুনা। ভালো লাগলে আপনার নিজের পণ্যের ছবি দিয়ে আসল ডেমো বানিয়ে দেই, একদম ফ্রি।
            </p>

            <div className="mt-8 max-w-xl">
              <label htmlFor="shop-name" className="text-base font-semibold text-fg">আপনার দোকানের নাম</label>
              <input
                id="shop-name"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                maxLength={28}
                autoComplete="off"
                placeholder="যেমন: মায়ের দোয়া ফ্যাশন"
                className="mt-2 h-16 w-full rounded-2xl border-2 border-accent/35 bg-surface px-5 text-xl font-semibold text-fg shadow-[0_18px_40px_-26px_rgba(37,99,235,0.7)] outline-none transition-colors placeholder:font-normal placeholder:text-muted-2 focus:border-accent"
              />
              <fieldset className="mt-5">
                <legend className="text-base font-semibold text-fg">কী বেচেন?</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(Object.keys(shopKinds) as ShopKind[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      data-track="demo-kind"
                      data-track-label={shopKinds[id].label}
                      aria-pressed={kind === id}
                      onClick={() => setKind(id)}
                      className={cn(
                        "h-11 rounded-full border px-5 text-base font-medium transition-colors",
                        kind === id ? "border-accent bg-accent text-accent-ink" : "border-line-strong bg-surface text-fg hover:border-accent/50"
                      )}
                    >
                      {shopKinds[id].label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="mt-8 hidden flex-wrap items-center gap-x-6 gap-y-3 lg:flex">
              {cta()}
              <p className="text-base text-muted">ভালো না লাগলে এক টাকাও না।</p>
            </div>
          </div>

          <div className="relative">
            <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(560px,125%)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 transition-colors duration-500 [html.dark_&]:opacity-25" style={{ background: shopKinds[kind].tint }} />
            <ShopPhone name={shop} kind={kind} cart={orders.length} onOrder={(i) => setOrders((o) => [...o, i])} />
            <div aria-live="polite" className="pointer-events-none absolute inset-x-0 -bottom-8 flex justify-center">
              {orders.length > 0 && (
                <div key={orders.length} className="rise-in flex items-center gap-3 rounded-2xl border border-line bg-surface py-3 pl-3 pr-5 shadow-[0_24px_50px_-20px_rgba(15,35,95,0.5)]">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#ffc24b] text-[#0b1533]"><BellRing className="h-5 w-5" /></span>
                  <span className="text-[15px] leading-snug text-fg">
                    <b className="block">আপনার মোবাইলে: নতুন অর্ডার</b>
                    {orders[orders.length - 1]}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 lg:hidden">
            {cta("w-full max-w-sm")}
            <p className="text-base text-muted">ভালো না লাগলে এক টাকাও না।</p>
          </div>
        </div>
      </section>

      {/* ---------------- 2 AM ---------------- */}
      <section className="px-2 sm:px-4">
        <div className="mx-auto max-w-[1500px] overflow-hidden rounded-[2.2rem] bg-[linear-gradient(160deg,#081030_0%,#0f2a94_70%,#2563eb_120%)] py-16 text-white sm:rounded-[3rem] sm:py-24">
          <div className={wrap}>
            <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
              <h2 className={cn(h2, "max-w-3xl !text-white")}>দোকানের এমন একজন কর্মচারী, যে ঘুমায় না</h2>
              <NightEyes className="w-36 shrink-0 sm:w-52" />
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
              রাত ২টা ১৪। একজন কাস্টমার আপনার বিজ্ঞাপন দেখে একটা জিনিস পছন্দ করলো। এরপর কী হয়?
            </p>

            <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="text-2xl font-bold">শুধু পেজ থাকলে</h3>
                <ul className="mt-5 space-y-3 text-[17px] leading-snug">
                  <Line at="রাত ২:১৪" side="in">এটা কি আছে? দাম কত?</Line>
                  <Line at="রাত ২:৪০" side="in">আপু আছেন?</Line>
                  <Line at="সকাল ১০:০৫" side="out">জ্বি আছে, ১,৮৫০ টাকা</Line>
                  <Line at="সকাল ১১:৩০" side="in">অন্য জায়গা থেকে নিয়ে ফেলছি</Line>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold">নিজের ওয়েবসাইট থাকলে</h3>
                <ol className="mt-5 space-y-3 text-[17px] leading-snug">
                  {[
                    ["রাত ২:১৪", "ছবি, দাম, সাইজ সব সামনেই আছে"],
                    ["রাত ২:১৬", "নাম, ঠিকানা, নম্বর নিজেই লিখলো"],
                    ["রাত ২:১৭", "অর্ডার হয়ে গেল"]
                  ].map(([at, t]) => (
                    <li key={at} className="flex items-center gap-4 rounded-2xl bg-white/10 px-5 py-4">
                      <Check className="h-5 w-5 shrink-0 text-[#ffc24b]" aria-hidden />
                      <span className="flex-1">{t}</span>
                      <span className="shrink-0 text-sm text-white/65">{at}</span>
                    </li>
                  ))}
                  <li className="flex items-center gap-4 rounded-2xl bg-[#ffc24b] px-5 py-4 font-bold text-[#0b1533]">
                    <BellRing className="h-5 w-5 shrink-0" aria-hidden />
                    <span className="min-w-0 flex-1">সকালে মোবাইলে দেখেন: {shop}, ১টা নতুন অর্ডার</span>
                  </li>
                </ol>
              </div>
            </div>
            <p className="mt-10 text-sm text-white/60">বোঝানোর জন্য বানানো উদাহরণ, কোনো কাস্টমারের আসল কথা না।</p>
          </div>
        </div>
      </section>

      {/* ---------------- How the free demo works ---------------- */}
      <section className="py-20 sm:py-28">
        <div className={cn(wrap, "grid gap-12 lg:grid-cols-[0.8fr_1.2fr]")}>
          <div>
            <h2 className={h2}>ডেমো পেতে কী করতে হবে?</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">আপনার কাজ একটা ছোট ফর্ম। বাকিটা আমাদের।</p>
            {cta("mt-8")}
          </div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-6 pb-10 last:pb-0">
                {i < steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-7 top-14 w-0.5 -translate-x-1/2 bg-accent/20" />}
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-gradient text-2xl font-extrabold leading-none text-white">{(i + 1).toLocaleString("bn-BD")}</span>
                <div className="pt-2">
                  <h3 className="text-2xl font-bold leading-snug text-fg">{s.title}</h3>
                  <p className="mt-2 max-w-lg text-lg leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- Price after the demo ---------------- */}
      <section className="bg-ink-alt py-20 sm:py-28">
        <div className={wrap}>
          <h2 className={h2}>ডেমো পছন্দ হলে খরচ কত?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">দাম আগেই বলা থাকে, শুরুর আগে লিখে দেই। ডোমেইন আর হোস্টিংয়ের খরচ আলাদা, সেটাও আগেই জানাই।</p>
          <div className="mt-10 border-t border-line-strong">
            {plans.map((p) => (
              <div key={p.id} className={cn("grid gap-x-8 gap-y-2 border-b border-line-strong py-7 md:grid-cols-[1.1fr_1.5fr_auto] md:items-center", p.popular && "-mx-4 rounded-3xl border-transparent bg-brand-soft px-4 sm:-mx-6 sm:px-6")}>
                <div>
                  <h3 className="text-xl font-bold leading-snug text-fg">{p.who}</h3>
                  <p className="mt-1 text-base text-muted">{p.name} প্যাকেজ, সময় {p.time}</p>
                </div>
                <p className="text-lg leading-relaxed text-fg/85">{p.gets}{p.note && <span className="block text-base text-muted">{p.note}</span>}</p>
                <p className="text-3xl font-extrabold text-fg md:text-right">{p.price}{p.from && <span className="text-lg font-medium text-muted"> থেকে</span>}</p>
              </div>
            ))}
          </div>
          <Link href="/pricing" className="mt-6 inline-block text-lg font-medium text-accent underline-offset-4 hover:underline">প্যাকেজে আর কী কী আছে দেখেন</Link>
        </div>
      </section>

      {/* ---------------- Questions + who you talk to ---------------- */}
      <section className="py-20 sm:py-28">
        <div className={cn(wrap, "grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20")}>
          <div>
            <h2 className={h2}>মনে যে প্রশ্নগুলো আসে</h2>
            <div className="mt-8 border-t border-line-strong">
              {questions.map((x, i) => (
                <details key={x.q} open={i === 0} className="group border-b border-line-strong">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-semibold leading-snug text-fg [&::-webkit-details-marker]:hidden">
                    {x.q}
                    <Plus className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden />
                  </summary>
                  <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted">{x.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Image src={founderData.photo} alt="ইয়াসিন আরাফাত" width={480} height={560} className="aspect-[5/5] w-full max-w-sm rounded-[2rem] object-cover object-[55%_25%]" />
            <h3 className="mt-6 text-2xl font-bold text-fg">কথা হবে সরাসরি আমার সাথে</h3>
            <p className="mt-2 max-w-sm text-lg leading-relaxed text-muted">আমি ইয়াসিন। আপনার ডেমো আমি নিজে দেখে পাঠাই, পরে কিছু লাগলেও আমাকেই পাবেন।</p>
            {cta("mt-6")}
          </div>
        </div>
      </section>

      {/* ---------------- Videos, last ---------------- */}
      <section className="bg-ink-alt py-20 sm:py-28">
        <div className={cn(wrap, "lg:grid lg:grid-cols-[1fr_2.1fr] lg:gap-14")}>
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div>
              <h2 className={h2}>ব্যবসার কথা, এক মিনিটে</h2>
              <p className="mt-4 text-lg text-muted">এক ভিডিওতে একটা সমস্যা, একটা সমাধান।</p>
            </div>
            <Button href={siteConfig.socials.facebook} isExternal variant="secondary" size="lg" className="self-start text-base">পেজ ফলো দিয়ে রাখেন</Button>
          </div>
          <div className="-mx-5 mt-10 flex snap-x lg:mt-0 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:px-0">
            {tipVideos.map((v) => <TipVideo key={v.id} {...v} />)}
          </div>
        </div>
      </section>
      <DemoForm open={formOpen} onClose={() => setFormOpen(false)} shop={own} kind={kind} />
    </>
  );
}

function Line({ at, side, children }: { at: string; side: "in" | "out"; children: React.ReactNode }) {
  return (
    <li className={cn("flex flex-col", side === "out" ? "items-end" : "items-start")}>
      <span className={cn("max-w-[85%] rounded-[1.3rem] px-5 py-3", side === "out" ? "rounded-br-md bg-[#3b82f6]" : "rounded-bl-md bg-white text-[#0b1533]")}>{children}</span>
      <span className="mt-1 px-2 text-sm text-white/60">{at}</span>
    </li>
  );
}

/** A poster until it is tapped, so no video is downloaded before that. */
function TipVideo({ id, title, len }: { id: number; title: string; len: string }) {
  const [on, setOn] = React.useState(false);
  return (
    <figure className="w-[70vw] max-w-[300px] shrink-0 snap-center md:w-auto md:max-w-none">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-[#0f2a94]">
        {on ? (
          <video src={`/video/tip-${id}.mp4`} poster={`/video/tip-${id}.webp`} controls autoPlay playsInline aria-label={title} className="h-full w-full object-cover" />
        ) : (
          <button type="button" data-track="video" data-track-label={title} onClick={() => setOn(true)} aria-label={`ভিডিও চালান: ${title}`} className="group absolute inset-0">
            <Image src={`/video/tip-${id}.webp`} alt="" fill sizes="(min-width:768px) 320px, 70vw" className="object-cover" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-accent shadow-xl transition-transform group-hover:scale-110">
              <Play className="ml-1 h-7 w-7 fill-current" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 text-lg font-semibold leading-snug text-fg">{title}<span className="block text-base font-normal text-muted">{len}</span></figcaption>
    </figure>
  );
}
