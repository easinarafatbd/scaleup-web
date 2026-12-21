import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Download } from "lucide-react";
import { SectionHead } from "@/components/page/section-head";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/** A real app screenshot inside a phone. Portrait shots are 600×1277, landscape 1600×720. */
function Phone({ src, alt, landscape, className }: { src: string; alt: string; landscape?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "relative shrink-0 border border-white/15 bg-[#0b1020] shadow-[0_30px_60px_-24px_rgba(8,15,45,0.6)]",
        landscape ? "rounded-[1.1rem] p-1.5 sm:rounded-[1.5rem] sm:p-2" : "rounded-[1.6rem] p-1.5 sm:rounded-[2.1rem] sm:p-2",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          landscape ? "aspect-[1600/720] rounded-[0.8rem] sm:rounded-[1.05rem]" : "aspect-[600/1277] rounded-[1.25rem] sm:rounded-[1.65rem]"
        )}
      >
        <Image src={src} alt={alt} fill sizes={landscape ? "(min-width: 1024px) 480px, 85vw" : "(min-width: 640px) 220px, 34vw"} className="object-cover" />
      </div>
    </div>
  );
}

const masjidPoints = [
  "Prayer and jamaat times with reminders",
  "Full Quran with recitation, Qibla and duas",
  "Admin panel for the mosque to post times and notices"
];

const camfightPoints = [
  "2 to 8 players on the same WiFi, no internet needed",
  "Four guns, grenades and medkits",
  "Friends join a room with a 4-digit code"
];

function Points({ items, light }: { items: string[]; light?: boolean }) {
  return (
    <ul className="mt-6 space-y-2.5">
      {items.map((t) => (
        <li key={t} className={cn("flex gap-3 text-[15px] leading-relaxed", light ? "text-white/85" : "text-fg")}>
          <Check className={cn("mt-1 h-4 w-4 shrink-0", light ? "text-[#ffc23d]" : "text-accent")} />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Mobile apps we built, shown in phones with real screenshots. */
export function AppsSection() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          title="We build"
          accent="mobile apps too."
          intro="Android apps designed and developed by us. These are real screens from the apps."
        />

        <Reveal className="mt-14 overflow-hidden rounded-[2rem] border border-accent/15 bg-brand-soft">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="px-6 pt-9 sm:px-10 sm:pt-12 lg:col-span-5 lg:py-14 lg:pr-0">
              <p className="text-sm font-medium text-accent">Community app · Android</p>
              <h3 className="font-display mt-3 text-3xl font-semibold text-fg sm:text-4xl">Masjid Connect</h3>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
                The app of Bashundhara G Block Jame Masjid in Dhaka, fully in Bangla.
              </p>
              <Points items={masjidPoints} />
              <a
                href="https://masjid.scaleupweb.xyz/download"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-px"
              >
                <Download className="h-4 w-4" /> See the app page
              </a>
            </div>
            <div className="flex justify-center gap-2.5 px-4 sm:gap-5 lg:col-span-7 lg:pr-10">
              <Phone src="/work/apps/masjid-prayer.webp" alt="Masjid Connect prayer times screen" className="mt-12 -mb-8 w-[31%] max-w-[210px] self-start lg:mt-20 lg:-mb-10" />
              <Phone src="/work/apps/masjid-home.webp" alt="Masjid Connect home screen" className="mt-4 -mb-4 w-[31%] max-w-[210px] self-start lg:mt-10 lg:-mb-10" />
              <Phone src="/work/apps/masjid-quran.webp" alt="Masjid Connect Quran screen" className="mt-12 -mb-8 w-[31%] max-w-[210px] self-start lg:mt-20 lg:-mb-10" />
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-6 overflow-hidden rounded-[2rem] bg-[#1a0b33]">
          <div className="grid items-center gap-10 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-12">
            <div className="lg:order-2 lg:col-span-5">
              <p className="text-sm font-medium text-[#ffc23d]">Multiplayer game · Android</p>
              <h3 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl">CamFight</h3>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
                Point your phone camera at a real friend and fire. A shooting game played in the real world.
              </p>
              <Points items={camfightPoints} light />
              <Link
                href="/contact?project=camfight"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ffc23d] px-5 py-3 text-sm font-medium text-[#1a0b33] transition-transform hover:-translate-y-px"
              >
                Ask for the APK <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:order-1 lg:col-span-7">
              <Phone landscape src="/work/apps/camfight-play.webp" alt="CamFight gameplay screen" className="w-[88%]" />
              <Phone landscape src="/work/apps/camfight-home.webp" alt="CamFight home screen" className="-mt-[12%] ml-auto w-[62%]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
