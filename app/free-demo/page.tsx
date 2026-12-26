import type { Metadata } from "next";
import { Anek_Bangla } from "next/font/google";
import { FreeDemoPage } from "@/components/offer/free-demo";

const anek = Anek_Bangla({ subsets: ["bengali", "latin"], variable: "--font-anek" });

const title = "ফ্রি ডেমো ওয়েবসাইট, আপনার দোকানের নামে";
const description =
  "দোকানের নাম লেখেন, সাথে সাথে নমুনা দেখেন। পছন্দ হলে আপনার নিজের পণ্যের ছবি দিয়ে ডেমো ওয়েবসাইট বানিয়ে দেই, ফ্রি। ভালো না লাগলে এক টাকাও না।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/free-demo" },
  openGraph: { title, description, url: "/free-demo", locale: "bn_BD", type: "website" }
};

export default function Page() {
  return (
    <div lang="bn" className={anek.variable} style={{ fontFamily: "var(--font-anek), var(--font-geist-sans), sans-serif" }}>
      <FreeDemoPage />
    </div>
  );
}
