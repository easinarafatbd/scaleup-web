export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  contactEmail: string;
  phone: string;
  whatsappNumber: string; // e.g. "8801645650504" (no + for wa.me)
  whatsappDisplay: string; // "+880 1645-650504"
  /** City only: we work remotely with clients, there is no public office. */
  address: {
    city: string;
    country: string;
  };
  officeHours: string;
  socials: {
    facebook: string;
    linkedin: string;
    github?: string;
    twitter?: string;
    googleBusiness?: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "ScaleUp Web",
  tagline: "Websites, AI assistants and order automation for businesses that sell on Facebook.",
  description:
    "ScaleUp Web is a Dhaka web and AI studio. We build fast websites and online stores, connect bKash and courier, and add Bangla AI assistants to Messenger and WhatsApp — so Bangladeshi businesses stop losing orders in the inbox. Three fixed-price packages from ৳15,000.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://scaleupweb.xyz",
  contactEmail: process.env.CONTACT_EMAIL || "hello@scaleupweb.xyz",
  phone: "+8801645650504",
  whatsappNumber: "8801645650504",
  whatsappDisplay: "+880 1645-650504",
  address: {
    city: "Dhaka",
    country: "Bangladesh",
  },
  officeHours: "Saturday – Thursday, 10 AM – 10 PM (Dhaka time)",
  socials: {
    facebook: "https://www.facebook.com/scaleupweb1",
    linkedin: "https://www.linkedin.com/company/scale-up-web",
    googleBusiness: "https://maps.google.com/?q=ScaleUp+Web+Dhaka",
  },
};

export function getWhatsAppUrl(message?: string) {
  const text = message
    ? encodeURIComponent(message)
    : encodeURIComponent(
        "Hi ScaleUp Web! I am interested in discussing a website / AI automation project for my business."
      );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

/**
 * The explainer video under the hero. Put the file in /public/video and set `src`
 * (e.g. "/video/scaleup-intro.mp4"). While `src` is empty a "coming soon" frame shows.
 */
export const heroVideo = {
  src: "",
  poster: "",
  title: "See how ScaleUp Web turns Facebook messages into booked orders",
  length: "90 sec"
};
