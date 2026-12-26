"use client";

import * as React from "react";
import { Download, Lock, Send, X } from "lucide-react";
import { track } from "@/components/analytics/tracker";
import { Memo } from "@/components/profit/memo";
import { ReportForm } from "@/components/profit/report-form";
import { drawResult } from "@/components/profit/share-image";
import { Button } from "@/components/ui/button";
import { bn, calculate, check, firstFix, gain, rankLevers, taka, usualChange, withChange, type Change, type Field, type Lever, type Numbers, type Problem } from "@/lib/profit";
import { cn } from "@/lib/utils";

const sample: Numbers = { spend: 30000, messages: 1000, orders: 150, returns: 30, price: 1200, cost: 700, returnCost: 120 };
const empty: Record<Field, string> = { spend: "", messages: "", orders: "", returns: "", price: "", cost: "", returnCost: "" };

const questions: { id: Field; label: string; hint?: string; unit: "৳" | "টা"; eg: string }[] = [
  { id: "spend", label: "বিজ্ঞাপনে মোট খরচ", unit: "৳", eg: "৩০,০০০" },
  { id: "messages", label: "মেসেজ এসেছে", hint: "ওয়েবসাইটে অর্ডার আসলে খালি রাখেন", unit: "টা", eg: "১,০০০" },
  { id: "orders", label: "অর্ডার হয়েছে", unit: "টা", eg: "১৫০" },
  { id: "returns", label: "ফেরত এসেছে", unit: "টা", eg: "৩০" },
  { id: "price", label: "একটা পণ্যের বিক্রির দাম", hint: "অনেক পণ্য থাকলে গড় দাম", unit: "৳", eg: "১,২০০" },
  { id: "cost", label: "ওই পণ্যের কেনা দাম", hint: "প্যাকেটের খরচসহ", unit: "৳", eg: "৭০০" },
  { id: "returnCost", label: "একটা ফেরতে কত টাকা যায়", hint: "কুরিয়ার চার্জ আর নষ্ট প্যাকেট", unit: "৳", eg: "১২০" }
];

const fixes: Record<Lever | "price", { title: string; tips: string[] }> = {
  chat: {
    title: "আগে মেসেজের উত্তর ঠিক করেন",
    tips: [
      "নতুন একটা কাস্টমার সেজে নিজের পেজে রাত ১১টায় মেসেজ দেন। উত্তর আসতে কত মিনিট লাগে, লিখে রাখেন।",
      "দাম, সাইজ আর ডেলিভারি চার্জ পোস্টেই লিখে দেন। তাহলে মেসেজে শুধু অর্ডারের কথাই হবে।",
      "যারা দাম শুনে চুপ হয়ে গেছে, পরের দিন তাদের একবার জিজ্ঞেস করেন: \"আপু, সাইজ নিয়ে কোনো সমস্যা ছিল?\""
    ]
  },
  returns: {
    title: "আগে ফেরত কমান",
    tips: [
      "গত ১০টা ফেরতের কারণ লিখে ফেলেন: ফোন ধরেনি, মন বদলেছে, নাকি পণ্য ছবির মতো না।",
      "পার্সেল এলাকায় পৌঁছানোর দিন কাস্টমারকে একটা মেসেজ দেন, যেন ফোনটা ধরে আর টাকা রেডি রাখে।",
      "যার আগে ফেরতের ইতিহাস আছে, তার কাছ থেকে শুধু ডেলিভারি চার্জটা আগে নেন।"
    ]
  },
  ads: {
    title: "আগে বিজ্ঞাপনের খরচ কমান",
    tips: [
      "সব বিজ্ঞাপন পাশাপাশি রাখেন। কোনটায় একটা অর্ডার আনতে সবচেয়ে বেশি খরচ, সেটা আগে বন্ধ করেন।",
      "যে বিজ্ঞাপনটা সবচেয়ে ভালো চলছে, সেটার শুরুর ৩ সেকেন্ড বদলে আরেকটা বানান।",
      "যারা আগে কিনেছে, তাদের নতুন পণ্যের কথা জানান। তাদের আনতে আবার বিজ্ঞাপনের টাকা লাগে না।"
    ]
  },
  price: {
    title: "আগে দাম আর কেনার খরচ দেখেন",
    tips: [
      "এখন বিজ্ঞাপন একদম ফ্রি হলেও লাভ থাকে না। তাই বিজ্ঞাপন বাড়ানোর আগে এটা ঠিক করেন।",
      "একটার বদলে দুইটার প্যাকেজ বানান। ডেলিভারি একবারই লাগবে, লাভ আসবে দুইটা থেকে।",
      "যে পণ্যে লাভ সবচেয়ে কম, সেটার বিজ্ঞাপন আপাতত বন্ধ রাখেন।"
    ]
  }
};

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const h2 = "text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.25] tracking-[-0.015em] text-fg text-balance";

