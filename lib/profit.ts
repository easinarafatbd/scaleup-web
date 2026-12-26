/** The maths behind /profit-check. One month of a shop that sells through ads and delivers cash on delivery. */

export type Numbers = {
  /** Ad spend for the month. */
  spend: number;
  /** null when orders do not come through chat. */
  messages: number | null;
  orders: number;
  returns: number;
  price: number;
  cost: number;
  /** What one returned parcel costs the shop. The product itself comes back. */
  returnCost: number;
};

export type Result = {
  delivered: number;
  /** Selling price minus buying price, for all delivered parcels. */
  margin: number;
  returnLoss: number;
  profit: number;
  perDelivered: number | null;
  adPerOrder: number;
  /** An order may cost this much in ads before it makes a loss. */
  maxAdPerOrder: number;
  orderRate: number | null;
  returnRate: number;
};

export function calculate(n: Numbers): Result {
  const delivered = n.orders - n.returns;
  const margin = delivered * (n.price - n.cost);
  const returnLoss = n.returns * n.returnCost;
  const profit = margin - n.spend - returnLoss;
  return {
    delivered,
    margin,
    returnLoss,
    profit,
    perDelivered: delivered > 0 ? profit / delivered : null,
    adPerOrder: n.spend / n.orders,
    maxAdPerOrder: (margin - returnLoss) / n.orders,
    orderRate: n.messages ? (n.orders / n.messages) * 100 : null,
    returnRate: (n.returns / n.orders) * 100
  };
}

export type Lever = "chat" | "returns" | "ads";
/** chat: extra orders per 100 messages. returns and ads: percent less than today. */
export type Change = Record<Lever, number>;
export const noChange: Change = { chat: 0, returns: 0, ads: 0 };
export const usualChange: Change = { chat: 5, returns: 50, ads: 10 };

export function withChange(n: Numbers, c: Change): Numbers {
  const orders = n.messages ? Math.min(n.messages, n.orders + (n.messages * c.chat) / 100) : n.orders;
  return {
    ...n,
    orders,
    returns: orders * (n.returns / n.orders) * (1 - c.returns / 100),
    spend: n.spend * (1 - c.ads / 100)
  };
}

export const gain = (n: Numbers, c: Partial<Change>) => calculate(withChange(n, { ...noChange, ...c })).profit - calculate(n).profit;

/** The levers that apply to this shop, the one that brings the most money first. */
export function rankLevers(n: Numbers): Lever[] {
  const all: Lever[] = ["chat", "returns", "ads"];
  return all
    .filter((l) => (l === "chat" ? !!n.messages && n.orders < n.messages : l === "returns" ? n.returns > 0 : true))
    .sort((a, b) => gain(n, { [b]: usualChange[b] }) - gain(n, { [a]: usualChange[a] }));
}

/** What to fix first. "price" when every order loses money even with free ads. */
export function firstFix(n: Numbers): Lever | "price" {
  return calculate(n).maxAdPerOrder <= 0 ? "price" : rankLevers(n)[0];
}

const BN = "০১২৩৪৫৬৭৮৯";
/** Reads ১,২০০ or 1,200 or ৳1200. null when empty, NaN when it is not a number. */
export function readNumber(s: string): number | null {
  const t = s.replace(/[০-৯]/g, (d) => String(BN.indexOf(d))).replace(/[,\s৳]/g, "");
  if (!t) return null;
  return /^\d{1,10}(\.\d{1,2})?$/.test(t) ? Number(t) : NaN;
}

export type Field = keyof Numbers;
export type Problem = { field: Field; text: string };

export function check(v: Record<Field, string>): { ok: true; n: Numbers } | { ok: false; problem: Problem } {
  const n = {} as Record<Field, number | null>;
  const bad = (field: Field, text: string) => ({ ok: false as const, problem: { field, text } });
  for (const f of ["spend", "messages", "orders", "returns", "price", "cost", "returnCost"] as Field[]) {
    const x = readNumber(v[f]);
    if (Number.isNaN(x)) return bad(f, "এখানে শুধু সংখ্যা লেখেন।");
    if (x === null && f !== "messages") return bad(f, "এই ঘরটা খালি আছে। আন্দাজে দিলেও চলবে।");
    if (x !== null && ["messages", "orders", "returns"].includes(f) && !Number.isInteger(x)) return bad(f, "এখানে পুরো সংখ্যা লেখেন।");
    n[f] = x;
  }
  const m = n as Numbers;
  if (m.messages === 0) m.messages = null;
  if (m.orders < 1) return bad("orders", "অন্তত ১টা অর্ডার লাগবে, নাহলে হিসাব হয় না।");
  if (m.messages && m.orders > m.messages) return bad("messages", "অর্ডার মেসেজের চেয়ে বেশি হয়ে গেছে। ওয়েবসাইট বা ফোনে অর্ডার আসলে এই ঘরটা খালি রাখেন।");
  if (m.returns > m.orders) return bad("returns", "ফেরত অর্ডারের চেয়ে বেশি হতে পারে না।");
  if (m.price <= 0) return bad("price", "বিক্রির দামটা লেখেন।");
  return { ok: true, n: m };
}

export const bn = (x: number, digits = 0) => (Object.is(Math.round(x), -0) ? 0 : x).toLocaleString("bn-BD", { maximumFractionDigits: digits });
export const taka = (x: number) => `${Math.round(x) < 0 ? "−" : ""}৳${bn(Math.abs(Math.round(x)))}`;
