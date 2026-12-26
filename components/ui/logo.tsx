"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** Goes home. On the homepage itself it scrolls back to the very top. */
export function Logo({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      onClick={(e) => {
        if (pathname === "/") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      aria-label="ScaleUp Web — home"
      className={cn(
        "group inline-flex items-center gap-2 font-display text-[19px] font-semibold text-fg",
        className
      )}
    >
      {/* The brand mark: same as the Facebook page. */}
      <Image src="/brand/mark.svg" alt="" width={34} height={34} unoptimized className="h-[34px] w-[34px] transition-transform duration-500 ease-out-expo group-hover:-rotate-6" />
      <span>
        ScaleUp<span className="serif-accent text-[1.12em] text-muted">web</span>
      </span>
    </Link>
  );
}
