/**
 * Projects shown on /work. Each was built end to end by ScaleUp Web:
 * design, full-stack development, SEO, and hosting/launch setup.
 * Screenshots live in /public/work (1440×900, taken from the live sites).
 */
export interface Project {
  slug: string;
  name: string;
  /** Public link. Leave out for apps or demos that are not public yet. */
  url?: string;
  domain: string;
  /** Shown instead of a link when there is no public url, e.g. "Android app · APK on request". */
  access?: string;
  category: string;
  /** One-line description of what the product is. */
  summary: string;
  /** What we built — taken from the live product. */
  features: string[];
  image: string;
  /** Optional in-depth case study at /work/[caseStudySlug]. */
  caseStudySlug?: string;
}

/** The work we do on every project. */
export const projectScope = ["UI/UX design", "Full-stack development", "SEO setup", "Hosting & launch"];

export const projectsData: Project[] = [
  {
    slug: "fb-lead-finder",
    name: "FB Lead Finder",
    url: "https://specter.monster/",
    domain: "specter.monster",
    category: "SaaS · Lead generation",
    summary:
      "Type a keyword, get every business running Facebook & Instagram ads for it — with the phone, WhatsApp and email they publish.",
    features: [
      "Chrome extension that collects advertisers from the Meta Ad Library",
      "Subscription plans with a credit system",
      "Excel, CSV and live Google Sheets export",
      "Email and phone alerts when a search is done"
    ],
    image: "/work/specter.webp"
  },
  {
    slug: "amar-organic-shop",
    name: "Amar Organic Shop",
    url: "https://amarorganicshop.com/",
    domain: "amarorganicshop.com",
    category: "E-commerce · Organic food",
    summary:
      "An online store for honey, ghee, dates, spices and other organic foods, delivering across Bangladesh.",
    features: [
      "Category-based catalogue with search",
      "Cart, wishlist and customer accounts",
      "Order tracking page",
      "Bangla + English storefront"
    ],
    image: "/work/amar-organic.webp",
    caseStudySlug: "amar-organic-shop"
  },
  {
    slug: "havitall",
    name: "HavItAll",
    url: "https://www.havitall.shop/",
    domain: "havitall.shop",
    category: "E-commerce · Gadgets & lifestyle",
    summary:
      "A gadget and lifestyle shop with curated collections, hot deals and fast delivery across Bangladesh.",
    features: [
      "Admin panel to curate featured products",
      "Discount pricing, coupon codes and deal filters",
      "Order tracking and wishlist",
      "Bilingual SEO titles and product content"
    ],
    image: "/work/havitall.webp"
  },
  {
    slug: "the-reform-times",
    name: "The Reform Times",
    url: "https://www.thereformtimes.com/bn",
    domain: "thereformtimes.com",
    category: "News portal · Bangla & English",
    summary:
      "An advocacy journalism portal publishing national, international, environment and fact-check reporting in two languages.",
    features: [
      "Bangla and English editions",
      "Sections, trending tags and a fact-check desk",
      "Reader subscriptions and push notifications",
      "Dark mode and fast article pages"
    ],
    image: "/work/reform-times.webp",
    caseStudySlug: "the-reform-times"
  },
  {
    slug: "necob",
    name: "NECOB",
    url: "https://necobbd.com/",
    domain: "necobbd.com",
    category: "Community platform · eFootball",
    summary:
      "The home of Bangladesh's national eFootball community — players, clubs and tournaments in one place.",
    features: [
      "Player and club profiles with sign-up",
      "Tournament brackets, matches and rankings",
      "Transfer market between clubs",
      "Live community activity feed"
    ],
    image: "/work/necob.webp"
  },
  {
    slug: "postman",
    name: "Postman",
    url: "https://www.postman.asia/",
    domain: "postman.asia",
    category: "SaaS · SMS marketing",
    summary:
      "Trackable SMS marketing: every recipient gets their own short link, so you see exactly who clicked and who is ready to buy.",
    features: [
      "Unique tracked short link per recipient",
      "Delivery queue with automatic retries",
      "Bot and link-preview clicks filtered out",
      "Hot-lead scoring across campaigns"
    ],
    image: "/work/postman.webp"
  },
  {
    slug: "masjid-connect",
    name: "Masjid Connect",
    url: "https://masjid.scaleupweb.xyz/download",
    domain: "masjid.scaleupweb.xyz",
    category: "Mobile app · Community",
    summary:
      "The official Android app of a Dhaka mosque — prayer and jamaat times, announcements and the Quran, in Bangla.",
    features: [
      "Android app with prayer times, jamaat reminders and Qibla",
      "Full Quran with recitation audio",
      "Admin panel for the imam to update times and notices",
      "Download page with in-app updates — no Play Store needed"
    ],
    image: "/work/masjid-connect.webp"
  },
  {
    slug: "bd-live-ad-map",
    name: "BD Live Ad Map",
    url: "https://map.specter.monster/",
    domain: "map.specter.monster",
    category: "SaaS · Market data",
    summary:
      "Every business running Facebook ads in Bangladesh on one map — who they are, where they are and what they need.",
    features: [
      "Live map of 100,000+ advertisers across all 64 districts",
      "Find clients by district, category and ad activity",
      "Free credits on sign-up, paid plans after",
      "Built on the same data engine as FB Lead Finder"
    ],
    image: "/work/bd-ad-map.webp"
  },
  {
    slug: "spin-and-win",
    name: "Spin & Win",
    url: "https://spin-win.lol/",
    domain: "spin-win.lol",
    category: "Lead generation · Marketing tool",
    summary:
      "A spin-the-wheel page that turns visitors into leads — they enter name, phone and Facebook page to win a prize.",
    features: [
      "Mobile-first wheel with prizes set by the business",
      "Winner picked on the server, so it can't be cheated",
      "Password-protected admin to see every lead",
      "Built for Next Leaders' campaigns"
    ],
    image: "/work/spin-and-win.webp"
  },
  {
    slug: "sadique-munem",
    name: "Sadique Moonwar Munem",
    url: "https://munem.scaleupweb.xyz/",
    domain: "munem.scaleupweb.xyz",
    category: "Portfolio · Personal brand",
    summary:
      "A personal website for a Dhaka University student leader — his journey, hall union work, movements and media.",
    features: [
      "Custom illustrated hero of the university",
      "Bangla and English content",
      "Sections for work, movements and media coverage",
      "Admin panel to update content without code"
    ],
    image: "/work/sadique-munem.webp"
  },
  {
    slug: "camfight",
    name: "CamFight",
    domain: "camfight · Android game",
    access: "Android game · APK on request",
    category: "Mobile game · Android",
    summary:
      "A camera shooting game: point your phone at a real friend and fire. 2 to 8 players on the same WiFi, no internet needed.",
    features: [
      "Real-time multiplayer over local WiFi",
      "Four guns, grenades and medkits",
      "Bangla and English landing page with APK download",
      "Player feedback collected through a small API"
    ],
    image: "/work/camfight.webp"
  },
  {
    slug: "dharkhor-certificate",
    name: "Dharkhor Certificate",
    domain: "ধারখোর সার্টিফিকেট",
    access: "Demo on request",
    category: "Web app · Viral fun",
    summary:
      "A funny Bangla certificate maker for the friend who always says \u201ckalke diye dibo\u201d — made to be shared on Facebook.",
    features: [
      "Type a name, pick a title, get a certificate in seconds",
      "PNG download and one-tap Facebook / Messenger share",
      "No login, works fully in the browser",
      "Day 01 of our \u201c30 websites in 30 days\u201d challenge"
    ],
    image: "/work/dharkhor.webp"
  },
  {
    slug: "zone-1229",
    name: "Zone 1229",
    domain: "zone 1229 · Bashundhara R/A",
    access: "Demo on request",
    category: "Community website · Games",
    summary:
      "A playful website for Bashundhara Residential Area — the neighbourhood map, local stories and small games.",
    features: [
      "Illustrated, animated Bangla storytelling",
      "Area map and \u201cwhere is what\u201d guide",
      "Mini games, with new ones unlocked over time",
      "Admin view of what visitors tap on most"
    ],
    image: "/work/zone1229.webp"
  }
];

/** Projects left off the homepage (still listed on /work). */
const notOnHomepage = ["havitall"];

/** Featured on the homepage: SaaS products first, then e-commerce stores. */
export const featuredProjects = [
  ...projectsData.filter((p) => p.category.startsWith("SaaS")),
  ...projectsData.filter((p) => p.category.startsWith("E-commerce"))
].filter((p) => !notOnHomepage.includes(p.slug));
