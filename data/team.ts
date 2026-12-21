/**
 * People shown in the "Team" section on /about.
 * To add a member: put their photo in /public/team and add an entry to
 * `teamMembers` below (founder first, then the team).
 */
import { projectsData } from "@/data/projects";
export interface TeamMember {
  name: string;
  role: string;
  /** Square-ish photo in /public/team. */
  photo: string;
  linkedin?: string;
  /** Internal profile page, if they have one. */
  href?: string;
}

export const founderData = {
  name: "Easin Arafat",
  role: "Founder & Lead Solutions Architect",
  title: "Building high-performance digital engines for growing businesses",
  story: [
    "I started building for the web in 2023. Working with Bangladeshi business owners, I kept seeing the same thing: good products, real ad budgets — and orders lost in a Messenger inbox nobody could keep up with.",
    "So ScaleUp Web builds the boring, important parts: a site that loads fast on 4G, checkout with bKash, courier booking in one click, tracking that tells you which ad made money, and an AI assistant that answers at 2 AM.",
    "I also build and run my own product, FB Lead Finder — a live SaaS tool. That is why I care about results you can measure, not slides."
  ],
  stats: [
    { label: "Projects shipped", value: String(projectsData.length) },
    { label: "Live sites", value: String(projectsData.filter((p) => p.url).length) },
    { label: "Based in", value: "Dhaka" }
  ],
  linkedin: "https://www.linkedin.com/in/easin-arafat-web-developer",
  photo: "/team/easin-arafat.webp",
  email: "founder@scaleupweb.xyz"
};

export const teamMembers: TeamMember[] = [
  {
    name: founderData.name,
    role: founderData.role,
    photo: founderData.photo,
    linkedin: founderData.linkedin,
    href: "/easin-arafat"
  }
  // Add team members here, e.g.
  // { name: "Full Name", role: "Frontend Developer", photo: "/team/full-name.webp", linkedin: "https://www.linkedin.com/in/…" },
];
