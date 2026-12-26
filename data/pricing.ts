/**
 * The three packages. This is the whole price list: every service on the
 * site is part of one of these, so a visitor only ever compares three things.
 */

export type PackageId = "launch" | "grow" | "scale";

export interface PackageGroup {
  title: string;
  items: string[];
}

export interface Package {
  id: PackageId;
  name: string;
  /** Who should pick this, in one line. */
  forWho: string;
  /** The outcome, in one line. */
  outcome: string;
  priceBDT: string;
  priceUSD: string;
  priceNote: string;
  timeline: string;
  support: string;
  popular?: boolean;
  /** Short list for cards. */
  highlights: string[];
  /** Full, grouped list for the pricing page. */
  groups: PackageGroup[];
  ctaText: string;
  ctaLink: string;
}

export const packages: Package[] = [
  {
    id: "launch",
    name: "Launch",
    forWho: "New brands and small shops that sell from a Facebook page today.",
    outcome: "A fast, trusted home online that takes orders by itself and keeps them in your own dashboard.",
    priceBDT: "৳15,000",
    priceUSD: "$199",
    priceNote: "one-time",
    timeline: "5–7 days",
    support: "1 month free support",
    highlights: [
      "Sales landing page or 5-page business site",
      "Customers order on the site; every order lands in your own dashboard",
      "Meta Pixel + Conversions API set up",
      "Domain, SSL and Google setup",
      "Mobile-first, loads in under 2 seconds"
    ],
    groups: [
      {
        title: "Website",
        items: [
          "Sales landing page or a site of up to 5 pages",
          "Custom design for your brand (no template look)",
          "Bangla, English or both",
          "Mobile-first, fast on 4G",
          "Order form on the site with email alert"
        ]
      },
      {
        title: "Selling",
        items: [
          "Product or service showcase with prices",
          "Customers order on the website itself, no inbox needed",
          "Your own order dashboard: name, phone, address, product and status"
        ]
      },
      {
        title: "Tracking & search",
        items: [
          "Meta Pixel + Conversions API (server-side)",
          "Google Analytics 4",
          "Basic SEO: titles, sitemap, Google Search Console"
        ]
      },
      {
        title: "Handover",
        items: ["Domain + SSL connection", "Video guide to edit your content", "1 month free bug fixes and small changes"]
      }
    ],
    ctaText: "Start with Launch",
    ctaLink: "/contact?package=launch"
  },
  {
    id: "grow",
    name: "Grow",
    forWho: "Shops already getting orders on Facebook that are drowning in manual work.",
    outcome: "A full online store where orders, payment and courier run on their own.",
    priceBDT: "৳45,000",
    priceUSD: "$650",
    priceNote: "one-time · AI assistant ৳2,500/mo after 3 months",
    timeline: "14–21 days",
    support: "3 months free support",
    popular: true,
    highlights: [
      "Everything in Launch",
      "Full e-commerce store: cart, stock and customers in the dashboard",
      "bKash / Nagad payment",
      "Steadfast / Pathao courier booking in one click",
      "AI assistant on Messenger & website (Bangla)",
      "Fake-order check before you ship"
    ],
    groups: [
      {
        title: "Store",
        items: [
          "Everything in Launch",
          "Full e-commerce store: categories, search, cart, checkout",
          "Bigger dashboard: orders, stock, customers and reports",
          "Coupons, delivery charges by area, order tracking page"
        ]
      },
      {
        title: "Payments & delivery",
        items: [
          "bKash and Nagad payment",
          "Steadfast / Pathao courier API — parcel booked in one click",
          "Customer order-history check to flag risky COD orders",
          "WhatsApp / SMS order confirmation"
        ]
      },
      {
        title: "AI & tracking",
        items: [
          "AI assistant on Messenger and your website, trained on your products (Bangla, Banglish, English)",
          "Meta Pixel + Conversions API + GA4 with purchase tracking",
          "SEO for product and category pages"
        ]
      },
      {
        title: "Handover",
        items: ["Team training session + video guides", "3 months free priority support", "AI assistant included for 3 months"]
      }
    ],
    ctaText: "Start with Grow",
    ctaLink: "/contact?package=grow"
  },
  {
    id: "scale",
    name: "Scale",
    forWho: "Growing companies that need custom software, automation and search growth.",
    outcome: "Your own system — built around how your business actually works.",
    priceBDT: "from ৳95,000",
    priceUSD: "from $1,400",
    priceNote: "fixed quote after a free planning call",
    timeline: "4–6 weeks",
    support: "6 months free support",
    highlights: [
      "Everything in Grow",
      "Custom software: CRM, booking, inventory or SaaS",
      "WhatsApp Business API automation",
      "n8n workflows between your tools",
      "SEO + GEO (Google and AI search)",
      "Monthly growth review with the founder"
    ],
    groups: [
      {
        title: "Custom build",
        items: [
          "Everything in Grow",
          "Custom web app: CRM, booking, inventory, ERP or SaaS",
          "Your database, your server, your code — 100% owned"
        ]
      },
      {
        title: "Automation",
        items: [
          "WhatsApp Business API: auto replies, order updates, team inbox",
          "n8n workflows connecting forms, sheets, CRM and courier",
          "Custom AI agent for sales or support"
        ]
      },
      {
        title: "Growth",
        items: [
          "SEO + GEO so you show up on Google and in ChatGPT / Gemini answers",
          "Conversion tracking across ads, site and WhatsApp",
          "Monthly growth review call"
        ]
      },
      {
        title: "Handover",
        items: ["Daily backups and server setup", "6 months free support", "Documentation for your team"]
      }
    ],
    ctaText: "Book a planning call",
    ctaLink: "/contact?package=scale"
  }
];

/** Rows for the side-by-side comparison table on /pricing. */
export const comparisonRows: { label: string; values: [boolean | string, boolean | string, boolean | string] }[] = [
  { label: "Custom design, mobile-first", values: [true, true, true] },
  { label: "Pages", values: ["Up to 5", "Full store", "Custom app"] },
  { label: "Orders on your site + your own order dashboard", values: [true, true, true] },
  { label: "Meta Pixel + Conversions API", values: [true, true, true] },
  { label: "Full store: cart, stock and customers", values: [false, true, true] },
  { label: "bKash / Nagad payment", values: [false, true, true] },
  { label: "Courier booking (Steadfast / Pathao)", values: [false, true, true] },
  { label: "Fake-order check", values: [false, true, true] },
  { label: "AI assistant (Bangla)", values: [false, "3 months incl.", "Custom agent"] },
  { label: "WhatsApp Business API automation", values: [false, false, true] },
  { label: "CRM / booking / custom software", values: [false, false, true] },
  { label: "SEO", values: ["Basic", "Store SEO", "SEO + GEO"] },
  { label: "Delivery time", values: ["5–7 days", "14–21 days", "4–6 weeks"] },
  { label: "Free support", values: ["1 month", "3 months", "6 months"] }
];

export const pricingNotes = {
  paymentTerms:
    "50% to start, 50% when you have checked everything and are happy. You see the work every week before the final payment.",
  thirdPartyNotice:
    "Domain, hosting, ad budget and API usage (Meta, AI, SMS) are paid by you directly to those companies, so every account stays in your name. We tell you the exact cost before we start.",
  guaranteeNotice:
    "Fixed price before we start — no surprise bills. Two rounds of changes included. If something we built breaks during your support period, we fix it free.",
  aiNotice:
    "After the included months, the AI assistant costs ৳2,500/month (hosting, AI usage and updates). You can stop it any time."
};

export function getPackage(id: PackageId) {
  return packages.find((p) => p.id === id)!;
}
