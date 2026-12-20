"use client";

import * as React from "react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Button } from "@/components/ui/button";
import { siteConfig, getWhatsAppUrl } from "@/data/site";
import { cn } from "@/lib/utils";

/** Live Dhaka time + whether we're inside working hours (10:00–22:00). */
function useDhakaStatus() {
  const [now, setNow] = React.useState<{ time: string; open: boolean } | null>(null);
  React.useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => {
      const time = fmt.format(new Date());
      const h = Number(time.slice(0, 2));
      setNow({ time, open: h >= 10 && h < 22 });
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** Closing call to action used at the bottom of most pages. */
export function CTABannerSection({
  line1 = "Ready to stop",
  line2 = "losing",
  accent = "orders?"
}: {
  /** No longer displayed; kept so existing pages compile. */
  index?: string;
  eyebrow?: string;
  line1?: string;
  line2?: string;
  accent?: string;
} = {}) {
  const status = useDhakaStatus();

  return (
    <section className="relative isolate overflow-hidden border-t border-line py-24 sm:py-32">
      <div aria-hidden className="soft-glow pointer-events-none -z-10" />

      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <SplitReveal
          as="h2"
          className="font-display text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[1] text-fg"
          lines={[
            <span key="l1">{line1}</span>,
            <span key="l2">
              {line2} <span className="serif-accent text-accent">{accent}</span>
            </span>
          ]}
        />
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">
          Get a free audit of your page or website. We reply within a day with what to fix first — even if
          you don&apos;t hire us.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/free-audit" variant="primary" size="lg">
            Get a free audit <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            href={getWhatsAppUrl("Hi ScaleUp Web! I would like to talk about my business.")}
            isExternal
            variant="secondary"
            size="lg"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp {siteConfig.whatsappDisplay}
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted">
          <a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex items-center gap-2 hover:text-fg">
            <Mail className="h-4 w-4" /> {siteConfig.contactEmail}
          </a>
          {status && (
            <span className="inline-flex items-center gap-2">
              <span className={cn("h-1.5 w-1.5 rounded-full", status.open ? "bg-success" : "bg-muted-2")} />
              {status.open ? `Online now · Dhaka ${status.time}` : `Back at 10 AM · Dhaka ${status.time}`}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
