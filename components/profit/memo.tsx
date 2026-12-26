import { bn, taka, type Numbers, type Result } from "@/lib/profit";
import { cn } from "@/lib/utils";

/** The result as a shop's cash memo, stamped লাভ or লস. */
export function Memo({ n, r, sample }: { n: Numbers; r: Result; sample: boolean }) {
  const loss = Math.round(r.profit) < 0;
  const even = Math.round(r.profit) === 0;
  const row = "flex items-baseline justify-between gap-4 border-b border-dashed border-[#0b1533]/20 py-3";
  return (
    <div className="relative mx-auto w-full max-w-[25rem] drop-shadow-[0_26px_34px_rgba(8,16,48,0.35)]">
      <div className="bg-[#fffdf5] px-6 pb-9 pt-6 text-[#0b1533] [mask:conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)_50%_100%/18px_100%_repeat-x] sm:px-7">
        <div className="flex items-baseline justify-between border-b-2 border-[#0b1533] pb-3">
          <p className="text-2xl font-extrabold">মাসের হিসাব</p>
          <p className="text-base text-[#56627e]">{sample ? "নমুনা" : "আপনার দোকান"}</p>
        </div>
        <dl className="text-lg tabular-nums">
          <div className={row}>
            <dt>পণ্য বেচে লাভ<span className="block text-base text-[#56627e]">{bn(r.delivered)}টা ডেলিভারি, প্রতিটায় {taka(n.price - n.cost)}</span></dt>
            <dd className="font-bold">{taka(r.margin)}</dd>
          </div>
          <div className={row}>
            <dt>বিজ্ঞাপনের খরচ</dt>
            <dd className="font-bold">{taka(-n.spend)}</dd>
          </div>
          <div className={row}>
            <dt>ফেরতের ক্ষতি<span className="block text-base text-[#56627e]">{bn(n.returns)}টা পার্সেল</span></dt>
            <dd className="font-bold">{taka(-r.returnLoss)}</dd>
          </div>
          <div className="pb-1 pt-5">
            <dt className="text-lg font-semibold">{loss ? "মাস শেষে লস" : "মাস শেষে থাকে"}</dt>
            <dd className={cn("font-extrabold leading-tight tracking-[-0.02em]", taka(r.profit).length > 9 ? "text-[2.25rem]" : "text-[clamp(2.4rem,11vw,3.25rem)]", loss && "text-[#c81e1e]")}>{taka(Math.abs(r.profit))}</dd>
          </div>
        </dl>
        {r.perDelivered !== null && (
          <p className="max-w-[9.5rem] text-base leading-relaxed text-[#56627e]">প্রতিটা সফল ডেলিভারিতে {loss ? "লস" : "থাকে"} {taka(Math.abs(r.perDelivered))}</p>
        )}
      </div>
      <span
        aria-hidden
        key={loss ? "loss" : "profit"}
        className={cn(
          "bubble absolute bottom-7 right-4 grid h-[5.5rem] w-[5.5rem] place-items-center rounded-full border-[3px] text-[2rem] font-extrabold outline-2 outline-offset-[-9px] outline-solid",
          loss ? "border-[#c81e1e] text-[#c81e1e] outline-[#c81e1e]/50" : "border-[#2563eb] text-[#2563eb] outline-[#2563eb]/50"
        )}
        style={{ rotate: "-14deg" }}
      >
        {loss ? "লস" : even ? "সমান" : "লাভ"}
      </span>
    </div>
  );
}
