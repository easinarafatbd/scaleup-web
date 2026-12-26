import { packages, type PackageId } from "@/data/pricing";

export type ShopKind = "cloth" | "furniture" | "food" | "beauty";

export const shopKinds: Record<
  ShopKind,
  { label: string; line: string; tint: string; ink: string; hero: string; items: { img: string; name: string; price: string }[] }
> = {
  cloth: {
    label: "পোশাক", line: "নতুন কালেকশন এসেছে", tint: "#dfe9ff", ink: "#1d4ed8", hero: "tshirt",
    items: [
      { img: "panjabi", name: "সাদা পাঞ্জাবি", price: "১,৪৫০" },
      { img: "set", name: "থ্রি-পিস সেট", price: "১,৮৫০" },
      { img: "tshirt", name: "নীল টি-শার্ট", price: "৪৫০" }
    ]
  },
  furniture: {
    label: "ফার্নিচার", line: "ঘর সাজুক আরামে", tint: "#d9efe4", ink: "#1f6a4c", hero: "sofa",
    items: [
      { img: "chair", name: "ডাইনিং চেয়ার", price: "৪,২০০" },
      { img: "lamp", name: "টেবিল ল্যাম্প", price: "১,৯৫০" },
      { img: "sofa", name: "দুই সিটের সোফা", price: "২৮,৫০০" }
    ]
  },
  food: {
    label: "খাবার", line: "খাঁটি জিনিস, সোজা ঘরে", tint: "#ffeabf", ink: "#9a5206", hero: "honey",
    items: [
      { img: "oil", name: "সরিষার তেল", price: "৩২০" },
      { img: "dates", name: "খেজুর, ১ কেজি", price: "৮৫০" },
      { img: "honey", name: "সুন্দরবনের মধু", price: "৬৫০" }
    ]
  },
  beauty: {
    label: "কসমেটিকস", line: "নিজের জন্য একটু যত্ন", tint: "#ffe0ea", ink: "#b01850", hero: "perfume",
    items: [
      { img: "lipstick", name: "লিপস্টিক", price: "৫৫০" },
      { img: "cream", name: "ফেস ক্রিম", price: "৭৮০" },
      { img: "perfume", name: "পারফিউম", price: "১,২৫০" }
    ]
  }
};

/** What the visitor does and what we do, in order. */
export const steps = [
  { title: "আপনি নাম আর নম্বর দেন", text: "এই পেজের ছোট ফর্মটা পূরণ করেন। ফেসবুক পেজের লিংক দিলে পণ্যের ছবি আমরা ওখান থেকেই দেখে নেই।" },
  { title: "আমরা আপনার ডেমো বানাই", text: "আপনার পণ্য, আপনার নাম, আপনার রং। এই ধাপে কোনো টাকা লাগে না।" },
  { title: "আপনি মোবাইলে খুলে দেখেন", text: "ভালো লাগলে কাজ শুরু। না লাগলে বলে দেন, কোনো সমস্যা নেই।" }
];

const bn = (s: string) => s.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
const planText: Record<PackageId, { who: string; gets: string; time: string }> = {
  launch: { who: "পেজে বেচেন, নিজের ওয়েবসাইট নেই", gets: "নিজের নামে ওয়েবসাইট। কাস্টমার ওখানেই অর্ডার দেয়, সব অর্ডার জমা হয় আপনার নিজের ড্যাশবোর্ডে", time: "৫-৭ দিন" },
  grow: { who: "রোজ অর্ডার আসে, হাতে সামলাতে কষ্ট", gets: "আগেরটার সব কিছু, সাথে বিকাশ-নগদে পেমেন্ট, এক চাপে কুরিয়ার, স্টকের হিসাব আর বাংলা AI চ্যাট", time: "১৪-২১ দিন" },
  scale: { who: "ব্যবসা বড়, নিজের মতো সিস্টেম লাগবে", gets: "আপনার কাজের ধরন মেনে বানানো সফটওয়্যার, স্টক আর টিম এক জায়গায়", time: "৪-৬ সপ্তাহ" }
};
export const plans = packages.map((p) => ({
  id: p.id, name: p.name, note: p.id === "grow" ? "AI চ্যাট প্রথম ৩ মাস ফ্রি, তারপর মাসে ৳২,৫০০" : null, popular: p.popular, ...planText[p.id],
  price: bn(p.priceBDT.replace("from ", "")), from: p.priceBDT.startsWith("from ")
}));

export const questions = [
  { q: "সত্যিই ফ্রি? পরে টাকা চাইবেন না তো?", a: "ডেমোটা ফ্রি। পছন্দ হলে আসল ওয়েবসাইটের দাম আগেই লিখে দেই, তারপর কাজ শুরু। পছন্দ না হলে এক টাকাও না।" },
  { q: "আমার তো ফেসবুক পেজ আছে, ওয়েবসাইট কেন লাগবে?", a: "পেজে অর্ডার নিতে আপনাকে বসে থাকতে হয়। ওয়েবসাইটে কাস্টমার নিজেই অর্ডার দিতে পারে। পেজ বন্ধ করতে হবে না, দুইটা একসাথে চলে।" },
  { q: "আমি কম্পিউটার বুঝি না, চালাব কীভাবে?", a: "মোবাইল চালাতে পারলেই হবে। আমরা বানায় দেই, দেখায় দেই। আটকে গেলে ফোন দেন।" },
  { q: "ওয়েবসাইট কার নামে থাকবে?", a: "আপনার নামে। ডোমেইন, কোড, পাসওয়ার্ড, সব আপনার।" },
  { q: "ওয়েবসাইট হলেই কি বিক্রি বাড়বে?", a: "এমন কথা দেই না। পণ্য, দাম আর বিজ্ঞাপনও ঠিক থাকতে হয়। ওয়েবসাইট যেটা করে, আগ্রহী মানুষটার অর্ডার দেওয়া সহজ করে।" },
  { q: "টাকা কীভাবে দিব?", a: "কাজ শুরুর আগে অর্ধেক, বাকিটা কাজ বুঝে নিয়ে। বিকাশ, নগদ বা ব্যাংকে।" }
];

/** Finished videos. Files are in /public/video. */
export const tipVideos = [
  { id: 3, title: "আপনার বিজ্ঞাপন ভুল জিনিস শিখতেছে", len: "৫৩ সেকেন্ড" },
  { id: 2, title: "আপনার পার্সেল ঘুরতে গেছিল", len: "৩৯ সেকেন্ড" },
  { id: 1, title: "দাম বললেই কাস্টমার হাওয়া", len: "৩৬ সেকেন্ড" }
];
