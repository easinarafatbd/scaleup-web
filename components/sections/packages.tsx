"use client";

import * as React from "react";
import { ArrowRight, Check } from "lucide-react";
import { packages, type Package } from "@/data/pricing";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type Currency = "BDT" | "USD";

export function CurrencyToggle({ currency, onChange }: { currency: Currency; onChange: (c: Currency) => void }) {
  return (
    <div role="group" aria-label="Currency" className="inline-flex rounded-full border border-line bg-surface p-1">
      {(["BDT", "USD"] as const).map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          aria-pressed={currency === c}
          className={cn(
            "rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200",
            currency === c ? "bg-brand-gradient text-white" : "text-muted hover:text-fg"
          )}
        >
          {c === "BDT" ? "৳ BDT" : "$ USD"}
        </button>
      ))}
    </div>
  );
}

function PackageCard({ pkg, currency, detailed }: { pkg: Package; currency: Currency; detailed?: boolean }) {
  const price = currency === "BDT" ? pkg.priceBDT : pkg.priceUSD;
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[1.75rem] border p-7 transition-colors duration-300 sm:p-8",
        pkg.popular ? "border-transparent bg-surface shadow-[0_30px_80px_-30px_rgba(37,99,235,0.55)] ring-2 ring-accent" : "card card-hover border-line"
      )}
    >
      {pkg.popular && (
        <span className="absolute -top-3 left-7 rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-medium text-white shadow-md">
          Most chosen
        </span>
      )}

      <h3 className="font-display text-2xl font-semibold text-fg">{pkg.name}</h3>
      <p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-muted">{pkg.forWho}</p>

      <div className="mt-6 flex items-baseline gap-2">
        <span className={cn("font-display text-4xl font-bold tracking-[-0.04em]", pkg.popular ? "text-gradient-brand" : "text-fg")}>{price}</span>
      </div>
      <p className="mt-1 text-xs text-muted-2">{pkg.priceNote}</p>

      <div className="mt-5 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-accent/10 px-3 py-1 text-accent">Ready in {pkg.timeline}</span>
        <span className="rounded-full bg-surface-2 px-3 py-1 text-muted">{pkg.support}</span>
      </div>

      <div className="my-7 h-px bg-line" />

      {detailed ? (
        <div className="flex-1 space-y-6">
          {pkg.groups.map((g) => (
            <div key={g.title}>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">{g.title}</div>
              <ul className="mt-3 space-y-2.5">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-snug text-fg">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <ul className="flex-1 space-y-3">
          {pkg.highlights.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-snug text-fg">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-7 text-sm italic leading-relaxed text-muted">“{pkg.outcome}”</p>

      <Button href={pkg.ctaLink} variant={pkg.popular ? "primary" : "secondary"} size="md" className="mt-6 w-full">
        {pkg.ctaText} <ArrowRight className="h-4 w-4" />
      </Button>
    </article>
  );
}

/** The three package cards. `detailed` shows the full grouped list (pricing page). */
export function PackageGrid({ currency, detailed }: { currency: Currency; detailed?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-5">
      {packages.map((p) => (
        <PackageCard key={p.id} pkg={p} currency={currency} detailed={detailed} />
      ))}
    </div>
  );
}
