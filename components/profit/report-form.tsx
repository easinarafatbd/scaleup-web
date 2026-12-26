"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { submitLead } from "@/app/actions/submit-lead";
import { cleanPhone, field, phoneOk } from "@/components/offer/demo-form";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/** Asks for the free page report. The shop's numbers go along only when the owner ticks the box. */
export function ReportForm({ open, onClose, summary }: { open: boolean; onClose: () => void; summary: string }) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const [state, setState] = React.useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = React.useState<{ field?: string; text: string } | null>(null);

  React.useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      d.querySelector<HTMLElement>("#report-title")?.focus();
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
    if (!get("page")) return setError({ field: "page", text: "পেজের নাম বা লিংক দেন, নাহলে রিপোর্ট বানানো যায় না।" });
    setError(null);
    setState("sending");
    const link = /[./]/.test(get("page"));
    const r = await submitLead({
      form: "report",
      name: get("name"),
      phone,
      business: link ? "" : get("page"),
      facebook: link ? get("page") : "",
      company: get("company"),
      details: f.get("share") ? { numbers: summary } : {}
    }).catch(() => ({ ok: false as const }));
    if (r.ok) return setState("done");
    setState("idle");
    setError({ text: `এখন জমা নেওয়া গেল না। একটু পরে আবার চাপ দেন, অথবা ফোন দেন ${siteConfig.whatsappDisplay}।` });
  }

  const bad = (k: string) => (error?.field === k ? { "aria-invalid": true, "aria-describedby": "report-error" } : {});

  return (
    <dialog
      ref={ref}
      onClose={() => {
        if (state === "done") setState("idle");
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="report-title"
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-[30rem] overflow-y-auto rounded-[1.75rem] bg-ink p-0 text-fg shadow-2xl backdrop:bg-[#081030]/70"
    >
      <div className="relative p-6 sm:p-8">
        <button type="button" onClick={onClose} aria-label="বন্ধ করেন" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg">
          <X className="h-5 w-5" />
        </button>
        {state === "done" ? (
          <div className="py-6 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ffc24b] text-[#0b1533]"><Check className="h-8 w-8" strokeWidth={3} /></span>
            <h2 id="report-title" className="mt-6 text-3xl font-extrabold leading-snug">পেয়ে গেছি</h2>
            <p className="mx-auto mt-3 max-w-sm text-lg leading-relaxed text-muted">আপনার পেজ দেখে রিপোর্ট বানাই। রেডি হলে আমি ইয়াসিন এই নম্বরে জানাব।</p>
            <button type="button" onClick={onClose} className="mt-7 h-[52px] rounded-full bg-brand-gradient px-8 text-lg font-semibold text-white">ঠিক আছে</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="report-title" tabIndex={-1} className="pr-10 text-3xl font-extrabold leading-snug outline-none">পেজের ফ্রি রিপোর্ট চাই</h2>
            <p className="mt-1 text-lg text-muted">পেজ আর বিজ্ঞাপন দেখে এক পাতায় লিখে দেই, কাস্টমার কোথায় হারাচ্ছে।</p>
            <div className="mt-6 space-y-4">
              <label className="block text-base font-semibold">আপনার নাম
                <input name="name" autoComplete="name" maxLength={80} className={field} {...bad("name")} />
              </label>
              <label className="block text-base font-semibold">মোবাইল নম্বর
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="০১৭১২৩৪৫৬৭৮" className={field} {...bad("phone")} />
              </label>
              <label className="block text-base font-semibold">ফেসবুক পেজের নাম বা লিংক
                <input name="page" maxLength={160} placeholder="facebook.com/apnarpage" className={field} {...bad("page")} />
              </label>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-surface-2 p-4 text-base leading-relaxed">
                <input name="share" type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#2563eb]" />
                <span>আমার হিসাবটাও সাথে পাঠান, রিপোর্ট আরো ঠিক হবে। <span className="text-muted">টিক না দিলে সংখ্যাগুলো যাবে না।</span></span>
              </label>
              <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0" />
            </div>
            <p id="report-error" role="alert" className={cn("text-base font-medium text-red-600", error && "mt-4")}>{error?.text}</p>
            <button type="submit" disabled={state === "sending"} className="mt-5 h-14 w-full rounded-full bg-brand-gradient text-lg font-semibold text-white transition-transform active:scale-[0.98] disabled:opacity-60">
              {state === "sending" ? "জমা হচ্ছে…" : "ফ্রি রিপোর্টের জন্য জমা দেন"}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
