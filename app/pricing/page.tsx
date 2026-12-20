"use client";

import * as React from "react";
import { Check, Minus } from "lucide-react";
import { comparisonRows, packages, pricingNotes } from "@/data/pricing";
import { PageHero } from "@/components/page/page-hero";
import { SectionHead } from "@/components/page/section-head";
import { Accordion } from "@/components/ui/accordion";
import { PackageGrid, CurrencyToggle, type Currency } from "@/components/sections/packages";
import { CTABannerSection } from "@/components/sections/cta-banner";
import { cn } from "@/lib/utils";

const pricingFaq = [
  { question: "How do payments work?", answer: pricingNotes.paymentTerms },
  { question: "What isn't included in the price?", answer: pricingNotes.thirdPartyNotice },
  { question: "What does the AI assistant cost after the included months?", answer: pricingNotes.aiNotice },
  { question: "What do you guarantee?", answer: pricingNotes.guaranteeNotice },
  {
    question: "Can I start with Launch and upgrade later?",
    answer:
      "Yes. Many shops start with Launch and move to Grow when orders pick up. You only pay the difference for the new work — nothing you already have is rebuilt."
  },
  {
    question: "My needs don't fit any package. What then?",
    answer:
      "Tell us what you need on WhatsApp or the contact form. Bigger or unusual projects go under Scale with a fixed quote after a free planning call."
  }
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-4 w-4 text-accent" aria-label="Included" />;
  if (value === false) return <Minus className="mx-auto h-4 w-4 text-muted-2" aria-label="Not included" />;
  return <span className="text-sm text-fg">{value}</span>;
}

export default function PricingPage() {
  const [currency, setCurrency] = React.useState<Currency>("BDT");

  return (
    <>
      <PageHero
        label="Pricing"
        meta="Fixed price · No hidden fees"
        title={["Three packages.", "No"]}
        accent="surprises."
        intro="Every service we offer sits inside one of these three. Fixed price, agreed in writing before we start."
      >
        <CurrencyToggle currency={currency} onChange={setCurrency} />
      </PageHero>

      <section className="border-t border-line bg-ink-alt py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <PackageGrid currency={currency} detailed />
        </div>
      </section>

      {/* Comparison */}
      <section className="border-t border-line py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead title="Side by side." intro="The same three packages, compared line by line." />

          <div className="mt-12 overflow-x-auto rounded-[1.5rem] border border-line">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-surface/60">
                  <th className="px-6 py-5 text-sm font-medium text-muted">What you get</th>
                  {packages.map((p) => (
                    <th key={p.id} className="px-6 py-5 text-center">
                      <div className={cn("font-display text-lg font-semibold", p.popular ? "text-accent" : "text-fg")}>
                        {p.name}
                      </div>
                      <div className="mt-0.5 text-xs font-normal text-muted">
                        {currency === "BDT" ? p.priceBDT : p.priceUSD}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-0">
                    <td className="px-6 py-4 text-sm text-muted">{row.label}</td>
                    {row.values.map((v, i) => (
                      <td key={i} className={cn("px-6 py-4 text-center", packages[i].popular && "bg-accent/[0.04]")}>
                        <Cell value={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Fine print */}
      <section className="border-t border-line bg-ink-alt py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead title="The fine" accent="print." stacked />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={pricingFaq} />
          </div>
        </div>
      </section>

      <CTABannerSection line1="Not sure which" line2="one fits?" accent="Ask us." />
    </>
  );
}
