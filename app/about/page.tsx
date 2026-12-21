import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { studioFacts } from "@/data/stats";
import { techStackList } from "@/data/clients";
import { PageHero } from "@/components/page/page-hero";
import { SectionHead } from "@/components/page/section-head";
import { Reveal } from "@/components/motion/reveal";
import { FounderSection } from "@/components/sections/founder-section";
import { PartnerSection } from "@/components/sections/partner-section";
import { TeamSection } from "@/components/sections/team-section";
import { CTABannerSection } from "@/components/sections/cta-banner";

export const metadata = pageMetadata({
  title: "About Us — Web Development Studio in Dhaka",
  description:
    "Meet ScaleUp Web, the Dhaka studio founded by Easin Arafat: our team, our tech partnership with Next Leaders, and how we build websites, SaaS and AI automation for growing businesses.",
  path: "/about"
});

const principles = [
  {
    title: "Honesty over hype",
    body: "If a simple landing page will beat a costly custom app for your goal, we'll tell you — even if it means a smaller invoice."
  },
  {
    title: "You own everything",
    body: "Code, repositories, hosting, domains and ad accounts are yours. No proprietary lock-in, no holding assets hostage."
  },
  {
    title: "Talk to the builders",
    body: "No account managers in the middle. You talk to the founder and the people actually building your system."
  }
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="The studio"
        meta={`${siteConfig.address.city}, ${siteConfig.address.country} · Web & AI studio`}
        title={["A small studio", "that builds"]}
        accent="real things."
        intro="ScaleUp Web is a web and AI studio in Dhaka. We build websites, online stores and automation for businesses that sell on Facebook — and we run our own live products, so we know what it takes to make software earn money."
      />

      {/* Facts */}
      <section className="border-y border-line bg-ink-alt">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {studioFacts.map((f, i) => (
            <div key={f.id} className={`py-10 ${i > 0 ? "lg:border-l lg:border-line lg:pl-6" : ""} ${i % 2 ? "border-l border-line pl-6 lg:pl-6" : ""}`}>
              <div className="font-display text-4xl font-semibold tracking-[-0.04em] text-fg">{f.value}</div>
              <div className="mt-2 text-sm text-muted">{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      <TeamSection />

      <FounderSection showPartner={false} />

      <PartnerSection />

      {/* Principles */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead title="What we" accent="stand for." />
          <div className="mt-16 grid grid-cols-1 border-t border-line md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.08}
                className={`py-10 md:px-8 ${i === 0 ? "md:pl-0" : "border-t border-line md:border-l md:border-t-0"}`}
              >
                <div className="font-display text-5xl font-semibold leading-none tracking-[-0.06em] text-accent">
                  {i + 1}
                </div>
                <h3 className="font-display mt-6 text-2xl font-semibold text-fg">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Toolbox */}
      <section className="border-t border-line bg-ink-alt py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            index="03"
            label="Toolbox"
            title="Tools we"
            accent="trust."
            intro="A deliberately small, modern stack we know inside out — so your project ships faster and stays maintainable."
          />
          <div className="mt-14 flex flex-wrap gap-3">
            {techStackList.map((t) => (
              <span
                key={t.name}
                className="rounded-full border border-line-strong px-5 py-2.5 text-[15px] font-medium text-fg"
              >
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTABannerSection index="04" eyebrow="Want to work with us?" line1="Let\u2019s talk about" line2="your" accent="business." />
    </>
  );
}
