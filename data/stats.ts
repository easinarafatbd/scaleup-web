/**
 * Facts shown on the site. Only things a visitor can check:
 * keep this list honest — no invented counts.
 */
import { projectsData } from "@/data/projects";

export interface FactItem {
  id: string;
  value: string;
  label: string;
}

export const studioFacts: FactItem[] = [
  { id: "shipped", value: String(projectsData.length), label: "Projects shipped — sites, stores, SaaS and apps" },
  { id: "price", value: "Fixed", label: "Price agreed in writing before we start" },
  { id: "own", value: "100%", label: "Code, domain and logins are yours" },
  { id: "direct", value: "1:1", label: "You talk to the founder, not a sales rep" }
];

/**
 * From our own research on Bangladeshi businesses running Facebook ads
 * (47,229 service-ready business pages collected with FB Lead Finder, Nov 2026).
 */
export const marketInsights = [
  { value: "4 in 5", label: "take orders only by hand in Messenger or WhatsApp" },
  { value: "1 in 4", label: "have their own website — the rest rely on a Facebook page" },
  { value: "2 in 3", label: "are paying for ads right now" }
];
export const marketInsightsSource =
  "ScaleUp Web research, Nov 2026 — 47,229 Bangladeshi business pages running Facebook ads.";