export function ProfitCheck() {
  const [values, setValues] = React.useState(empty);
  const [numbers, setNumbers] = React.useState<Numbers | null>(null);
  const [problem, setProblem] = React.useState<Problem | null>(null);
  const [change, setChange] = React.useState<Change>(usualChange);
  const [formOpen, setFormOpen] = React.useState(false);
  const memo = React.useRef<HTMLDivElement>(null);

  const n = numbers ?? sample;
  const r = calculate(n);

  function type(id: Field, v: string) {
    const next = { ...values, [id]: v };
    setValues(next);
    if (problem?.field === id) setProblem(null);
    // After the first result it follows every correction.
    if (numbers) {
      const c = check(next);
      if (c.ok) setNumbers(c.n);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const c = check(values);
    if (!c.ok) {
      setProblem(c.problem);
      document.getElementById(`q-${c.problem.field}`)?.focus();
      return;
    }
    setProblem(null);
    setNumbers(c.n);
    setChange(usualChange);
    track("profit-result");
    requestAnimationFrame(() => {
      memo.current?.focus({ preventScroll: true });
      const top = memo.current?.getBoundingClientRect().top ?? 0;
      if (top > innerHeight * 0.45 || top < 0) memo.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  }

  return (
    <>
      <section className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
        <div aria-hidden className="soft-glow pointer-events-none -z-10" />
        <div className={cn(wrap, "grid items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14")}>
          <div>
            <h1 className="text-[clamp(2.2rem,9.5vw,3.2rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-fg lg:text-[clamp(3rem,4.8vw,4.3rem)]">
              বিজ্ঞাপনে লাভ,
              <br />
              না লস?
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">গত এক মাসের ৭টা সংখ্যা লেখেন। আসলে কত টাকা থাকে, সাথে সাথে দেখেন।</p>

            <form onSubmit={submit} noValidate className="mt-8 max-w-2xl">
              <div className="grid items-end gap-x-5 gap-y-5 sm:grid-cols-2">
                {questions.map((q) => {
                  const wrong = problem?.field === q.id;
                  return (
                    <div key={q.id} className={cn(q.id === "spend" && "sm:col-span-2")}>
                      <label htmlFor={`q-${q.id}`} className="text-lg font-semibold text-fg">{q.label}</label>
                      {q.hint && <p id={`h-${q.id}`} className="text-base text-muted">{q.hint}</p>}
                      <div className="relative mt-1.5">
                        <input
                          id={`q-${q.id}`}
                          value={values[q.id]}
                          onChange={(e) => type(q.id, e.target.value)}
                          inputMode="decimal"
                          autoComplete="off"
                          maxLength={14}
                          placeholder={`যেমন ${q.eg}`}
                          aria-invalid={wrong || undefined}
                          aria-describedby={cn(q.hint && `h-${q.id}`, wrong && `e-${q.id}`) || undefined}
                          className="h-14 w-full rounded-xl border border-line-strong bg-surface pl-4 pr-12 text-xl font-semibold tabular-nums text-fg outline-none transition-colors placeholder:text-lg placeholder:font-normal placeholder:text-muted-2 focus:border-accent aria-[invalid=true]:border-red-500"
                        />
                        <span aria-hidden className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-lg text-muted">{q.unit}</span>
                      </div>
                      {wrong && <p id={`e-${q.id}`} role="alert" className="mt-1.5 text-base font-medium text-red-600 [html.dark_&]:text-red-400">{problem!.text}</p>}
                    </div>
                  );
                })}
              </div>
              <Button type="submit" size="lg" className="mt-7 w-full text-lg sm:w-auto sm:px-10">হিসাব দেখেন</Button>
              <p className="mt-4 flex items-start gap-2 text-base leading-relaxed text-muted">
                <Lock aria-hidden className="mt-1 h-4 w-4 shrink-0" />
                হিসাব হয় আপনার ফোনেই। সংখ্যাগুলো আমরা পাই না, জমাও রাখি না।
              </p>
            </form>
          </div>

          <div ref={memo} tabIndex={-1} aria-label={numbers ? "আপনার হিসাব" : "নমুনা হিসাব"} role="region" className="scroll-mt-24 rounded-[2rem] bg-[linear-gradient(150deg,#0f2a94,#2563eb)] px-4 py-10 outline-none sm:px-8 sm:py-12 lg:sticky lg:top-24">
            <Memo n={n} r={r} sample={!numbers} />
            <p className="mx-auto mt-7 max-w-[25rem] text-base leading-relaxed text-white/85">
              {numbers ? "দোকান ভাড়া, বেতন আর অন্য খরচ এখানে ধরা নেই। ফেরত আসা পণ্য আবার বেচা যাবে ধরে হিসাব।" : "এটা বানানো সংখ্যা। আপনারটা লিখলে এখানে আপনার হিসাব আসবে।"}
            </p>
          </div>
        </div>
      </section>

      {numbers && <Answer n={numbers} change={change} setChange={setChange} onReport={() => setFormOpen(true)} />}
      <ReportForm open={formOpen} onClose={() => setFormOpen(false)} summary={numbers ? summary(numbers) : ""} />
    </>
  );
}

const summary = (n: Numbers) =>
  `বিজ্ঞাপন ${taka(n.spend)}, মেসেজ ${n.messages ? bn(n.messages) : "নেই"}, অর্ডার ${bn(n.orders)}, ফেরত ${bn(n.returns)}, দাম ${taka(n.price)}, কেনা ${taka(n.cost)}, প্রতি ফেরতে ক্ষতি ${taka(n.returnCost)}, মাস শেষে ${taka(calculate(n).profit)}`;

function Answer({ n, change, setChange, onReport }: { n: Numbers; change: Change; setChange: (c: Change) => void; onReport: () => void }) {
  const r = calculate(n);
  const fix = firstFix(n);
  const levers = fix === "price" ? [] : rankLevers(n);
  // Levers this shop does not have must not count.
  const active: Change = { chat: levers.includes("chat") ? change.chat : 0, returns: levers.includes("returns") ? change.returns : 0, ads: levers.includes("ads") ? change.ads : 0 };
  const after = calculate(withChange(n, active));

  const rows: Record<Lever, { name: string; from: string; to: string; max: number; step: number; text: string }> = {
    chat: {
      name: "মেসেজ থেকে অর্ডার",
      from: `১০০ জনে ${bn(r.orderRate ?? 0, 1)} জন`,
      to: `${bn((r.orderRate ?? 0) + change.chat, 1)} জন`,
      max: Math.max(1, Math.min(20, Math.floor(100 - (r.orderRate ?? 0)))),
      step: 1,
      text: `১০০ জনে আরো ${bn(change.chat)} জন অর্ডার করলে`
    },
    returns: { name: "ফেরত", from: `১০০টায় ${bn(r.returnRate, 1)}টা`, to: `${bn(r.returnRate * (1 - change.returns / 100), 1)}টা`, max: 90, step: 5, text: `ফেরত ${bn(change.returns)}% কমলে` },
    ads: { name: "বিজ্ঞাপনের খরচ", from: taka(n.spend), to: taka(n.spend * (1 - change.ads / 100)), max: 50, step: 5, text: `একই অর্ডার ${bn(change.ads)}% কম খরচে আসলে` }
  };

  return (
    <>
      <section className="bg-ink-alt py-16 sm:py-24">
        <div className={cn(wrap, "grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16")}>
          {levers.length > 0 ? (
            <div>
              <h2 className={h2}>কোনটা ঠিক করলে কত বাড়বে?</h2>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">দাগটা টেনে দেখেন। এগুলো হিসাব, কথা দেওয়া ফল না।</p>
              <ul className="mt-9 space-y-9">
                {levers.map((l) => {
                  const row = rows[l];
                  const g = gain(n, { [l]: change[l] });
                  return (
                    <li key={l}>
                      <div className="flex items-end justify-between gap-4">
                        <label htmlFor={`s-${l}`} className="text-xl font-bold text-fg">{row.name}
                          <span className="block text-base font-normal text-muted">{row.from} থেকে {row.to}</span>
                        </label>
                        <output htmlFor={`s-${l}`} className="shrink-0 text-2xl font-extrabold tabular-nums text-accent sm:text-3xl">{Math.round(g) > 0 ? "+" : ""}{taka(g)}</output>
                      </div>
                      <input
                        id={`s-${l}`}
                        type="range"
                        min={0}
                        max={row.max}
                        step={row.step}
                        value={Math.min(change[l], row.max)}
                        aria-valuetext={row.text}
                        onChange={(e) => setChange({ ...change, [l]: Number(e.target.value) })}
                        className="mt-3 h-8 w-full cursor-pointer accent-[#2563eb]"
                      />
                    </li>
                  );
                })}
              </ul>
              {levers.length > 1 && (
                <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t-2 border-fg pt-5">
                  <p className="text-xl font-bold text-fg">সব একসাথে হলে মাস শেষে</p>
                  <p aria-live="polite" className="text-3xl font-extrabold tabular-nums text-fg sm:text-4xl">{taka(after.profit)}</p>
                </div>
              )}
            </div>
          ) : (
            <div>
              <h2 className={h2}>প্রতিটা অর্ডারেই টাকা যাচ্ছে</h2>
              <p className="mt-4 max-w-xl text-xl leading-relaxed text-muted">এই দামে আর এই খরচে বিজ্ঞাপন ফ্রি হলেও লাভ থাকে না। অর্ডার বাড়লে লসও বাড়বে।</p>
            </div>
          )}

          <div className="lg:pt-2">
            <h2 className="text-2xl font-extrabold leading-snug text-fg sm:text-3xl">{fixes[fix].title}</h2>
            <ul className="mt-5 space-y-5">
              {fixes[fix].tips.map((t) => <li key={t} className="border-l-4 border-[#ffc24b] pl-4 text-lg leading-relaxed text-fg">{t}</li>)}
            </ul>
            {fix !== "price" && (
              <p className="mt-7 text-lg leading-relaxed text-muted">
                একটা অর্ডার আনতে এখন বিজ্ঞাপনে যায় <strong className="text-fg">{taka(r.adPerOrder)}</strong>। <strong className="text-fg">{taka(r.maxAdPerOrder)}</strong> পার হলে লস শুরু।
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={cn(wrap, "grid items-center gap-12 lg:grid-cols-2 lg:gap-16")}>
          <div>
            <h2 className={h2}>কাস্টমার ঠিক কোথায় হারাচ্ছে?</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">আপনার পেজ আর বিজ্ঞাপন আমি নিজে দেখে এক পাতার রিপোর্ট দেই। ফ্রি, পরে কিছু কিনতে হবে এমন না।</p>
            <Button type="button" size="lg" data-track="profit-report" onClick={onReport} className="mt-7 text-lg">আমার পেজের ফ্রি রিপোর্ট চাই</Button>
          </div>
          <Share n={n} advice={fixes[fix].title} />
        </div>
      </section>
    </>
  );
}

const LINK = "https://scaleupweb.xyz/profit-check";
const INVITE = `বিজ্ঞাপনে মাস শেষে আসলে কত থাকে, ১ মিনিটে দেখা যায়। ফ্রি, লগইন লাগে না: ${LINK}?utm_source=whatsapp&utm_campaign=profit-check`;

function Share({ n, advice }: { n: Numbers; advice: string }) {
  const [pic, setPic] = React.useState<{ url: string; file: File } | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const box = React.useRef<HTMLDivElement>(null);
  const dialog = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    if (!pic) return;
    dialog.current?.showModal();
    return () => URL.revokeObjectURL(pic.url);
  }, [pic]);

  async function make() {
    setBusy(true);
    setFailed(false);
    try {
      const blob = await drawResult(n, calculate(n), advice, getComputedStyle(box.current!).fontFamily);
      const file = new File([blob], "masher-hisab.png", { type: "image/png" });
      setPic({ url: URL.createObjectURL(blob), file });
    } catch {
      setFailed(true);
    }
    setBusy(false);
  }
  const canShare = !!pic && typeof navigator !== "undefined" && !!navigator.canShare?.({ files: [pic.file] });
  const btn = "inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-6 text-lg font-semibold";

  return (
    <div ref={box} className="lg:border-l lg:border-line-strong lg:pl-16">
      <h2 className="text-2xl font-extrabold text-fg sm:text-3xl">ম্যানেজারকে দেখান</h2>
      <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">হিসাবটা একটা ছবি হয়ে যাবে। আরেকজন দোকানদারের কাজে লাগলে শুধু লিংকটাও পাঠাতে পারেন, আপনার হিসাব যাবে না।</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="button" variant="secondary" size="lg" data-track="profit-image" onClick={make} disabled={busy} className="text-lg">{busy ? "বানাচ্ছি…" : "হিসাবের ছবি নেন"}</Button>
        <Button variant="secondary" size="lg" isExternal href={`https://wa.me/?text=${encodeURIComponent(INVITE)}`} data-track="profit-share" className="text-lg">WhatsApp-এ লিংক পাঠান</Button>
      </div>
      {failed && <p role="alert" className="mt-4 text-base font-medium text-red-600">ছবিটা বানানো গেল না। আরেকবার চাপ দেন।</p>}
      <dialog ref={dialog} onClose={() => setPic(null)} onClick={(e) => e.target === dialog.current && dialog.current?.close()} aria-label="হিসাবের ছবি" className="m-auto max-h-[94dvh] w-[calc(100%-1.5rem)] max-w-[25rem] overflow-y-auto rounded-[1.75rem] bg-ink p-5 text-fg backdrop:bg-[#081030]/70">
        {pic && (
          <>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-lg font-bold">আপনার হিসাব</p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="বন্ধ করেন" className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg"><X className="h-5 w-5" /></button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- made in the browser, nothing to optimise */}
            <img src={pic.url} alt="আপনার মাসের হিসাবের ছবি" width={1080} height={1350} className="h-auto w-full rounded-2xl" />
            <div className="mt-4 flex flex-wrap gap-2">
              {canShare && <button type="button" onClick={() => navigator.share({ files: [pic.file] }).catch(() => {})} className={cn(btn, "flex-1 bg-brand-gradient text-white")}><Send className="h-5 w-5" aria-hidden />পাঠান</button>}
              <a href={pic.url} download={pic.file.name} className={cn(btn, "flex-1 border border-line-strong")}><Download className="h-5 w-5" aria-hidden />নামান</a>
            </div>
            <p className="mt-3 text-center text-base text-muted">না নামলে ছবিটা চেপে ধরে সেভ করেন।</p>
          </>
        )}
      </dialog>
    </div>
  );
}
