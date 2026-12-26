"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { submitLead } from "@/app/actions/submit-lead";
import { shopKinds, type ShopKind } from "@/data/free-demo";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export const field =
  "mt-1.5 h-[52px] w-full rounded-xl border border-line-strong bg-surface px-4 text-lg text-fg outline-none transition-colors placeholder:text-muted-2 focus:border-accent aria-[invalid=true]:border-red-500";

const toLatin = (s: string) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
export const cleanPhone = (s: string) => toLatin(s).replace(/[^\d+]/g, "");
export const phoneOk = (s: string) => /^(\+?88)?01[3-9]\d{8}$/.test(s) || /^\+\d{9,15}$/.test(s);

/** The free demo request. It goes straight to the "Free demo" section of ScaleUp Admin. */
export function DemoForm({ open, onClose, shop, kind }: { open: boolean; onClose: () => void; shop: string; kind: ShopKind }) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const [state, setState] = React.useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = React.useState<{ field?: string; text: string } | null>(null);

  React.useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      d.querySelector<HTMLElement>("#demo-title")?.focus();
    }
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const phone = cleanPhone(get("phone"));
    if (!get("name")) return setError({ field: "name", text: "আপনার নামটা লেখেন।" });
    if (!phoneOk(phone)) return setError({ field: "phone", text: "নম্বরটা ঠিক নেই। ১১ সংখ্যার মোবাইল নম্বর দেন, যেমন ০১৭১২৩৪৫৬৭৮।" });
    if (!get("shop")) return setError({ field: "shop", text: "দোকানের নামটা লেখেন।" });
    setError(null);
    setState("sending");
    const r = await submitLead({
      form: "demo",
      name: get("name"),
      phone,
      business: get("shop"),
      facebook: get("page"),
      service: shopKinds[get("kind") as ShopKind]?.label ?? "",
      company: get("company")
    }).catch(() => ({ ok: false as const }));
    if (r.ok) return setState("done");
    setState("idle");
    setError({ text: `এখন জমা নেওয়া গেল না। একটু পরে আবার চাপ দেন, অথবা ফোন দেন ${siteConfig.whatsappDisplay}।` });
  }

  const bad = (k: string) => (error?.field === k ? { "aria-invalid": true, "aria-describedby": "demo-error" } : {});

  return (
    <dialog
      ref={ref}
      onClose={() => {
        if (state === "done") setState("idle");
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="demo-title"
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-[30rem] overflow-y-auto rounded-[1.75rem] bg-ink p-0 text-fg shadow-2xl backdrop:bg-[#081030]/70"
    >
      <div className="relative p-6 sm:p-8">
        <button type="button" onClick={onClose} aria-label="বন্ধ করেন" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg">
          <X className="h-5 w-5" />
        </button>

        {state === "done" ? (
          <div className="py-6 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ffc24b] text-[#0b1533]"><Check className="h-8 w-8" strokeWidth={3} /></span>
            <h2 id="demo-title" className="mt-6 text-3xl font-extrabold leading-snug">পেয়ে গেছি</h2>
            <p className="mx-auto mt-3 max-w-sm text-lg leading-relaxed text-muted">আপনার পেজ আর পণ্য দেখে ডেমো বানাই। কিছু জানার থাকলে আমি ইয়াসিন এই নম্বরে ফোন দিব।</p>
            <button type="button" onClick={onClose} className="mt-7 h-[52px] rounded-full bg-brand-gradient px-8 text-lg font-semibold text-white">ঠিক আছে</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="demo-title" tabIndex={-1} className="pr-10 text-3xl outline-none font-extrabold leading-snug">ফ্রি ডেমো চাই</h2>
            <p className="mt-1 text-lg text-muted">এইটুকু দিলেই হবে।</p>

            <div className="mt-6 space-y-4">
              <label className="block text-base font-semibold">আপনার নাম
                <input name="name" autoComplete="name" maxLength={80} className={field} {...bad("name")} />
              </label>
              <label className="block text-base font-semibold">মোবাইল নম্বর
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="০১৭১২৩৪৫৬৭৮" className={field} {...bad("phone")} />
              </label>
              <label className="block text-base font-semibold">দোকানের নাম
                <input key={shop} name="shop" defaultValue={shop} autoComplete="organization" maxLength={80} className={field} {...bad("shop")} />
              </label>
              <fieldset>
                <legend className="text-base font-semibold">কী বেচেন?</legend>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {[...Object.entries(shopKinds).map(([id, k]) => [id, k.label]), ["other", "অন্য কিছু"]].map(([id, label]) => (
                    <label key={id} className="cursor-pointer rounded-full border border-line-strong px-4 py-2 text-base font-medium transition-colors has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-accent-ink has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent/60">
                      <input key={kind} type="radio" name="kind" value={id} defaultChecked={id === kind} className="sr-only" />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="block text-base font-semibold">ফেসবুক পেজের লিংক <span className="font-normal text-muted">(থাকলে)</span>
                <input name="page" inputMode="url" maxLength={300} placeholder="facebook.com/apnarpage" className={field} />
              </label>
              <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0" />
            </div>

            <p id="demo-error" role="alert" className={cn("text-base font-medium text-red-600", error && "mt-4")}>{error?.text}</p>
            <button type="submit" disabled={state === "sending"} className="mt-5 h-14 w-full rounded-full bg-brand-gradient text-lg font-semibold text-white shadow-[0_10px_28px_-10px_rgba(37,99,235,0.75)] transition-transform active:scale-[0.98] disabled:opacity-60">
              {state === "sending" ? "জমা হচ্ছে…" : "ফ্রি ডেমোর জন্য জমা দেন"}
            </button>
            <p className="mt-3 text-center text-base text-muted">ভালো না লাগলে এক টাকাও না।</p>
          </form>
        )}
      </div>
    </dialog>
  );
}
