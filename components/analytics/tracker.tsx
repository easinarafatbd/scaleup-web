"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

// The first answer sets the visitor cookie. Everything else waits for it, so that one person
// is never counted as two.
let first: Promise<unknown> | null = null;
let answered = false;
const post = (body: string) =>
  // keepalive lets the last report leave while the page is closing.
  fetch("/api/track", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
const send = (data: object) => {
  const body = JSON.stringify(data);
  if (!first) first = post(body).then(() => (answered = true));
  else if (answered) void post(body);
  else void first.then(() => post(body));
};

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`);

/** One id per browser tab visit. */
function session() {
  try {
    const s = sessionStorage.getItem("su_sid") ?? uid();
    sessionStorage.setItem("su_sid", s);
    return s;
  } catch {
    return uid();
  }
}

/** Reports something that is not a plain click, such as a finished calculation. */
export function track(type: string, label = "") {
  send({ t: "event", session: session(), path: location.pathname, type, label });
}

function eventFor(el: Element): { type: string; label: string } | null {
  const marked = el.closest<HTMLElement>("[data-track]");
  if (marked) return { type: marked.dataset.track!, label: (marked.dataset.trackLabel ?? "").slice(0, 120) };
  const a = el.closest("a");
  if (!a) return null;
  if (a.hostname === "wa.me") return { type: "whatsapp", label: (a.textContent ?? "").trim().slice(0, 120) };
  if (a.protocol === "tel:") return { type: "call", label: "" };
  if (a.protocol === "mailto:") return { type: "email", label: "" };
  if (a.protocol.startsWith("http") && a.host !== location.host) return { type: "outbound", label: a.hostname };
  return null;
}

/** Reports page views, time on page, scroll depth and important clicks to /api/track. */
export function Tracker() {
  const pathname = usePathname();
  const landing = React.useRef(true);

  React.useEffect(() => {
    const view = uid();
    let started = false;
    // A moment later, so a page that is left at once (or React's double run in development) is not counted.
    const start = setTimeout(() => {
      let ref = "";
      let query = "";
      if (landing.current) {
        landing.current = false;
        ref = document.referrer;
        // Only campaign tags; other query text is left out.
        const all = new URLSearchParams(location.search);
        const keep = new URLSearchParams();
        for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) if (all.get(k)) keep.set(k, all.get(k)!.slice(0, 80));
        if (all.has("fbclid")) keep.set("fbclid", "1");
        query = keep.toString();
      }
      started = true;
      send({ t: "view", view, session: session(), path: pathname, ref, query });
    }, 50);

    let shown = document.visibilityState === "visible" ? performance.now() : 0;
    let active = 0;
    let scroll = 0;
    let sent = "";
    const onScroll = () => {
      const h = document.documentElement;
      scroll = Math.max(scroll, Math.min(100, Math.round(((scrollY + innerHeight) / h.scrollHeight) * 100)));
    };
    const report = () => {
      if (!started) return;
      const seconds = Math.min(7200, Math.round((active + (shown ? performance.now() - shown : 0)) / 1000));
      const key = `${seconds}/${scroll}`;
      if (key === sent) return;
      sent = key;
      const end = { t: "end", view, seconds, scroll };
      // A beacon still leaves when the browser is already moving to the next page.
      if (answered && navigator.sendBeacon?.("/api/track", new Blob([JSON.stringify(end)], { type: "application/json" }))) return;
      send(end);
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        report();
        if (shown) active += performance.now() - shown;
        shown = 0;
      } else shown = performance.now();
    };
    const t = setTimeout(onScroll, 1000);
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    // Some phones skip visibilitychange when the page closes.
    addEventListener("pagehide", report);
    return () => {
      clearTimeout(start);
      clearTimeout(t);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      removeEventListener("pagehide", report);
      report();
    };
  }, [pathname]);

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const ev = e.target instanceof Element ? eventFor(e.target) : null;
      if (ev) send({ t: "event", session: session(), path: location.pathname, ...ev });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
