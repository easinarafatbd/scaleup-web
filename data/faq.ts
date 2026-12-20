export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "general" | "pricing" | "technical" | "support";
}

export const homeFAQList: FAQItem[] = [
  {
    id: "which-package",
    question: "Which package is right for me?",
    answer:
      "If you sell from a Facebook page and want a proper home online, start with Launch (৳15,000). If you already get orders every day and spend hours typing addresses and booking couriers, Grow (৳45,000) pays for itself fastest. If you need software built around your business — CRM, booking, WhatsApp automation — talk to us about Scale. Not sure? Ask the AI assistant on this page or message us on WhatsApp.",
    category: "general"
  },
  {
    id: "how-to-start",
    question: "How do we start?",
    answer:
      "Send a WhatsApp message or fill the free audit form. We look at your page and ads, then have a 20-minute call. Within 24 hours you get a written plan with a fixed price and delivery date. Work starts after the 50% advance.",
    category: "general"
  },
  {
    id: "payment-terms",
    question: "How do payments work?",
    answer:
      "50% to start, 50% after you have tested everything and are happy. You see progress every week, so there are no surprises at the end.",
    category: "pricing"
  },
  {
    id: "extra-costs",
    question: "Are there any costs besides the package price?",
    answer:
      "Only the services that stay in your name: domain, hosting, ad budget and API usage. You pay those companies directly and we tell you the exact amount before we start. The AI assistant is free for the first 3 months in Grow, then ৳2,500/month.",
    category: "pricing"
  },
  {
    id: "ai-bangla",
    question: "Can the AI assistant really reply in Bangla?",
    answer:
      "Yes. It understands Bangla, Banglish (\"bhai price koto?\") and English, and answers from your own product list, prices and delivery rules. When a question needs a human, it hands the chat to you. Try the assistant on this website — it works the same way.",
    category: "technical"
  },
  {
    id: "code-ownership",
    question: "Do I own the website and code?",
    answer:
      "Yes. After the final payment you get the code, the admin logins, the domain and the hosting account — all in your name. You are never locked in with us.",
    category: "general"
  },
  {
    id: "support-after-delivery",
    question: "What happens after delivery?",
    answer:
      "You get free support for 1, 3 or 6 months depending on the package: bug fixes, small changes and help for your team. We also record short video guides so you can manage products and orders yourself.",
    category: "support"
  },
  {
    id: "outside-dhaka",
    question: "Do you work with businesses outside Dhaka or abroad?",
    answer:
      "Yes. Everything happens over WhatsApp and Google Meet, so we work with businesses anywhere in Bangladesh and abroad. Prices for international clients are shown in USD.",
    category: "general"
  }
];
