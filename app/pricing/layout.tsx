import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Pricing — 3 Fixed-Price Packages",
  description:
    "Three fixed-price packages in BDT and USD: Launch (৳15,000), Grow (৳45,000) and Scale (from ৳95,000) — websites, online stores, bKash and courier, Bangla AI assistants and automation.",
  path: "/pricing"
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
