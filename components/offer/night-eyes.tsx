"use client";

import * as React from "react";

/** The two eyes of our logo, awake at 2 AM. They look at the pointer. */
export function NightEyes({ className }: { className?: string }) {
  const ref = React.useRef<SVGSVGElement>(null);
  const [look, setLook] = React.useState({ x: 6, y: 3 });
  React.useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > innerHeight) return;
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260) * 24;
      setLook({ x: (dx / d) * k, y: (dy / d) * k });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return (
    <svg ref={ref} viewBox="60 126 392 288" aria-hidden className={className}>
      <g fill="none" stroke="#fff" strokeWidth="38">
        <circle cx="160" cy="226" r="78" />
        <circle cx="352" cy="226" r="78" />
        <path d="M186 372q70 52 140 0" strokeLinecap="round" />
      </g>
      <g fill="#ffc24b" style={{ transform: `translate(${look.x}px, ${look.y}px)`, transition: "transform .18s ease-out" }}>
        <circle cx="160" cy="226" r="30" />
        <circle cx="352" cy="226" r="30" />
      </g>
    </svg>
  );
}
