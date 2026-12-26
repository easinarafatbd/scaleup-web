import type { Metadata } from "next";
import { Anek_Bangla } from "next/font/google";
import { ProfitCheck } from "@/components/profit/profit-check";

const anek = Anek_Bangla({ subsets: ["bengali", "latin"], variable: "--font-anek" });

const title = "বিজ্ঞাপনে লাভ, না লস? ১ মিনিটে হিসাব";
const description =
  "বিজ্ঞাপনের খরচ, মেসেজ, অর্ডার আর ফেরত লেখেন। মাস শেষে আসলে কত থাকে আর কোনটা ঠিক করলে বেশি থাকবে, সাথে সাথে দেখেন। ফ্রি, লগইন লাগে না।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/profit-check" },
  openGraph: { title, description, url: "/profit-check", locale: "bn_BD", type: "website" }
};

export default function Page() {
  return (
    <div lang="bn" className={anek.variable} style={{ fontFamily: "var(--font-anek), var(--font-geist-sans), sans-serif" }}>
      <ProfitCheck />
    </div>
  );
}
