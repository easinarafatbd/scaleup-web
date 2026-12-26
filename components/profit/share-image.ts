import { bn, taka, type Numbers, type Result } from "@/lib/profit";

/** Draws the result as a 1080 × 1350 picture, in the browser. */
export async function drawResult(n: Numbers, r: Result, advice: string, family: string): Promise<Blob> {
  const W = 1080, H = 1350;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d")!;
  const font = (w: number, s: number) => (x.font = `${w} ${s}px ${family}`);
  await Promise.all([400, 600, 800].map((w) => document.fonts.load(`${w} 40px ${family}`, "হিসাব ৳১২৩"))).catch(() => {});
  const loss = Math.round(r.profit) < 0;
  const ink = "#0b1533", soft = "#56627e", red = "#c81e1e";

  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#0f2a94");
  g.addColorStop(1, "#2563eb");
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  // paper with a torn edge
  const L = 90, R = W - 90, T = 90, B = 1130;
  x.fillStyle = "#fffdf5";
  x.beginPath();
  x.moveTo(L, T);
  x.lineTo(R, T);
  x.lineTo(R, B);
  const teeth = 30, step = (R - L) / teeth;
  for (let i = 0; i < teeth; i++) {
    x.lineTo(R - step * (i + 0.5), B + 22);
    x.lineTo(R - step * (i + 1), B);
  }
  x.closePath();
  x.fill();

  const l = L + 60, rr = R - 60;
  const text = (t: string, px: number, py: number, w: number, s: number, color: string, align: CanvasTextAlign = "left") => {
    font(w, s);
    x.fillStyle = color;
    x.textAlign = align;
    x.fillText(t, px, py);
  };
  text("মাসের হিসাব", l, 195, 800, 64, ink);
  x.fillStyle = ink;
  x.fillRect(l, 230, rr - l, 5);
  const rows: [string, string, string][] = [
    ["পণ্য বেচে লাভ", `${bn(r.delivered)}টা ডেলিভারি, প্রতিটায় ${taka(n.price - n.cost)}`, taka(r.margin)],
    ["বিজ্ঞাপনের খরচ", `প্রতি অর্ডারে ${taka(r.adPerOrder)}`, taka(-n.spend)],
    ["ফেরতের ক্ষতি", `${bn(n.returns)}টা পার্সেল`, taka(-r.returnLoss)]
  ];
  rows.forEach(([a, b, v], i) => {
    const y = 310 + i * 140;
    text(a, l, y, 600, 44, ink);
    text(b, l, y + 48, 400, 34, soft);
    text(v, rr, y, 800, 46, ink, "right");
    x.strokeStyle = "rgba(11,21,51,.25)";
    x.lineWidth = 2;
    x.setLineDash([10, 9]);
    x.beginPath();
    x.moveTo(l, y + 78);
    x.lineTo(rr, y + 78);
    x.stroke();
  });
  x.setLineDash([]);
  text(loss ? "মাস শেষে লস" : "মাস শেষে থাকে", l, 760, 600, 46, ink);
  const big = taka(Math.abs(r.profit));
  let size = 130;
  while ((font(800, size), x.measureText(big).width) > 540 && size > 50) size -= 6;
  text(big, l, 890, 800, size, loss ? red : ink);

  // stamp
  x.save();
  x.translate(rr - 95, 830);
  x.rotate(-0.24);
  x.strokeStyle = loss ? red : "#2563eb";
  x.lineWidth = 7;
  x.beginPath();
  x.arc(0, 0, 105, 0, Math.PI * 2);
  x.stroke();
  x.lineWidth = 3;
  x.beginPath();
  x.arc(0, 0, 88, 0, Math.PI * 2);
  x.stroke();
  x.textBaseline = "middle";
  text(loss ? "লস" : Math.round(r.profit) === 0 ? "সমান" : "লাভ", 0, 6, 800, 68, x.strokeStyle as string, "center");
  x.restore();

  // advice, wrapped to two lines
  font(600, 40);
  const lines = [""];
  for (const w of advice.split(" ")) {
    const t = `${lines[lines.length - 1]} ${w}`.trim();
    if (x.measureText(t).width > rr - l) lines.push(w);
    else lines[lines.length - 1] = t;
  }
  lines.slice(0, 3).forEach((t, i) => text(t, l, 985 + i * 56, 600, 40, "#1d4ed8"));

  text("আপনারটা দেখেন, ফ্রি", W / 2, 1230, 600, 42, "#ffffff", "center");
  text("scaleupweb.xyz/profit-check", W / 2, 1290, 800, 46, "#ffc24b", "center");
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("no picture"))), "image/png"));
}
