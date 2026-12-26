"use client";

import * as React from "react";
import Image from "next/image";
import { Menu, ShoppingBag } from "lucide-react";
import { shopKinds, type ShopKind } from "@/data/free-demo";

/** A small sample shop inside a phone. It carries the visitor's own shop name. */
export function ShopPhone({ name, kind, cart, onOrder }: { name: string; kind: ShopKind; cart: number; onOrder: (item: string) => void }) {
  const k = shopKinds[kind];
  const first = [...new Intl.Segmenter("bn", { granularity: "grapheme" }).segment(name)][0]?.segment ?? "";
  // The pictures are small; fetch them all early so switching the shop type is instant.
  React.useEffect(() => {
    for (const s of Object.values(shopKinds)) for (const it of s.items) new window.Image().src = `/offer/${it.img}.webp`;
  }, []);
  return (
    <div className="relative mx-auto w-[292px] rounded-[2.9rem] bg-[#0b1533] p-[9px] shadow-[0_50px_90px_-40px_rgba(15,42,148,0.65)] sm:w-[318px]">
      <div className="relative h-[604px] overflow-hidden rounded-[2.35rem] bg-white text-[#0b1533] sm:h-[642px]">
        <div aria-hidden className="absolute left-1/2 top-2 z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#0b1533]" />
        <div className="flex items-center gap-2 px-4 pb-2.5 pt-10">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-base font-bold leading-none text-white transition-colors duration-500" style={{ background: k.ink }}>
            {first}
          </span>
          <span className="min-w-0 flex-1 truncate text-[17px] font-bold leading-normal">{name}</span>
          <span className="relative p-1">
            <ShoppingBag className="h-5 w-5" aria-hidden />
            {cart > 0 && (
              <span key={cart} className="rise-in absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#ffc24b] px-1 text-[11px] font-bold leading-none">
                {cart.toLocaleString("bn-BD")}
              </span>
            )}
          </span>
          <Menu className="h-5 w-5" aria-hidden />
        </div>

        <div className="relative mx-3 h-[206px] overflow-hidden rounded-[1.4rem] transition-colors duration-500 sm:h-[226px]" style={{ background: k.tint }}>
          <div key={kind} className="rise-in absolute inset-0">
            <Image src={`/offer/${k.hero}.webp`} alt="" width={480} height={480} unoptimized loading="eager" className="absolute -bottom-3 -right-7 w-[205px] sm:w-[225px]" />
            <p className="absolute left-4 top-4 w-[118px] text-[22px] font-extrabold leading-[1.25]" style={{ color: k.ink }}>{k.line}</p>
          </div>
        </div>

        <p className="px-4 pb-2 pt-4 text-[15px] font-bold">সবচেয়ে বেশি বিক্রি</p>
        <div key={kind} className="flex gap-2.5 overflow-x-auto px-3 pb-3 [scrollbar-width:none]">
          {k.items.map((it, i) => (
            <div key={it.img} className="rise-in w-[128px] shrink-0" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="rounded-2xl bg-[#f3f6fc]">
                <Image src={`/offer/${it.img}.webp`} alt={it.name} width={480} height={480} unoptimized loading="eager" className="w-full" />
              </div>
              <p className="mt-1.5 truncate text-[13.5px] font-medium leading-snug">{it.name}</p>
              <p className="text-[15px] font-bold leading-snug">৳{it.price}</p>
              <button
                type="button"
                data-track="demo-order"
                data-track-label={it.name}
                onClick={() => onOrder(it.name)}
                className="mt-1.5 h-9 w-full rounded-full text-[13.5px] font-semibold text-white transition-transform active:scale-95"
                style={{ background: k.ink }}
              >
                অর্ডার করুন
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
